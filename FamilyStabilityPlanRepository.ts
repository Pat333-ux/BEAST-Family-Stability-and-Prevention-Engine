
import {
  FamilyStabilityPlan
} from "../domain/FamilyStabilityPlan";

export interface FamilyStabilityPlanRepository {
  create(
    plan: FamilyStabilityPlan
  ): Promise<FamilyStabilityPlan>;

  findById(
    id: string
  ): Promise<FamilyStabilityPlan | null>;

  findByHouseholdId(
    householdId: string
  ): Promise<FamilyStabilityPlan[]>;

  findActiveByHouseholdId(
    householdId: string
  ): Promise<FamilyStabilityPlan[]>;

  findByCoordinatorId(
    coordinatorId: string
  ): Promise<FamilyStabilityPlan[]>;

  update(
    id: string,
    changes: Partial<FamilyStabilityPlan>
  ): Promise<FamilyStabilityPlan | null>;

  complete(
    id: string,
    completedAt: Date,
    completionNotes: string
  ): Promise<FamilyStabilityPlan | null>;

  archive(
    id: string,
    archivedAt: Date
  ): Promise<boolean>;
}
