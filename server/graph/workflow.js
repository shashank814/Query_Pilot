import { StateGraph, START, END } from "@langchain/langgraph";

import GraphState from "./state.js";

import intentNode from "./nodes/intentNode.js";
import analysisNode from "./nodes/analysisNode.js";
import responseNode from "./nodes/responseNode.js";
import clarificationNode from "./nodes/clarificationNode.js";

const workflow = new StateGraph(GraphState)
  .addNode("detectIntent", intentNode)
  .addNode("performAnalysis", analysisNode)
  .addNode("generateResponse", responseNode)
  .addNode("askClarification", clarificationNode)

  .addEdge(START, "detectIntent")

  .addConditionalEdges(
    "detectIntent",
    (state) => {
      return state.intent.clarificationNeeded
        ? "clarification"
        : "analysis";
    },
    {
      clarification: "askClarification",
      analysis: "performAnalysis"
    }
  )

  .addEdge("performAnalysis", "generateResponse")
  .addEdge("generateResponse", END)
  .addEdge("askClarification", END);

const graph = workflow.compile();

export default graph;