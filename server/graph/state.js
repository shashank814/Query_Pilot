import { Annotation } from "@langchain/langgraph";

const GraphState = Annotation.Root({
  question: Annotation(),
  data: Annotation(),
  columns: Annotation(),
  clarificationContext: Annotation(),

  intent: Annotation(),
  analysisResult: Annotation(),
  finalResponse: Annotation(),
  error: Annotation(),

  toolResult: Annotation(),
  toolCalls: Annotation(),

  datasetId: Annotation(),
  retrievedDocuments: Annotation(),
  context: Annotation(),

  messages: Annotation({
    reducer: (current, update) => current.concat(update),
    default: () => []
  })
});

export default GraphState;
