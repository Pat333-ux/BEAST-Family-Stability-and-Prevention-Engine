
import {
  EarlyWarning
} from "../domain/EarlyWarning";

export interface EarlyWarningRepository {
  create(
    warning: EarlyWarning
  ): Promise<EarlyWarning>;

  findById(
    id: string
  ): Promise<EarlyWarning | null>;

  findByHouseholdId(
    householdId: string
  ): Promise<EarlyWarning[]>;

  findActiveByHouseholdId(
    householdId: string
  ): Promise<EarlyWarning[]>;

  findByStatus(
    status: EarlyWarning["status"]
  ): Promise<EarlyWarning[]>;

  findByCoordinatorId(
    coordinatorId: string
  ): Promise<EarlyWarning[]>;

  update(
    id: string,
    changes: Partial<EarlyWarning>
  ): Promise<EarlyWarning | null>;

  resolve(
    id: string,
    resolvedAt: Date,
    resolutionNotes: string
  ): Promise<EarlyWarning | null>;

  archive(
    id: string,
    archivedAt: Date
  ): Promise<boolean>;
}
