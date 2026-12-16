
import { EarlyWarning } from "../domain/EarlyWarning.js";

export interface EarlyWarningSearchFilters {
  householdId?: string;
  category?: EarlyWarning["category"];
  severity?: EarlyWarning["severity"];
  status?: EarlyWarning["status"];
  humanReviewRequired?: boolean;
  createdAfter?: Date;
  createdBefore?: Date;
  limit?: number;
  offset?: number;
}

export interface EarlyWarningRepository {
  create(warning: EarlyWarning): Promise<EarlyWarning>;

  findById(id: string): Promise<EarlyWarning | null>;

  findByHousehold(
    householdId: string,
    filters?: EarlyWarningSearchFilters
  ): Promise<EarlyWarning[]>;

  findPendingReview(
    filters?: EarlyWarningSearchFilters
  ): Promise<EarlyWarning[]>;

  update(
    id: string,
    changes: Partial<EarlyWarning>
  ): Promise<EarlyWarning>;

  search(
    filters: EarlyWarningSearchFilters
  ): Promise<EarlyWarning[]>;

  count(
    filters?: EarlyWarningSearchFilters
  ): Promise<number>;
}

export class EarlyWarningRepositoryError extends Error {
  constructor(
    message: string,
    public readonly operation: string,
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = "EarlyWarningRepositoryError";
  }
}
