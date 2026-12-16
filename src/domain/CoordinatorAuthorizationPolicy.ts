
export type CoordinatorRole =
  | "system_administrator"
  | "agency_administrator"
  | "case_coordinator"
  | "resource_coordinator"
  | "auditor"
  | "read_only";

export type CoordinatorPermission =
  | "household.view"
  | "household.assess"
  | "household.update"
  | "stability_plan.create"
  | "stability_plan.update"
  | "referral.create"
  | "referral.update"
  | "consent.view"
  | "consent.manage"
  | "agency.coordinate"
  | "outcomes.view"
  | "audit.view";

export interface CoordinatorAuthorizationPolicy {
  role: CoordinatorRole;
  permissions: CoordinatorPermission[];
}

export const COORDINATOR_POLICIES: Record<
  CoordinatorRole,
  CoordinatorAuthorizationPolicy
> = {
  system_administrator: {
    role: "system_administrator",
    permissions: [
      "household.view",
      "household.assess",
      "household.update",
      "stability_plan.create",
      "stability_plan.update",
      "referral.create",
      "referral.update",
      "consent.view",
      "consent.manage",
      "agency.coordinate",
      "outcomes.view",
      "audit.view"
    ]
  },

  agency_administrator: {
    role: "agency_administrator",
    permissions: [
      "household.view",
      "household.assess",
      "household.update",
      "stability_plan.create",
      "stability_plan.update",
      "referral.create",
      "referral.update",
      "consent.view",
      "agency.coordinate",
      "outcomes.view",
      "audit.view"
    ]
  },

  case_coordinator: {
    role: "case_coordinator",
    permissions: [
      "household.view",
      "household.assess",
      "household.update",
      "stability_plan.create",
      "stability_plan.update",
      "referral.create",
      "referral.update",
      "consent.view"
    ]
  },

  resource_coordinator: {
    role: "resource_coordinator",
    permissions: [
      "household.view",
      "referral.create",
      "referral.update",
      "consent.view"
    ]
  },

  auditor: {
    role: "auditor",
    permissions: [
      "household.view",
      "consent.view",
      "outcomes.view",
      "audit.view"
    ]
  },

  read_only: {
    role: "read_only",
    permissions: [
      "household.view"
    ]
  }
};

export function hasCoordinatorPermission(
  role: CoordinatorRole,
  permission: CoordinatorPermission
): boolean {
  return COORDINATOR_POLICIES[role]?.permissions.includes(
    permission
  ) ?? false;
}
