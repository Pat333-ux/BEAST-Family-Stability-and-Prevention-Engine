
import { ReferralFollowUp } from "../domain/ReferralFollowUp";

export interface ReferralFollowUpRepository {
  create(
    followUp: ReferralFollowUp
  ): Promise<ReferralFollowUp>;

  findById(
    id: string
  ): Promise<ReferralFollowUp | null>;

  findByReferralId(
    referralId: string
  ): Promise<ReferralFollowUp[]>;

  findByHouseholdId(
    householdId: string
  ): Promise<ReferralFollowUp[]>;

  findByCoordinatorId(
    coordinatorId: string
  ): Promise<ReferralFollowUp[]>;

  findByStatus(
    status: ReferralFollowUp["status"]
  ): Promise<ReferralFollowUp[]>;

  findScheduledBetween(
    startDate: Date,
    endDate: Date
  ): Promise<ReferralFollowUp[]>;

  findOverdue(
    referenceDate: Date
  ): Promise<ReferralFollowUp[]>;

  update(
    id: string,
    changes: Partial<
      Omit<
        ReferralFollowUp,
        "id" | "referralId" | "householdId" | "coordinatorId"
      >
    >
  ): Promise<ReferralFollowUp | null>;

  complete(
    id: string,
    completedAt: Date,
    outcomeSummary?: string
  ): Promise<ReferralFollowUp | null>;

  archive(
    id: string
  ): Promise<boolean>;
}
