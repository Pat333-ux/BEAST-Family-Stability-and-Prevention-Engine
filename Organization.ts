
import { z } from "zod";

export const OrganizationTypeSchema = z.enum([
  "government",
  "nonprofit",
  "community-agency",
  "healthcare-provider",
  "educational-institution",
  "faith-based-organization",
  "private-provider",
  "other",
]);

export const OrganizationStatusSchema = z.enum([
  "pending-verification",
  "active",
  "suspended",
  "inactive",
  "closed",
]);

export const OrganizationSchema = z.object({
  id: z.string().uuid(),

  name: z.string().min(2).max(200),

  legalName: z.string().max(250).optional(),

  organizationType: OrganizationTypeSchema,

  description: z.string().max(3000),

  serviceCategories: z.array(
    z.string().min(2).max(100)
  ).min(1),

  serviceAreas: z.array(
    z.string().min(2).max(150)
  ).min(1),

  publicWebsite: z.string().url().optional(),

  publicPhone: z.string().max(30).optional(),

  publicEmail: z.string().email().optional(),

  status: OrganizationStatusSchema.default(
    "pending-verification"
  ),

  verifiedAt: z.string().datetime().optional(),

  verifiedBy: z.string().uuid().optional(),

  createdAt: z.string().datetime(),

  updatedAt: z.string().datetime(),
}).strict();

export type Organization = z.infer<
  typeof OrganizationSchema
>;

export type OrganizationType = z.infer<
  typeof OrganizationTypeSchema
>;

export type OrganizationStatus = z.infer<
  typeof OrganizationStatusSchema
>;

export function validateOrganization(
  input: unknown
): Organization {
  return OrganizationSchema.parse(input);
}

export function safelyValidateOrganization(input: unknown) {
  return OrganizationSchema.safeParse(input);
}
