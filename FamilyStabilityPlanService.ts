
import {
  FamilyStabilityPlan
} from "../domain/FamilyStabilityPlan";

import {
  FamilyStabilityPlanRepository
} from "../repositories/FamilyStabilityPlanRepository";

export class FamilyStabilityPlanService {
  constructor(
    private readonly planRepository: FamilyStabilityPlanRepository
  ) {}

  async createPlan(
    plan: FamilyStabilityPlan
  ): Promise<FamilyStabilityPlan> {
    if (!plan.id || !plan.householdId) {
      throw new Error("Plan ID and household ID are required.");
    }

    if (!plan.coordinatorId) {
      throw new Error("Coordinator ID is required.");
    }

    return this.planRepository.create(plan);
  }

  async getPlan(
    id: string
  ): Promise<FamilyStabilityPlan | null> {
    return this.planRepository.findById(id);
  }

  async getHouseholdPlans(
    householdId: string
  ): Promise<FamilyStabilityPlan[]> {
    return this.planRepository.findByHouseholdId(
      householdId
    );
  }

  async getActivePlans(
    householdId: string
  ): Promise<FamilyStabilityPlan[]> {
    return this.planRepository.findActiveByHouseholdId(
      householdId
    );
  }

  async getCoordinatorPlans(
    coordinatorId: string
  ): Promise<FamilyStabilityPlan[]> {
    return this.planRepository.findByCoordinatorId(
      coordinatorId
    );
  }

  async updatePlan(
    id: string,
    changes: Partial<FamilyStabilityPlan>
  ): Promise<FamilyStabilityPlan> {
    const updated = await this.planRepository.update(
      id,
      {
        ...changes,
        id: undefined,
        householdId: undefined,
        coordinatorId: undefined
      }
    );

    if (!updated) {
      throw new Error("Family stability plan not found.");
    }

    return updated;
  }

  async completePlan(
    id: string,
    completionNotes: string
  ): Promise<FamilyStabilityPlan> {
    if (!completionNotes.trim()) {
      throw new Error("Completion notes are required.");
    }

    const completed = await this.planRepository.complete(
      id,
      new Date(),
      completionNotes
    );

    if (!completed) {
      throw new Error("Unable to complete stability plan.");
    }

    return completed;
  }

  async archivePlan(
    id: string
  ): Promise<void> {
    const archived = await this.planRepository.archive(
      id,
      new Date()
    );

    if (!archived) {
      throw new Error("Unable to archive stability plan.");
    }
  }
}
