
export type StabilityOutcomeCategory =
  | "housing"
  | "food_security"
  | "utility_stability"
  | "employment"
  | "transportation"
  | "healthcare_access"
  | "income_stability"
  | "family_support"
  | "crisis_prevention";

export type OutcomeStatus =
  | "improving"
  | "stable"
  | "declining"
  | "resolved"
  | "unverified";

export interface FamilyStabilityOutcome {
  id: string;
  householdId: string;
  stabilityPlanId?: string;

  category: StabilityOutcomeCategory;
  status: OutcomeStatus;

  baselineDescription: string;
  currentDescription: string;

  improvementMeasures: string[];

  measuredAt: Date;
  nextReviewAt?: Date;

  verifiedBy?: string;
  verificationNotes?: string;

  participatingOrganizationIds: string[];

  createdAt: Date;
  updatedAt: Date;
}

export function isPositiveOutcome(
  outcome: FamilyStabilityOutcome
): boolean {
  return (
    outcome.status === "improving" ||
    outcome.status === "resolved"
  );
}

export function requiresOutcomeReview(
  outcome: FamilyStabilityOutcome,
  now: Date = new Date()
): boolean {
  return (
    outcome.status === "unverified" ||
    (
      outcome.nextReviewAt !== undefined &&
      outcome.nextReviewAt <= now
    )
  );
}
