
import {
  FamilyStabilityOutcome,
  StabilityOutcomeCategory,
  OutcomeStatus,
  requiresOutcomeReview
} from "../domain/FamilyStabilityOutcome";

import {
  FamilyStabilityOutcomeRepository
} from "../repositories/FamilyStabilityOutcomeRepository";

export class FamilyStabilityOutcomeService {
  constructor(
    private readonly outcomeRepository: FamilyStabilityOutcomeRepository
  ) {}

  async createOutcome(
    outcome: FamilyStabilityOutcome
  ): Promise<FamilyStabilityOutcome> {
    if (!outcome.householdId || !outcome.category) {
      throw new Error("Household ID and outcome category are required.");
    }

    if (!outcome.baselineDescription || !outcome.currentDescription) {
      throw new Error("Baseline and current descriptions are required.");
    }

    if (!outcome.id) {
      throw new Error("Outcome ID is required.");
    }

    return this.outcomeRepository.create(outcome);
  }

  async getHouseholdOutcomes(
    householdId: string
  ): Promise<FamilyStabilityOutcome[]> {
    if (!householdId) {
      throw new Error("Household ID is required.");
    }

    return this.outcomeRepository.findByHouseholdId(householdId);
  }

  async getPlanOutcomes(
    stabilityPlanId: string
  ): Promise<FamilyStabilityOutcome[]> {
    return this.outcomeRepository.findByStabilityPlanId(
      stabilityPlanId
    );
  }

  async updateOutcomeStatus(
    id: string,
    status: OutcomeStatus
  ): Promise<FamilyStabilityOutcome> {
    const updated = await this.outcomeRepository.update(id, {
      status,
      updatedAt: new Date()
    });

    if (!updated) {
      throw new Error("Outcome record not found.");
    }

    return updated;
  }

  async getOutcomesByCategory(
    householdId: string,
    category: StabilityOutcomeCategory
  ): Promise<FamilyStabilityOutcome[]> {
    return this.outcomeRepository.findByCategory(
      householdId,
      category
    );
  }

  async getOutcomesRequiringReview(
    householdId: string
  ): Promise<FamilyStabilityOutcome[]> {
    const outcomes =
      await this.outcomeRepository.findByHouseholdId(householdId);

    return outcomes.filter(outcome =>
      requiresOutcomeReview(outcome)
    );
  }

  async recordVerification(
    id: string,
    verifiedBy: string,
    verificationNotes: string
  ): Promise<FamilyStabilityOutcome> {
    if (!verifiedBy || !verificationNotes) {
      throw new Error("Verifier and verification notes are required.");
    }

    const updated = await this.outcomeRepository.update(id, {
      verifiedBy,
      verificationNotes,
      status: "stable",
      measuredAt: new Date(),
      updatedAt: new Date()
    });

    if (!updated) {
      throw new Error("Outcome record not found.");
    }

    return updated;
  }
}
