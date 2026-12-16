
import {
  FamilyStabilityPlan,
  FamilyStabilityPlanSchema,
} from "../domain/FamilyStabilityPlan.js";

import {
  FamilyStabilityPlanRepository,
} from "../repositories/FamilyStabilityPlanRepository.js";

import {
  requireCoordinatorPermission,
} from "../domain/CoordinatorAuthorization.js";

import { Coordinator } from "../domain/Coordinator.js";

export interface StabilityPlanAuditLogger {
  record(event: {
    action: string;
    planId: string;
    householdId: string;
    actorId: string;
    timestamp: Date;
    details?: Record<string, string>;
  }): Promise<void>;
}

export class FamilyStabilityPlanService {
  constructor(
    private readonly repository: FamilyStabilityPlanRepository,
    private readonly audit: StabilityPlanAuditLogger
  ) {}

  async create(
    plan: FamilyStabilityPlan,
    organizationId: string,
    coordinator: Coordinator
  ): Promise<FamilyStabilityPlan> {
    requireCoordinatorPermission(
      coordinator,
      "plan:create",
      {
        organizationId,
        householdId: plan.householdId,
      }
    );

    const validated = FamilyStabilityPlanSchema.parse(plan);

    if (!validated.residentAccepted) {
      throw new Error(
        "A family stability plan requires resident acceptance."
      );
    }

    const existing = await this.repository.findActiveByHousehold(
      validated.householdId
    );

    if (existing) {
      throw new Error(
        "An active stability plan already exists for this household."
      );
    }

    const saved = await this.repository.create(validated);

    await this.audit.record({
      action: "stability_plan.created",
      planId: saved.id,
      householdId: saved.householdId,
      actorId: coordinator.id,
      timestamp: new Date(),
    });

    return saved;
  }

  async getById(
    planId: string,
    householdId: string,
    organizationId: string,
    coordinator: Coordinator
  ): Promise<FamilyStabilityPlan> {
    requireCoordinatorPermission(
      coordinator,
      "plan:read",
      {
        organizationId,
        householdId,
      }
    );

    const plan = await this.repository.findById(planId);

    if (!plan) {
      throw new Error("Family stability plan not found.");
    }

    if (plan.householdId !== householdId) {
      throw new Error("Plan household mismatch.");
    }

    return plan;
  }

  async update(
    planId: string,
    changes: Partial<FamilyStabilityPlan>,
    organizationId: string,
    coordinator: Coordinator
  ): Promise<FamilyStabilityPlan> {
    const existing = await this.repository.findById(planId);

    if (!existing) {
      throw new Error("Family stability plan not found.");
    }

    requireCoordinatorPermission(
      coordinator,
      "plan:update",
      {
        organizationId,
        householdId: existing.householdId,
      }
    );

    const protectedFields: Array<keyof FamilyStabilityPlan> = [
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

    const updated = FamilyStabilityPlanSchema.parse({
      ...existing,
      ...changes,
      updatedAt: new Date(),
    });

    const saved = await this.repository.update(
      planId,
      updated
    );

    await this.audit.record({
      action: "stability_plan.updated",
      planId,
      householdId: existing.householdId,
      actorId: coordinator.id,
      timestamp: new Date(),
    });

    return saved;
  }

  async withdrawResidentParticipation(
    planId: string,
    householdId: string,
    residentActorId: string
  ): Promise<FamilyStabilityPlan> {
    const existing = await this.repository.findById(planId);

    if (!existing || existing.householdId !== householdId) {
      throw new Error("Family stability plan not found.");
    }

    const now = new Date();

    const updated = FamilyStabilityPlanSchema.parse({
      ...existing,
      residentAccepted: false,
      status: "withdrawn",
      updatedAt: now,
    });

    const saved = await this.repository.update(planId, updated);

    await this.audit.record({
      action: "stability_plan.resident_withdrew",
      planId,
      householdId,
      actorId: residentActorId,
      timestamp: now,
    });

    return saved;
  }
}
