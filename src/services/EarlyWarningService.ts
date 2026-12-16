
import {
  EarlyWarning,
  EarlyWarningSchema,
} from "../domain/EarlyWarning.js";

import {
  EarlyWarningRepository,
} from "../repositories/EarlyWarningRepository.js";

import {
  requireCoordinatorPermission,
} from "../domain/CoordinatorAuthorization.js";

import { Coordinator } from "../domain/Coordinator.js";

export interface EarlyWarningAuditLogger {
  record(event: {
    action: string;
    warningId: string;
    householdId: string;
    actorId: string;
    timestamp: Date;
    details?: Record<string, string>;
  }): Promise<void>;
}

export interface CreateEarlyWarningInput {
  warning: EarlyWarning;
  organizationId: string;
}

export interface ReviewEarlyWarningInput {
  decision: "acknowledged" | "referred" | "no_action";
  reviewNotes?: string;
}

export class EarlyWarningService {
  constructor(
    private readonly repository: EarlyWarningRepository,
    private readonly audit: EarlyWarningAuditLogger
  ) {}

  async create(
    input: CreateEarlyWarningInput,
    coordinator: Coordinator
  ): Promise<EarlyWarning> {
    requireCoordinatorPermission(
      coordinator,
      "warning:read",
      {
        organizationId: input.organizationId,
        householdId: input.warning.householdId,
      }
    );

    const warning = EarlyWarningSchema.parse({
      ...input.warning,
      humanReviewRequired: true,
    });

    const saved = await this.repository.create(warning);

    await this.audit.record({
      action: "early_warning.created",
      warningId: saved.id,
      householdId: saved.householdId,
      actorId: coordinator.id,
      timestamp: new Date(),
    });

    return saved;
  }

  async getById(
    warningId: string,
    householdId: string,
    organizationId: string,
    coordinator: Coordinator
  ): Promise<EarlyWarning> {
    requireCoordinatorPermission(
      coordinator,
      "warning:read",
      {
        organizationId,
        householdId,
      }
    );

    const warning = await this.repository.findById(warningId);

    if (!warning) {
      throw new Error("Early warning not found.");
    }

    if (warning.householdId !== householdId) {
      throw new Error("Warning household mismatch.");
    }

    return warning;
  }

  async review(
    warningId: string,
    input: ReviewEarlyWarningInput,
    organizationId: string,
    coordinator: Coordinator
  ): Promise<EarlyWarning> {
    const existing = await this.repository.findById(warningId);

    if (!existing) {
      throw new Error("Early warning not found.");
    }

    requireCoordinatorPermission(
      coordinator,
      "warning:review",
      {
        organizationId,
        householdId: existing.householdId,
      }
    );

    if (!existing.humanReviewRequired) {
      throw new Error(
        "This warning is not configured for human review."
      );
    }

    if (existing.status === "resolved") {
      throw new Error(
        "A resolved warning cannot be reviewed again."
      );
    }

    const now = new Date();

    const updated = EarlyWarningSchema.parse({
      ...existing,
      status: input.decision,
      reviewNotes: input.reviewNotes,
      reviewedBy: coordinator.id,
      reviewedAt: now,
      updatedAt: now,
      humanReviewRequired: true,
    });

    const saved = await this.repository.update(
      warningId,
      updated
    );

    await this.audit.record({
      action: "early_warning.reviewed",
      warningId,
      householdId: existing.householdId,
      actorId: coordinator.id,
      timestamp: now,
      details: {
        decision: input.decision,
      },
    });

    return saved;
  }
}
