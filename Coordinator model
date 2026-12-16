
import { z } from "zod";

export const CoordinatorRoleSchema = z.enum([
  "case_coordinator",
  "family_support_specialist",
  "resource_navigator",
  "agency_supervisor",
  "program_administrator",
  "system_auditor",
]);

export const CoordinatorStatusSchema = z.enum([
  "pending",
  "active",
  "suspended",
  "revoked",
]);

export const CoordinatorPermissionSchema = z.enum([
  "household:read",
  "household:create",
  "household:update",
  "assessment:read",
  "assessment:create",
  "assessment:update",
  "warning:read",
  "warning:review",
  "plan:read",
  "plan:create",
  "plan:update",
  "resource:read",
  "resource:manage",
  "referral:read",
  "referral:create",
  "referral:update",
  "organization:read",
  "organization:manage",
  "report:read",
  "audit:read",
]);

export const CoordinatorSchema = z.object({
  id: z.string().uuid(),

  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),

  email: z.string().trim().email().max(254),
  organizationId: z.string().uuid(),

  roles: z.array(CoordinatorRoleSchema).min(1),
  permissions: z.array(CoordinatorPermissionSchema).default([]),

  status: CoordinatorStatusSchema.default("pending"),

  assignedServiceAreas: z.array(
    z.string().trim().min(1).max(150)
  ).default([]),

  assignedHouseholdIds: z.array(z.string().uuid()).default([]),

  supervisorId: z.string().uuid().optional(),

  verification: z.object({
    verified: z.boolean().default(false),
    verifiedBy: z.string().uuid().optional(),
    verifiedAt: z.coerce.date().optional(),
  }).default({ verified: false }),

  accessRestrictions: z.object({
    restrictToOrganization: z.boolean().default(true),
    restrictToAssignedHouseholds: z.boolean().default(true),
    mayViewSensitiveNotes: z.boolean().default(false),
    mayExportHouseholdData: z.boolean().default(false),
  }).default({
    restrictToOrganization: true,
    restrictToAssignedHouseholds: true,
    mayViewSensitiveNotes: false,
    mayExportHouseholdData: false,
  }),

  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  lastLoginAt: z.coerce.date().optional(),
  deactivatedAt: z.coerce.date().optional(),
}).superRefine((coordinator, context) => {
  if (
    coordinator.status === "active" &&
    !coordinator.verification.verified
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["verification", "verified"],
      message: "An active coordinator must be verified.",
    });
  }

  if (
    coordinator.verification.verified &&
    (!coordinator.verification.verifiedBy ||
      !coordinator.verification.verifiedAt)
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["verification"],
      message:
        "Verified coordinators must have a verifier and verification date.",
    });
  }

  if (
    coordinator.status === "revoked" &&
    !coordinator.deactivatedAt
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["deactivatedAt"],
      message: "Revoked coordinators require a deactivation date.",
    });
  }
});

export type Coordinator = z.infer<typeof CoordinatorSchema>;
export type CoordinatorRole = z.infer<typeof CoordinatorRoleSchema>;
export type CoordinatorStatus = z.infer<typeof CoordinatorStatusSchema>;
export type CoordinatorPermission = z.infer<
  typeof CoordinatorPermissionSchema
>;

export function validateCoordinator(input: unknown): Coordinator {
  return CoordinatorSchema.parse(input);
}

export function canCoordinatorAccessHousehold(
  coordinator: Coordinator,
  householdId: string,
  householdOrganizationId: string
): boolean {
  if (coordinator.status !== "active") {
    return false;
  }

  if (!coordinator.verification.verified) {
    return false;
  }

  if (
    coordinator.accessRestrictions.restrictToOrganization &&
    coordinator.organizationId !== householdOrganizationId
  ) {
    return false;
  }

  if (
    coordinator.accessRestrictions.restrictToAssignedHouseholds &&
    !coordinator.assignedHouseholdIds.includes(householdId)
  ) {
    return false;
  }

  return true;
}
