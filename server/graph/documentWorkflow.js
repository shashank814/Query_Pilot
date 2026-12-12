import { StateGraph, START, END } from "@langchain/langgraph";

import GraphState from "./state.js";

import retrievalNode from "./nodes/retrievalNode.js";
import documentAnswerNode from "./nodes/documentAnswerNode.js";

const workflow = new StateGraph(GraphState)

  .addNode("retrieveDocuments", retrievalNode)
  .addNode("generateDocumentAnswer", documentAnswerNode)

  .addEdge(START, "retrieveDocuments")
  .addEdge("retrieveDocuments", "generateDocumentAnswer")
  .addEdge("generateDocumentAnswer", END);

const documentGraph = workflow.compile();

export default documentGraph;