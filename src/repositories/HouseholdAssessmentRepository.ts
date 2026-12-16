
import { HouseholdAssessment } from "../domain/HouseholdAssessment.js";

export interface AssessmentSearchFilters {
  householdId?: string;
  status?: HouseholdAssessment["status"];
  completedAfter?: Date;
  completedBefore?: Date;
  limit?: number;
  offset?: number;
}

export interface HouseholdAssessmentRepository {
  create(
    assessment: HouseholdAssessment
  ): Promise<HouseholdAssessment>;

  findById(
    id: string
  ): Promise<HouseholdAssessment | null>;

  findLatestByHousehold(
    householdId: string
  ): Promise<HouseholdAssessment | null>;

  findByHousehold(
    householdId: string,
    filters?: AssessmentSearchFilters
  ): Promise<HouseholdAssessment[]>;

  update(
    id: string,
    changes: Partial<HouseholdAssessment>
  ): Promise<HouseholdAssessment>;

  search(
    filters: AssessmentSearchFilters
  ): Promise<HouseholdAssessment[]>;

  count(
    filters?: AssessmentSearchFilters
  ): Promise<number>;
}

export class HouseholdAssessmentRepositoryError extends Error {
  constructor(
    message: string,
    public readonly operation: string,
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = "HouseholdAssessmentRepositoryError";
  }
}
