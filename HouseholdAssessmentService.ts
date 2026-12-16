
import {
  HouseholdAssessment
} from "../domain/HouseholdAssessment";

import {
  HouseholdAssessmentRepository
} from "../repositories/HouseholdAssessmentRepository";

export class HouseholdAssessmentService {
  constructor(
    private readonly assessmentRepository: HouseholdAssessmentRepository
  ) {}

  async createAssessment(
    assessment: HouseholdAssessment
  ): Promise<HouseholdAssessment> {
    if (!assessment.id || !assessment.householdId) {
      throw new Error("Assessment ID and household ID are required.");
    }

    if (!assessment.coordinatorId) {
      throw new Error("Coordinator ID is required.");
    }

    return this.assessmentRepository.create(assessment);
  }

  async getAssessment(
    id: string
  ): Promise<HouseholdAssessment | null> {
    return this.assessmentRepository.findById(id);
  }

  async getHouseholdAssessmentHistory(
    householdId: string
  ): Promise<HouseholdAssessment[]> {
    if (!householdId) {
      throw new Error("Household ID is required.");
    }

    return this.assessmentRepository.findByHouseholdId(
      householdId
    );
  }

  async getLatestAssessment(
    householdId: string
  ): Promise<HouseholdAssessment | null> {
    return this.assessmentRepository.findLatestByHouseholdId(
      householdId
    );
  }

  async getCoordinatorAssessments(
    coordinatorId: string
  ): Promise<HouseholdAssessment[]> {
    return this.assessmentRepository.findByCoordinatorId(
      coordinatorId
    );
  }

  async updateAssessment(
    id: string,
    changes: Partial<HouseholdAssessment>
  ): Promise<HouseholdAssessment> {
    const updated = await this.assessmentRepository.update(
      id,
      {
        ...changes,
        id: undefined,
        householdId: undefined,
        coordinatorId: undefined,
        updatedAt: new Date()
      }
    );

    if (!updated) {
      throw new Error("Assessment not found.");
    }

    return updated;
  }

  async archiveAssessment(
    id: string
  ): Promise<void> {
    const archived = await this.assessmentRepository.archive(
      id,
      new Date()
    );

    if (!archived) {
      throw new Error("Unable to archive assessment.");
    }
  }
}
