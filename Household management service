
import {
  Household,
  HouseholdSchema,
} from "../domain/Household.js";

import {
  HouseholdRepository,
  HouseholdSearchFilters,
} from "../repositories/HouseholdRepository.js";

import {
  requireCoordinatorPermission,
} from "../domain/CoordinatorAuthorization.js";

import { Coordinator } from "../domain/Coordinator.js";

export interface HouseholdAuditLogger {
  record(event: {
    action: string;
    householdId: string;
    actorId: string;
    timestamp: Date;
    details?: Record<string, string>;
  }): Promise<void>;
}

export class HouseholdService {
  constructor(
    private readonly repository: HouseholdRepository,
    private readonly audit: HouseholdAuditLogger
  ) {}

  async create(
    household: Household,
    coordinator: Coordinator
  ): Promise<Household> {
    requireCoordinatorPermission(
      coordinator,
      "household:create",
      {
        organizationId: household.organizationId,
        householdId: household.id,
      }
    );

    const validated = HouseholdSchema.parse(household);

    const existing = await this.repository.findById(
      validated.id
    );

    if (existing) {
      throw new Error("Household already exists.");
    }

    const saved = await this.repository.create(validated);

    await this.audit.record({
      action: "household.created",
      householdId: saved.id,
      actorId: coordinator.id,
      timestamp: new Date(),
    });

    return saved;
  }

  async getById(
    householdId: string,
    coordinator: Coordinator,
    organizationId: string
  ): Promise<Household> {
    requireCoordinatorPermission(
      coordinator,
      "household:read",
      {
        organizationId,
        householdId,
      }
    );

    const household = await this.repository.findById(
      householdId
    );

    if (!household) {
      throw new Error("Household not found.");
    }

    if (household.organizationId !== organizationId) {
      throw new Error("Household organization mismatch.");
    }

    return household;
  }

  async update(
    householdId: string,
    changes: Partial<Household>,
    coordinator: Coordinator,
    organizationId: string
  ): Promise<Household> {
    requireCoordinatorPermission(
      coordinator,
      "household:update",
      {
        organizationId,
        householdId,
      }
    );

    const existing = await this.repository.findById(
      householdId
    );

    if (!existing) {
      throw new Error("Household not found.");
    }

    if (existing.organizationId !== organizationId) {
      throw new Error("Household organization mismatch.");
    }

    const protectedFields: Array<keyof Household> = [
      "id",
      "referenceCode",
      "organizationId",
      "createdAt",
    ];

    for (const field of protectedFields) {
      if (
        field in changes &&
        changes[field] !== existing[field]
      ) {
        throw new Error(
          `Field ${String(field)} cannot be changed through this operation.`
        );
      }
    }

    const updated = HouseholdSchema.parse({
      ...existing,
      ...changes,
      updatedAt: new Date(),
    });

    const saved = await this.repository.update(
      householdId,
      updated
    );

    await this.audit.record({
      action: "household.updated",
      householdId,
      actorId: coordinator.id,
      timestamp: new Date(),
    });

    return saved;
  }

  async search(
    filters: HouseholdSearchFilters,
    coordinator: Coordinator
  ): Promise<Household[]> {
    requireCoordinatorPermission(
      coordinator,
      "household:read"
    );

    const limit = Math.min(
      Math.max(filters.limit ?? 25, 1),
      100
    );

    const offset = Math.max(filters.offset ?? 0, 0);

    return this.repository.search({
      ...filters,
      limit,
      offset,
    });
  }
}
