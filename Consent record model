
import { z } from "zod";

export const ConsentPurposeSchema = z.enum([
  "household_assessment",
  "family_stability_planning",
  "resource_referral",
  "interagency_information_sharing",
  "follow_up_contact",
  "outcome_measurement",
]);

export const ConsentStatusSchema = z.enum([
  "granted",
  "declined",
  "withdrawn",
  "expired",
  "superseded",
]);

export const ConsentMethodSchema = z.enum([
  "in_person",
  "secure_web",
  "telephone",
  "written",
  "authorized_representative",
]);

export const ConsentRecordSchema = z.object({
  id: z.string().uuid(),

  householdId: z.string().uuid(),

  residentId: z.string().uuid(),

  purpose: ConsentPurposeSchema,

  status: ConsentStatusSchema,

  scope: z.object({
    permittedDataCategories: z.array(
      z.enum([
        "contact_information",
        "household_composition",
        "housing_needs",
        "utility_needs",
        "food_needs",
        "transportation_needs",
        "employment_needs",
        "childcare_needs",
        "healthcare_access_needs",
        "education_needs",
        "referral_status",
      ])
    ).min(1),

    receivingOrganizationIds: z.array(z.string().uuid()).default([]),

    permittedUses: z.array(z.string().trim().min(1).max(250)).min(1),
  }),

  method: ConsentMethodSchema,

  disclosureTextVersion: z.string().trim().min(1).max(100),

  grantedAt: z.coerce.date().optional(),

  effectiveAt: z.coerce.date().optional(),

  expiresAt: z.coerce.date().optional(),

  withdrawnAt: z.coerce.date().optional(),

  recordedByCoordinatorId: z.string().uuid().optional(),

  representative: z.object({
    name: z.string().trim().min(1).max(150),
    authorityDescription: z.string().trim().min(1).max(500),
    verificationReference: z.string().trim().min(1).max(200).optional(),
  }).optional(),

  createdAt: z.coerce.date(),

  updatedAt: z.coerce.date(),
}).superRefine((record, context) => {
  if (
    record.status === "granted" &&
    (!record.grantedAt || !record.effectiveAt)
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["grantedAt"],
      message:
        "Granted consent requires grant and effective dates.",
    });
  }

  if (
    record.status === "withdrawn" &&
    !record.withdrawnAt
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["withdrawnAt"],
      message: "Withdrawn consent requires a withdrawal date.",
    });
  }

  if (
    record.expiresAt &&
    record.effectiveAt &&
    record.expiresAt <= record.effectiveAt
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["expiresAt"],
      message: "Consent expiration must be after its effective date.",
    });
  }

  if (
    record.method === "authorized_representative" &&
    !record.representative
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["representative"],
      message:
        "Representative details are required for representative consent.",
    });
  }
});

export type ConsentRecord = z.infer<typeof ConsentRecordSchema>;
export type ConsentPurpose = z.infer<typeof ConsentPurposeSchema>;
export type ConsentStatus = z.infer<typeof ConsentStatusSchema>;

export function validateConsentRecord(
  input: unknown
): ConsentRecord {
  return ConsentRecordSchema.parse(input);
}

export function isConsentCurrentlyValid(
  record: ConsentRecord,
  requiredPurpose: ConsentPurpose,
  receivingOrganizationId?: string,
  requiredDataCategory?: string
): boolean {
  const now = new Date();

  if (record.status !== "granted") {
    return false;
  }

  if (!record.grantedAt || !record.effectiveAt) {
    return false;
  }

  if (record.effectiveAt > now) {
    return false;
  }

  if (record.expiresAt && record.expiresAt <= now) {
    return false;
  }

  if (record.purpose !== requiredPurpose) {
    return false;
  }

  if (
    receivingOrganizationId &&
    !record.scope.receivingOrganizationIds.includes(
      receivingOrganizationId
    )
  ) {
    return false;
  }

  if (
    requiredDataCategory &&
    !record.scope.permittedDataCategories.includes(
      requiredDataCategory as
        (typeof record.scope.permittedDataCategories)[number]
    )
  ) {
    return false;
  }

  return true;
}
