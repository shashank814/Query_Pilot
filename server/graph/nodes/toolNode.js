import { ToolNode } from "@langchain/langgraph/prebuilt";
import tools from "../tools/index.js";

const toolNode = new ToolNode(tools);

export default toolNode;