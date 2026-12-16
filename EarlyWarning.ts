
import { z } from "zod";
import { HouseholdNeedSchema } from "./Household.js";

export const WarningCategorySchema = z.enum([
  "housing-instability",
  "utility-disconnection",
  "food-insecurity",
  "transportation-barrier",
  "employment-disruption",
  "income-disruption",
  "healthcare-access",
  "childcare-disruption",
  "eldercare-gap",
  "other",
]);

export const WarningStatusSchema = z.enum([
  "new",
  "awaiting-review",
  "under-review",
  "intervention-recommended",
  "referred",
  "resolved",
  "dismissed",
]);

export const WarningSeveritySchema = z.enum([
  "low",
  "moderate",
  "high",
  "urgent",
]);

export const EarlyWarningSchema = z.object({
  id: z.string().uuid(),

  householdId: z.string().uuid(),

  category: WarningCategorySchema,

  relatedNeed: HouseholdNeedSchema.optional(),

  severity: WarningSeveritySchema,

  status: WarningStatusSchema.default("new"),

  description: z.string().min(1).max(2000),

  reportedBy: z.string().uuid().optional(),

  source: z.enum([
    "resident",
    "coordinator",
    "agency",
    "assessment",
    "system",
  ]),

  humanReviewRequired: z.literal(true).default(true),

  residentNotified: z.boolean().default(false),

  createdAt: z.string().datetime(),

  reviewedAt: z.string().datetime().optional(),

  reviewedBy: z.string().uuid().optional(),

  resolutionNotes: z.string().max(2000).optional(),
}).strict();

export type EarlyWarning = z.infer<
  typeof EarlyWarningSchema
>;

export type WarningCategory = z.infer<
  typeof WarningCategorySchema
>;

export type WarningStatus = z.infer<
  typeof WarningStatusSchema
>;

export function validateEarlyWarning(
  input: unknown
): EarlyWarning {
  return EarlyWarningSchema.parse(input);
}

export function safelyValidateEarlyWarning(input: unknown) {
  return EarlyWarningSchema.safeParse(input);
}
