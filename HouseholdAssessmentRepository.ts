
import {
  HouseholdAssessment
} from "../domain/HouseholdAssessment";

export interface HouseholdAssessmentRepository {
  create(
    assessment: HouseholdAssessment
  ): Promise<HouseholdAssessment>;

  findById(
    id: string
  ): Promise<HouseholdAssessment | null>;

  findByHouseholdId(
    householdId: string
  ): Promise<HouseholdAssessment[]>;

  findLatestByHouseholdId(
    householdId: string
  ): Promise<HouseholdAssessment | null>;

  findByCoordinatorId(
    coordinatorId: string
  ): Promise<HouseholdAssessment[]>;

  update(
    id: string,
    changes: Partial<HouseholdAssessment>
  ): Promise<HouseholdAssessment | null>;

  archive(
    id: string,
    archivedAt: Date
  ): Promise<boolean>;
}
