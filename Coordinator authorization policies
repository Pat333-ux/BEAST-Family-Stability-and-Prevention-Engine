
import {
  Coordinator,
  CoordinatorPermission,
} from "./Coordinator.js";

export interface AuthorizationContext {
  coordinator: Coordinator;
  requiredPermission: CoordinatorPermission;
  organizationId?: string;
  householdId?: string;
}

export interface AuthorizationResult {
  allowed: boolean;
  reason:
    | "authorized"
    | "account_inactive"
    | "account_unverified"
    | "permission_missing"
    | "organization_mismatch"
    | "household_not_assigned"
    | "household_context_required";
}

export function authorizeCoordinatorAction(
  context: AuthorizationContext
): AuthorizationResult {
  const { coordinator, requiredPermission } = context;

  if (coordinator.status !== "active") {
    return {
      allowed: false,
      reason: "account_inactive",
    };
  }

  if (!coordinator.verification.verified) {
    return {
      allowed: false,
      reason: "account_unverified",
    };
  }

  if (!coordinator.permissions.includes(requiredPermission)) {
    return {
      allowed: false,
      reason: "permission_missing",
    };
  }

  if (
    context.organizationId &&
    coordinator.accessRestrictions.restrictToOrganization &&
    coordinator.organizationId !== context.organizationId
  ) {
    return {
      allowed: false,
      reason: "organization_mismatch",
    };
  }

  if (coordinator.accessRestrictions.restrictToAssignedHouseholds) {
    if (!context.householdId) {
      return {
        allowed: false,
        reason: "household_context_required",
      };
    }

    if (
      !coordinator.assignedHouseholdIds.includes(
        context.householdId
      )
    ) {
      return {
        allowed: false,
        reason: "household_not_assigned",
      };
    }
  }

  return {
    allowed: true,
    reason: "authorized",
  };
}

export function requireCoordinatorPermission(
  coordinator: Coordinator,
  permission: CoordinatorPermission,
  options: {
    organizationId?: string;
    householdId?: string;
  } = {}
): void {
  const result = authorizeCoordinatorAction({
    coordinator,
    requiredPermission: permission,
    ...options,
  });

  if (!result.allowed) {
    throw new Error(
      `Coordinator authorization denied: ${result.reason}`
    );
  }
}
