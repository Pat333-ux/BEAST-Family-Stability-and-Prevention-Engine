
import { FamilyStabilityPlan } from "../domain/FamilyStabilityPlan.js";

export interface FamilyStabilityPlanSearchFilters {
  householdId?: string;
  status?: FamilyStabilityPlan["status"];
  coordinatorId?: string;
  createdAfter?: Date;
  createdBefore?: Date;
  limit?: number;
  offset?: number;
}

export interface FamilyStabilityPlanRepository {
  create(
    plan: FamilyStabilityPlan
  ): Promise<FamilyStabilityPlan>;

  findById(
    id: string
  ): Promise<FamilyStabilityPlan | null>;

  findByHousehold(
    householdId: string,
    filters?: FamilyStabilityPlanSearchFilters
  ): Promise<FamilyStabilityPlan[]>;

  findActiveByHousehold(
    householdId: string
  ): Promise<FamilyStabilityPlan | null>;

  update(
    id: string,
    changes: Partial<FamilyStabilityPlan>
  ): Promise<FamilyStabilityPlan>;

  search(
    filters: FamilyStabilityPlanSearchFilters
  ): Promise<FamilyStabilityPlan[]>;

  count(
    filters?: FamilyStabilityPlanSearchFilters
  ): Promise<number>;
}

export class FamilyStabilityPlanRepositoryError extends Error {
  constructor(
    message: string,
    public readonly operation: string,
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = "FamilyStabilityPlanRepositoryError";
  }
}
