
import { ReferralFollowUp } from "../domain/ReferralFollowUp";
import { ReferralFollowUpRepository } from "../repositories/ReferralFollowUpRepository";

export type FollowUpUpdate = Omit<
  Partial<ReferralFollowUp>,
  "id" | "referralId" | "householdId" | "coordinatorId"
>;

export class ReferralFollowUpManagementService {
  constructor(
    private readonly repository: ReferralFollowUpRepository
  ) {}

  async scheduleFollowUp(
    followUp: ReferralFollowUp
  ): Promise<ReferralFollowUp> {
    if (
      !followUp.id ||
      !followUp.referralId ||
      !followUp.householdId ||
      !followUp.coordinatorId
    ) {
      throw new Error(
        "Follow-up requires an ID, referral, household, and coordinator."
      );
    }

    if (followUp.scheduledAt.getTime() < 0) {
      throw new Error("Invalid follow-up date.");
    }

    if (followUp.contactAttemptCount < 0) {
      throw new Error("Contact attempt count cannot be negative.");
    }

    return this.repository.create(followUp);
  }

  async getFollowUp(
    id: string
  ): Promise<ReferralFollowUp | null> {
    return this.repository.findById(id);
  }

  async getReferralFollowUps(
    referralId: string
  ): Promise<ReferralFollowUp[]> {
    return this.repository.findByReferralId(referralId);
  }

  async getHouseholdFollowUps(
    householdId: string
  ): Promise<ReferralFollowUp[]> {
    return this.repository.findByHouseholdId(householdId);
  }

  async getCoordinatorFollowUps(
    coordinatorId: string
  ): Promise<ReferralFollowUp[]> {
    return this.repository.findByCoordinatorId(coordinatorId);
  }

  async getOverdueFollowUps(
    referenceDate: Date = new Date()
  ): Promise<ReferralFollowUp[]> {
    return this.repository.findOverdue(referenceDate);
  }

  async updateFollowUp(
    id: string,
    changes: FollowUpUpdate
  ): Promise<ReferralFollowUp> {
    const existing = await this.repository.findById(id);

    if (!existing) {
      throw new Error("Follow-up not found.");
    }

    if (
      changes.contactAttemptCount !== undefined &&
      changes.contactAttemptCount < 0
    ) {
      throw new Error("Contact attempt count cannot be negative.");
    }

    const updated = await this.repository.update(id, {
      ...changes,
      updatedAt: new Date()
    });

    if (!updated) {
      throw new Error("Unable to update follow-up.");
    }

    return updated;
  }

  async completeFollowUp(
    id: string,
    outcomeSummary?: string
  ): Promise<ReferralFollowUp> {
    const existing = await this.repository.findById(id);

    if (!existing) {
      throw new Error("Follow-up not found.");
    }

    if (
      existing.status === "completed" ||
      existing.status === "cancelled"
    ) {
      throw new Error(
        "This follow-up is already closed."
      );
    }

    const completed = await this.repository.complete(
      id,
      new Date(),
      outcomeSummary
    );

    if (!completed) {
      throw new Error("Unable to complete follow-up.");
    }

    return completed;
  }

  async getFollowUpsByStatus(
    status: ReferralFollowUp["status"]
  ): Promise<ReferralFollowUp[]> {
    return this.repository.findByStatus(status);
  }

  async archiveFollowUp(id: string): Promise<boolean> {
    const existing = await this.repository.findById(id);

    if (!existing) {
      throw new Error("Follow-up not found.");
    }

    return this.repository.archive(id);
  }
}
