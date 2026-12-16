
import { z } from "zod";

export const HouseholdNeedSchema = z.enum([
  "housing",
  "utilities",
  "food",
  "transportation",
  "employment",
  "income",
  "healthcare",
  "childcare",
  "education",
  "eldercare",
  "emergency-assistance",
  "other",
]);

export const HouseholdStatusSchema = z.enum([
  "active",
  "under-review",
  "support-planned",
  "stabilizing",
  "stable",
  "closed",
]);

export const HouseholdConsentSchema = z.object({
  assessmentConsent: z.boolean(),
  resourceMatchingConsent: z.boolean(),
  agencyReferralConsent: z.boolean(),
  dataSharingConsent: z.boolean(),
  recordedAt: z.string().datetime(),
  consentVersion: z.string().min(1),
});

export const HouseholdSchema = z.object({
  id: z.string().uuid(),

  referenceCode: z.string().min(8).max(64),

  status: HouseholdStatusSchema.default("active"),

  identifiedNeeds: z.array(HouseholdNeedSchema).default([]),

  consent: HouseholdConsentSchema,

  assignedCoordinatorId: z.string().uuid().optional(),

  createdAt: z.string().datetime(),

  updatedAt: z.string().datetime(),

  closedAt: z.string().datetime().optional(),
}).strict();

export type HouseholdNeed = z.infer<typeof HouseholdNeedSchema>;

export type HouseholdStatus = z.infer<typeof HouseholdStatusSchema>;

export type HouseholdConsent = z.infer<typeof HouseholdConsentSchema>;

export type Household = z.infer<typeof HouseholdSchema>;

export function validateHousehold(input: unknown): Household {
  return HouseholdSchema.parse(input);
}

export function safelyValidateHousehold(input: unknown) {
  return HouseholdSchema.safeParse(input);
}
