
import { z } from "zod";
import { HouseholdNeedSchema } from "./Household.js";

export const ResourceCategorySchema = z.enum([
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

export const ResourceAvailabilitySchema = z.enum([
  "available",
  "limited",
  "waitlist",
  "temporarily-unavailable",
  "unverified",
]);

export const CommunityResourceSchema = z.object({
  id: z.string().uuid(),

  organizationId: z.string().uuid(),

  name: z.string().min(2).max(200),

  description: z.string().min(1).max(3000),

  category: ResourceCategorySchema,

  supportedNeeds: z.array(
    HouseholdNeedSchema
  ).min(1),

  serviceArea: z.array(
    z.string().min(2).max(150)
  ).min(1),

  eligibilityDescription: z.string().max(2000),

  requiredDocuments: z.array(
    z.string().max(200)
  ).default([]),

  applicationUrl: z.string().url().optional(),

  contactPhone: z.string().max(30).optional(),

  availability: ResourceAvailabilitySchema
    .default("unverified"),

  capacityLastVerifiedAt: z.string().datetime().optional(),

  referralRequired: z.boolean().default(false),

  acceptingReferrals: z.boolean().default(false),

  createdAt: z.string().datetime(),

  updatedAt: z.string().datetime(),

  active: z.boolean().default(true),
}).strict();

export type CommunityResource = z.infer<
  typeof CommunityResourceSchema
>;

export type ResourceCategory = z.infer<
  typeof ResourceCategorySchema
>;

export function validateCommunityResource(
  input: unknown
): CommunityResource {
  return CommunityResourceSchema.parse(input);
}

export function safelyValidateCommunityResource(input: unknown) {
  return CommunityResourceSchema.safeParse(input);
}
