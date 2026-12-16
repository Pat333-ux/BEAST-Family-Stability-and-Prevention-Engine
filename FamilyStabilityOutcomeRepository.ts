
import {
  FamilyStabilityOutcome,
  StabilityOutcomeCategory,
  OutcomeStatus
} from "../domain/FamilyStabilityOutcome";

export interface FamilyStabilityOutcomeRepository {
  create(
    outcome: FamilyStabilityOutcome
  ): Promise<FamilyStabilityOutcome>;

  findById(
    id: string
  ): Promise<FamilyStabilityOutcome | null>;

  findByHouseholdId(
    householdId: string
  ): Promise<FamilyStabilityOutcome[]>;

  findByStabilityPlanId(
    stabilityPlanId: string
  ): Promise<FamilyStabilityOutcome[]>;

  findByCategory(
    householdId: string,
    category: StabilityOutcomeCategory
  ): Promise<FamilyStabilityOutcome[]>;

  findByStatus(
    householdId: string,
    status: OutcomeStatus
  ): Promise<FamilyStabilityOutcome[]>;

  update(
    id: string,
    changes: Partial<FamilyStabilityOutcome>
  ): Promise<FamilyStabilityOutcome | null>;

  delete(
    id: string
  ): Promise<boolean>;
}
