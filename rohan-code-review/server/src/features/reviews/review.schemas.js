import { z } from "zod";

const validationCaseSchema = z.object({
  label: z.string().min(1),
  args: z.array(z.any()).default([]),
  expected: z.any(),
});

export const reviewRequestSchema = z.object({
  filename: z.string().min(1),
  language: z.enum(["javascript"]).default("javascript"),
  sourceCode: z.string().min(1).max(50000),
  focusAreas: z.array(z.string()).default([]),
  validationCases: z
    .object({
      exportName: z.string().min(1).optional(),
      cases: z.array(validationCaseSchema).default([]),
    })
    .optional(),
});
