
import { z } from "zod";

const intentSchema = z.object({
  operation: z.enum([
    "sum",
    "average",
    "minimum",
    "maximum",
    "count",
    "filter",
    "group",
    "groupAggregation",
    "topN",
    "trend",
    "columnInfo"
  ]),

  column: z.string().nullable(),
  groupColumn: z.string().nullable(),
  valueColumn: z.string().nullable(),
  dateColumn: z.string().nullable(),

  operator: z.enum([
    "equals",
    "notEquals",
    "greaterThan",
    "lessThan",
    "greaterThanOrEqual",
    "lessThanOrEqual"
  ]).nullable(),

  value: z.string().nullable(),

  aggregation: z.enum([
    "sum",
    "average",
    "count",
    "minimum",
    "maximum"
  ]).nullable(),

  limit: z.number().int().positive().nullable(),
  order: z.enum(["asc", "desc"]).nullable(),

  clarificationNeeded: z.boolean(),
  clarificationQuestion: z.string().nullable()
});

export default intentSchema;
