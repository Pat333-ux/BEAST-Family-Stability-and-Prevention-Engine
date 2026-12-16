
import {
  HouseholdAssessment,
  HouseholdAssessmentSchema,
} from "../domain/HouseholdAssessment.js";

import {
  HouseholdAssessmentRepository,
} from "../repositories/HouseholdAssessmentRepository.js";

import {
  requireCoordinatorPermission,
} from "../domain/CoordinatorAuthorization.js";

import { Coordinator } from "../domain/Coordinator.js";

export interface AssessmentAuditLogger {
  record(event: {
    action: string;
    assessmentId: string;
    householdId: string;
    actorId: string;
    timestamp: Date;
  }): Promise<void>;
}

export interface CreateAssessmentInput {
  assessment: HouseholdAssessment;
  organizationId: string;
}

export class HouseholdAssessmentService {
  constructor(
    private readonly repository: HouseholdAssessmentRepository,
    private readonly audit: AssessmentAuditLogger
  ) {}

  async create(
    input: CreateAssessmentInput,
    coordinator: Coordinator
  ): Promise<HouseholdAssessment> {
    requireCoordinatorPermission(
      coordinator,
      "assessment:create",
      {
        organizationId: input.organizationId,
        householdId: input.assessment.householdId,
      }
    );

    const assessment = HouseholdAssessmentSchema.parse(
      input.assessment
    );

    if (assessment.status === "completed" && !assessment.completedAt) {
      throw new Error(
        "A completed assessment must have a completion date."
      );
    }

    const saved = await this.repository.create(assessment);

    await this.audit.record({
      action: "assessment.created",
      assessmentId: saved.id,
      householdId: saved.householdId,
      actorId: coordinator.id,
      timestamp: new Date(),
    });

    return saved;
  }

  async getById(
    assessmentId: string,
    householdId: string,
    coordinator: Coordinator,
    organizationId: string
  ): Promise<HouseholdAssessment> {
    requireCoordinatorPermission(
      coordinator,
      "assessment:read",
      {
        organizationId,
        householdId,
      }
    );

    const assessment = await this.repository.findById(
      assessmentId
    );

    if (!assessment) {
      throw new Error("Assessment not found.");
    }

    if (assessment.householdId !== householdId) {
      throw new Error("Assessment household mismatch.");
    }

    return assessment;
  }

  async getHistory(
    householdId: string,
    coordinator: Coordinator,
    organizationId: string
  ): Promise<HouseholdAssessment[]> {
    requireCoordinatorPermission(
      coordinator,
      "assessment:read",
      {
        organizationId,
        householdId,
      }
    );

    return this.repository.findByHousehold(householdId, {
      limit: 100,
      offset: 0,
    });
  }

  async update(
    assessmentId: string,
    changes: Partial<HouseholdAssessment>,
    coordinator: Coordinator,
    organizationId: string
  ): Promise<HouseholdAssessment> {
    const existing = await this.repository.findById(
      assessmentId
    );

    if (!existing) {
      throw new Error("Assessment not found.");
    }

    requireCoordinatorPermission(
      coordinator,
      "assessment:update",
      {
        organizationId,
        householdId: existing.householdId,
      }
    );

    const protectedFields: Array<keyof HouseholdAssessment> = [
      "id",
      "householdId",
      "createdAt",
    ];

    for (const field of protectedFields) {
      if (
        field in changes &&
        changes[field] !== existing[field]
      ) {
        throw new Error(
          `Field ${String(field)} cannot be changed.`
        );
      }
    }

    const updated = HouseholdAssessmentSchema.parse({
      ...existing,
      ...changes,
      updatedAt: new Date(),
    });

    const saved = await this.repository.update(
      assessmentId,
      updated
    );

    await this.audit.record({
      action: "assessment.updated",
      assessmentId,
      householdId: existing.householdId,
      actorId: coordinator.id,
      timestamp: new Date(),
    });

    return saved;
  }
}
