
import { z } from "zod";
import { HouseholdNeedSchema } from "./Household.js";

export const AssessmentResponseSchema = z.object({
  need: HouseholdNeedSchema,

  severity: z.enum([
    "low",
    "moderate",
    "high",
    "urgent",
  ]),

  description: z.string().min(1).max(2000),

  assistanceRequested: z.boolean(),

  residentPriority: z.enum([
    "immediate",
    "soon",
    "routine",
    "undetermined",
  ]).default("undetermined"),
}).strict();

export const HouseholdAssessmentSchema = z.object({
  id: z.string().uuid(),

  householdId: z.string().uuid(),

  assessmentVersion: z.string().min(1),

  responses: z.array(AssessmentResponseSchema).min(1),

  completedBy: z.string().uuid(),

  completedAt: z.string().datetime(),

  residentConfirmed: z.boolean(),

  followUpRequired: z.boolean().default(false),

  followUpDate: z.string().date().optional(),

  notes: z.string().max(3000).optional(),
}).strict();

export type AssessmentResponse = z.infer<
  typeof AssessmentResponseSchema
>;

export type HouseholdAssessment = z.infer<
  typeof HouseholdAssessmentSchema
>;

export function validateAssessment(
  input: unknown
): HouseholdAssessment {
  return HouseholdAssessmentSchema.parse(input);
}

export function safelyValidateAssessment(input: unknown) {
  return HouseholdAssessmentSchema.safeParse(input);
}
