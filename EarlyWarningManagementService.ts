
import {
  EarlyWarning
} from "../domain/EarlyWarning";

import {
  EarlyWarningRepository
} from "../repositories/EarlyWarningRepository";

export class EarlyWarningManagementService {
  constructor(
    private readonly warningRepository: EarlyWarningRepository
  ) {}

  async createWarning(
    warning: EarlyWarning
  ): Promise<EarlyWarning> {
    if (!warning.id || !warning.householdId) {
      throw new Error("Warning ID and household ID are required.");
    }

    if (!warning.coordinatorId) {
      throw new Error("Coordinator ID is required.");
    }

    return this.warningRepository.create(warning);
  }

  async getWarning(
    id: string
  ): Promise<EarlyWarning | null> {
    return this.warningRepository.findById(id);
  }

  async getHouseholdWarnings(
    householdId: string
  ): Promise<EarlyWarning[]> {
    return this.warningRepository.findByHouseholdId(
      householdId
    );
  }

  async getActiveHouseholdWarnings(
    householdId: string
  ): Promise<EarlyWarning[]> {
    return this.warningRepository.findActiveByHouseholdId(
      householdId
    );
  }

  async getCoordinatorWarnings(
    coordinatorId: string
  ): Promise<EarlyWarning[]> {
    return this.warningRepository.findByCoordinatorId(
      coordinatorId
    );
  }

  async updateWarning(
    id: string,
    changes: Partial<EarlyWarning>
  ): Promise<EarlyWarning> {
    const updated = await this.warningRepository.update(
      id,
      {
        ...changes,
        id: undefined,
        householdId: undefined,
        coordinatorId: undefined
      }
    );

    if (!updated) {
      throw new Error("Early warning record not found.");
    }

    return updated;
  }

  async resolveWarning(
    id: string,
    resolutionNotes: string
  ): Promise<EarlyWarning> {
    if (!resolutionNotes.trim()) {
      throw new Error("Resolution notes are required.");
    }

    const resolved = await this.warningRepository.resolve(
      id,
      new Date(),
      resolutionNotes
    );

    if (!resolved) {
      throw new Error("Unable to resolve warning.");
    }

    return resolved;
  }

  async archiveWarning(
    id: string
  ): Promise<void> {
    const archived = await this.warningRepository.archive(
      id,
      new Date()
    );

    if (!archived) {
      throw new Error("Unable to archive warning.");
    }
  }
}
