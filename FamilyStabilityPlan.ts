
import { z } from "zod";
import { HouseholdNeedSchema } from "./Household.js";

export const StabilityGoalStatusSchema = z.enum([
  "not-started",
  "in-progress",
  "awaiting-resource",
  "completed",
  "on-hold",
  "cancelled",
]);

export const StabilityGoalSchema = z.object({
  id: z.string().uuid(),

  need: HouseholdNeedSchema,

  title: z.string().min(1).max(200),

  description: z.string().max(2000),

  actionSteps: z.array(
    z.string().min(1).max(500)
  ).min(1),

  assignedCoordinatorId: z.string().uuid().optional(),

  targetDate: z.string().date().optional(),

  status: StabilityGoalStatusSchema.default("not-started"),

  residentAccepted: z.boolean().default(false),

  completedAt: z.string().datetime().optional(),

  outcomeNotes: z.string().max(2000).optional(),
}).strict();

export const FamilyStabilityPlanSchema = z.object({
  id: z.string().uuid(),

  householdId: z.string().uuid(),

  planVersion: z.number().int().positive(),

  title: z.string().min(1).max(200),

  goals: z.array(StabilityGoalSchema).min(1),

  createdBy: z.string().uuid(),

  createdAt: z.string().datetime(),

  updatedAt: z.string().datetime(),

  residentApproved: z.boolean().default(false),

  reviewDate: z.string().date().optional(),

  status: z.enum([
    "draft",
    "awaiting-resident-approval",
    "active",
    "under-review",
    "completed",
    "closed",
  ]).default("draft"),
}).strict();

export type StabilityGoal = z.infer<
  typeof StabilityGoalSchema
>;

export type FamilyStabilityPlan = z.infer<
  typeof FamilyStabilityPlanSchema
>;

export function validateFamilyStabilityPlan(
  input: unknown
): FamilyStabilityPlan {
  return FamilyStabilityPlanSchema.parse(input);
}

export function safelyValidateFamilyStabilityPlan(input: unknown) {
  return FamilyStabilityPlanSchema.safeParse(input);
}
