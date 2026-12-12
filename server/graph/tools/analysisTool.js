import { tool } from "@langchain/core/tools";
import { z } from "zod";

import analysisService from "../../services/analysis/analysisService.js";
import intentSchema from "../../ai/intentSchema.js";

const analysisTool = tool(
  async ({ data, columns, intent }) => {
    const result = analysisService(
      data,
      columns,
      intent.operation,
      intent
    );

    return JSON.stringify(result);
  },
  {
    name: "dataset_analysis",
    description: "Performs verified calculations and analysis on dataset records.",
    schema: z.object({
      data: z.array(z.record(z.string(), z.any())),
      columns: z.array(z.string()),
      intent: intentSchema
    })
  }
);

export default analysisTool;