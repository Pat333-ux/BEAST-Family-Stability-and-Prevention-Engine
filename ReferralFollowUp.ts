
export type ReferralFollowUpStatus =
  | "scheduled"
  | "contact_attempted"
  | "awaiting_response"
  | "completed"
  | "unable_to_reach"
  | "cancelled";

export type ReferralFollowUpMethod =
  | "phone"
  | "email"
  | "in_person"
  | "secure_message"
  | "other";

export interface ReferralFollowUp {
  id: string;
  referralId: string;
  householdId: string;
  coordinatorId: string;

  scheduledAt: Date;
  completedAt?: Date;

  status: ReferralFollowUpStatus;
  method: ReferralFollowUpMethod;

  contactAttemptCount: number;
  outcomeSummary?: string;
  nextFollowUpAt?: Date;

  createdAt: Date;
  updatedAt: Date;
}

export function isFollowUpOverdue(
  followUp: ReferralFollowUp,
  referenceDate: Date = new Date()
): boolean {
  const completedStatuses: ReferralFollowUpStatus[] = [
    "completed",
    "cancelled"
  ];

  if (completedStatuses.includes(followUp.status)) {
    return false;
  }

  return followUp.scheduledAt.getTime() < referenceDate.getTime();
}

export function canCompleteFollowUp(
  followUp: ReferralFollowUp
): boolean {
  return (
    followUp.status !== "completed" &&
    followUp.status !== "cancelled"
  );
}

export function getNextFollowUpDate(
  followUp: ReferralFollowUp
): Date | null {
  if (!followUp.nextFollowUpAt) {
    return null;
  }

  return followUp.nextFollowUpAt;
}
