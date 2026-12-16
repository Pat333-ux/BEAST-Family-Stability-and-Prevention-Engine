
import { z } from "zod";

export const ReferralStatusSchema = z.enum([
  "draft",
  "awaiting-consent",
  "ready-to-send",
  "submitted",
  "acknowledged",
  "accepted",
  "waitlisted",
  "service-in-progress",
  "service-received",
  "declined",
  "cancelled",
  "unable-to-contact",
  "closed",
]);

export const ReferralOutcomeSchema = z.enum([
  "assistance-received",
  "partial-assistance",
  "waitlisted",
  "ineligible",
  "service-unavailable",
  "resident-declined",
  "no-response",
  "unknown",
]);

export const ResourceReferralSchema = z.object({
  id: z.string().uuid(),

  householdId: z.string().uuid(),

  resourceId: z.string().uuid(),

  organizationId: z.string().uuid(),

  status: ReferralStatusSchema.default("draft"),

  outcome: ReferralOutcomeSchema.optional(),

  requestedServices: z.array(
    z.string().min(1).max(300)
  ).min(1),

  consentVerified: z.boolean().default(false),

  consentRecordId: z.string().uuid().optional(),

  createdBy: z.string().uuid(),

  assignedCoordinatorId: z.string().uuid().optional(),

  submittedAt: z.string().datetime().optional(),

  acknowledgedAt: z.string().datetime().optional(),

  completedAt: z.string().datetime().optional(),

  followUpDate: z.string().date().optional(),

  residentFeedback: z.string().max(2000).optional(),

  agencyResponse: z.string().max(2000).optional(),

  createdAt: z.string().datetime(),

  updatedAt: z.string().datetime(),
}).strict().superRefine((referral, context) => {
  if (
    ["submitted", "acknowledged", "accepted",
      "waitlisted", "service-in-progress",
      "service-received"].includes(referral.status)
    && !referral.consentVerified
  ) {
    context.addIssue({
      code: "custom",
      path: ["consentVerified"],
      message: "Verified authorization is required before referral submission.",
    });
  }

  if (
    referral.status === "service-received"
    && !referral.completedAt
  ) {
    context.addIssue({
      code: "custom",
      path: ["completedAt"],
      message: "Service completion must have a recorded timestamp.",
    });
  }
});

export type ResourceReferral = z.infer<
  typeof ResourceReferralSchema
>;

export type ReferralStatus = z.infer<
  typeof ReferralStatusSchema
>;

export type ReferralOutcome = z.infer<
  typeof ReferralOutcomeSchema
>;

export function validateResourceReferral(
  input: unknown
): ResourceReferral {
  return ResourceReferralSchema.parse(input);
}

export function safelyValidateResourceReferral(input: unknown) {
  return ResourceReferralSchema.safeParse(input);
}
