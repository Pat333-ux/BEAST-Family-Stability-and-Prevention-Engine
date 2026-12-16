
export interface ReferralPerformanceMetrics {
  id: string;
  reportingPeriodStart: Date;
  reportingPeriodEnd: Date;

  totalReferrals: number;
  acknowledgedReferrals: number;
  acceptedReferrals: number;
  declinedReferrals: number;
  completedReferrals: number;
  unresolvedReferrals: number;

  totalFollowUps: number;
  overdueFollowUps: number;
  completedFollowUps: number;

  averageTimeToAcknowledgmentHours: number | null;
  averageTimeToCompletionDays: number | null;

  reportingOrganizationId?: string;

  calculatedAt: Date;
  createdAt: Date;
}

export function calculateReferralCompletionRate(
  metrics: ReferralPerformanceMetrics
): number {
  if (metrics.totalReferrals <= 0) {
    return 0;
  }

  return (
    metrics.completedReferrals /
    metrics.totalReferrals
  ) * 100;
}

export function calculateFollowUpCompletionRate(
  metrics: ReferralPerformanceMetrics
): number {
  if (metrics.totalFollowUps <= 0) {
    return 0;
  }

  return (
    metrics.completedFollowUps /
    metrics.totalFollowUps
  ) * 100;
}

export function calculateOverdueFollowUpRate(
  metrics: ReferralPerformanceMetrics
): number {
  if (metrics.totalFollowUps <= 0) {
    return 0;
  }

  return (
    metrics.overdueFollowUps /
    metrics.totalFollowUps
  ) * 100;
}

export function validateReferralMetrics(
  metrics: ReferralPerformanceMetrics
): boolean {
  const counts = [
    metrics.totalReferrals,
    metrics.acknowledgedReferrals,
    metrics.acceptedReferrals,
    metrics.declinedReferrals,
    metrics.completedReferrals,
    metrics.unresolvedReferrals,
    metrics.totalFollowUps,
    metrics.overdueFollowUps,
    metrics.completedFollowUps
  ];

  return (
    counts.every(
      (count) => Number.isInteger(count) && count >= 0
    ) &&
    metrics.reportingPeriodStart.getTime() <=
      metrics.reportingPeriodEnd.getTime() &&
    metrics.acknowledgedReferrals <= metrics.totalReferrals &&
    metrics.acceptedReferrals <= metrics.totalReferrals &&
    metrics.declinedReferrals <= metrics.totalReferrals &&
    metrics.completedReferrals <= metrics.totalReferrals &&
    metrics.unresolvedReferrals <= metrics.totalReferrals &&
    metrics.overdueFollowUps <= metrics.totalFollowUps &&
    metrics.completedFollowUps <= metrics.totalFollowUps
  );
}
