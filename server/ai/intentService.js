import llm from "./llm.js";
import intentPrompt from "./intentPrompt.js";
import intentSchema from "./intentSchema.js";

const structuredLlm = llm.withStructuredOutput(intentSchema);

const normalizeName = (value) => String(value ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");

const findExactColumn = (candidate, columns) => {
  if (!candidate) return null;
  const normalized = normalizeName(candidate);
  return columns.find((column) => normalizeName(column) === normalized) || null;
};

const findOrdinalColumn = (text, columns) => {
  const match = String(text ?? "").match(/\b(?:column|field)\s*(?:number\s*)?(\d+)\b/i);
  if (!match) return null;
  const index = Number(match[1]) - 1;
  return Number.isInteger(index) && index >= 0 && index < columns.length ? columns[index] : null;
};

const semanticGroups = [
  { words: /\b(salar(?:y|ies)|wages?|pay|compensation)\b/i, column: /salary|salar|wage|pay|compensation/i },
  { words: /\b(sales|revenue|turnover)\b/i, column: /sales|revenue|turnover/i },
  { words: /\b(employee\s+names?|names?|who|person)\b/i, column: /(^|[^a-z])(name|employee|person)([^a-z]|$)/i },
  { words: /\b(departments?)\b/i, column: /department|team|division/i },
  { words: /\b(cities|locations?|towns?)\b/i, column: /city|location|town/i },
  { words: /\b(ages?)\b/i, column: /age/i },
  { words: /\b(dates?|time|years?|months?)\b/i, column: /date|time|year|month/i }
];

const findSemanticColumn = (text, columns) => {
  for (const group of semanticGroups) {
    if (!group.words.test(String(text ?? ""))) continue;
    const matches = columns.filter((column) => group.column.test(column));
    if (matches.length === 1) return matches[0];
  }
  return null;
};

const inferOperation = (question, fallback) => {
  const text = String(question ?? "").toLowerCase();
  const grouped = /\b(by|per|each|every|group(?:ed)? by)\b/.test(text);
  if (/\b(top\s*\d+|highest\s+\d+|lowest\s+\d+)\b/.test(text)) return "topN";
  if (grouped && /\b(average|mean|highest|maximum|largest|lowest|minimum|smallest|how many|count|number of|total|sum|combined)\b/.test(text)) return "groupAggregation";
  if (/\b(average|mean)\b/.test(text)) return "average";
  if (/\b(highest|maximum|largest|most)\b/.test(text)) return "maximum";
  if (/\b(lowest|minimum|smallest|least)\b/.test(text)) return "minimum";
  if (/\b(total|sum|combined|overall)\b/.test(text)) return "sum";
  if (/\b(how many|count|number of records|number of employees)\b/.test(text)) return "count";
  if (/\b(which column|what column|column contains|field contains)\b/.test(text)) return "columnInfo";
  if (/\b(group|grouped|group by)\b/.test(text)) return "group";
  if (/\b(show|find|list|filter)\b/.test(text) && /\b(where|from|greater|less|equal|above|below)\b/.test(text)) return "filter";
  if (/\b(trend|over time|by month|by year|daily|monthly)\b/.test(text)) return "trend";
  return fallback;
};

const createClarification = (intent, columns) => {
  let clarificationQuestion = intent.clarificationQuestion;

  if (["sum", "average", "minimum", "maximum", "topN"].includes(intent.operation) && !intent.column) {
    clarificationQuestion = `Which numeric column should I use? Available columns: ${columns.map((column, index) => `${index + 1}. ${column}`).join(", ")}.`;
  } else if (intent.operation === "groupAggregation" && (!intent.groupColumn || (intent.aggregation !== "count" && !intent.valueColumn))) {
    clarificationQuestion = `Please specify the grouping column and numeric column. Available columns: ${columns.map((column, index) => `${index + 1}. ${column}`).join(", ")}.`;
  } else if (intent.operation === "columnInfo" && !intent.column) {
    clarificationQuestion = `Which column would you like information about? Available columns: ${columns.join(", ")}.`;
  }

  return {
    ...intent,
    clarificationNeeded: true,
    clarificationQuestion: clarificationQuestion || `Please clarify your question. Available columns: ${columns.join(", ")}.`
  };
};

const analyzeIntent = async (question, columns, clarificationContext = null) => {
  if (!Array.isArray(columns) || columns.length === 0 || columns.some((column) => typeof column !== "string")) {
    throw new Error("This dataset does not contain readable column names. Please upload it again.");
  }

  const originalQuestion = clarificationContext?.originalQuestion || question;
  const clarificationPrompt = clarificationContext
    ? `\nCLARIFICATION CONTEXT:\nOriginal user question: ${clarificationContext.originalQuestion}\nClarification requested: ${clarificationContext.clarificationQuestion}\nUser's answer: ${clarificationContext.answer}\nTreat the answer as a column selection for the original question, not as a new question.\n`
    : "";

  const prompt = `
${intentPrompt}

AVAILABLE DATASET COLUMNS:
${columns.map((column, index) => `${index + 1}. ${column}`).join("\n")}
${clarificationPrompt}
USER QUESTION:
${originalQuestion}

${clarificationContext ? `CLARIFICATION ANSWER: ${clarificationContext.answer}` : ""}

Use exact column names. If a column number was supplied, map it to the numbered column list.
Return the structured intent. Never calculate the answer.
`;

  const rawIntent = await structuredLlm.invoke(prompt);
  const intent = { ...rawIntent };
  const textForColumns = `${originalQuestion} ${question} ${clarificationContext?.answer || ""}`;

  // Use explicit natural-language operation cues to stabilize the model's intent.
  // During clarification this always refers to the original question, not the short answer.
  intent.operation = inferOperation(originalQuestion, intent.operation);

  const ordinalColumn =
    findOrdinalColumn(clarificationContext?.answer, columns) ||
    (/^\s*\d+\s*$/.test(String(clarificationContext?.answer ?? ""))
      ? columns[Number(clarificationContext.answer) - 1] || null
      : null) ||
    findOrdinalColumn(question, columns);

  const explicitClarificationColumn = findExactColumn(clarificationContext?.answer, columns) || ordinalColumn;
  intent.column = explicitClarificationColumn || findExactColumn(intent.column, columns) || findSemanticColumn(textForColumns, columns);
  intent.groupColumn = findExactColumn(intent.groupColumn, columns);
  intent.valueColumn = findExactColumn(intent.valueColumn, columns);
  intent.dateColumn = findExactColumn(intent.dateColumn, columns);

  if (intent.operation === "groupAggregation") {
    if (!intent.groupColumn) {
      intent.groupColumn = columns.find((column) => /department|team|division|category|region|city|location/i.test(column)) || null;
    }
    if (!intent.valueColumn) {
      intent.valueColumn = findSemanticColumn(originalQuestion, columns);
    }
    if (!intent.aggregation) {
      if (/\b(average|mean)\b/i.test(originalQuestion)) intent.aggregation = "average";
      else if (/\b(minimum|lowest|smallest)\b/i.test(originalQuestion)) intent.aggregation = "minimum";
      else if (/\b(maximum|highest|largest)\b/i.test(originalQuestion)) intent.aggregation = "maximum";
      else if (/\b(count|how many|number of)\b/i.test(originalQuestion)) intent.aggregation = "count";
      else intent.aggregation = "sum";
    }
  }

  const asksWho = /\b(who|which employee|which person|employee name)\b/i.test(originalQuestion);
  if (asksWho && !intent.valueColumn && ["maximum", "minimum", "topN"].includes(intent.operation)) {
    intent.valueColumn = columns.find((column) => /(^|[^a-z])(name|employee|person)([^a-z]|$)/i.test(column)) || null;
  }

  const missingRequiredParameter =
    (["sum", "average", "minimum", "maximum", "topN", "columnInfo"].includes(intent.operation) && !intent.column) ||
    (intent.operation === "group" && !intent.groupColumn) ||
    (intent.operation === "groupAggregation" && (!intent.groupColumn || !intent.aggregation || (intent.aggregation !== "count" && !intent.valueColumn))) ||
    (intent.operation === "filter" && (!intent.column || !intent.operator || intent.value === null)) ||
    (intent.operation === "trend" && (!intent.dateColumn || !intent.valueColumn));

  if (missingRequiredParameter) return createClarification(intent, columns);

  intent.clarificationNeeded = false;
  intent.clarificationQuestion = null;
  return intent;
};

export default analyzeIntent;
