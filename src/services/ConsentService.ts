
import {
  ConsentPurpose,
  ConsentRecord,
  ConsentRecordSchema,
  isConsentCurrentlyValid,
} from "../domain/ConsentRecord.js";

export interface ConsentRepository {
  create(record: ConsentRecord): Promise<ConsentRecord>;
  findById(id: string): Promise<ConsentRecord | null>;
  update(
    id: string,
    changes: Partial<ConsentRecord>
  ): Promise<ConsentRecord>;
}

export interface ConsentAuditLogger {
  record(event: {
    action: string;
    consentRecordId: string;
    householdId: string;
    actorId: string;
    timestamp: Date;
    details?: Record<string, string>;
  }): Promise<void>;
}

export interface GrantConsentInput {
  id: string;
  householdId: string;
  residentId: string;
  purpose: ConsentPurpose;
  scope: ConsentRecord["scope"];
  method: ConsentRecord["method"];
  disclosureTextVersion: string;
  actorId: string;
  grantedAt: Date;
  expiresAt?: Date;
  representative?: ConsentRecord["representative"];
}

export class ConsentService {
  constructor(
    private readonly repository: ConsentRepository,
    private readonly audit: ConsentAuditLogger
  ) {}

  async grant(
    input: GrantConsentInput
  ): Promise<ConsentRecord> {
    const now = new Date();

    const record = ConsentRecordSchema.parse({
      id: input.id,
      householdId: input.householdId,
      residentId: input.residentId,
      purpose: input.purpose,
      status: "granted",
      scope: input.scope,
      method: input.method,
      disclosureTextVersion: input.disclosureTextVersion,
      grantedAt: input.grantedAt,
      effectiveAt: input.grantedAt,
      expiresAt: input.expiresAt,
      recordedByCoordinatorId: input.actorId,
      representative: input.representative,
      createdAt: now,
      updatedAt: now,
    });

    const saved = await this.repository.create(record);

    await this.audit.record({
      action: "consent.granted",
      consentRecordId: saved.id,
      householdId: saved.householdId,
      actorId: input.actorId,
      timestamp: now,
      details: {
        purpose: saved.purpose,
        method: saved.method,
        disclosureVersion: saved.disclosureTextVersion,
      },
    });

    return saved;
  }

  async withdraw(
    consentRecordId: string,
    actorId: string
  ): Promise<ConsentRecord> {
    const existing = await this.repository.findById(
      consentRecordId
    );

    if (!existing) {
      throw new Error("Consent record not found.");
    }

    if (existing.status !== "granted") {
      throw new Error(
        "Only currently granted consent can be withdrawn."
      );
    }

    const now = new Date();

    const updated = await this.repository.update(
      consentRecordId,
      {
        status: "withdrawn",
        withdrawnAt: now,
        updatedAt: now,
      }
    );

    await this.audit.record({
      action: "consent.withdrawn",
      consentRecordId: updated.id,
      householdId: updated.householdId,
      actorId,
      timestamp: now,
    });

    return updated;
  }

  async verify(
    consentRecordId: string,
    purpose: ConsentPurpose,
    receivingOrganizationId?: string,
    dataCategory?: string
  ): Promise<boolean> {
    const record = await this.repository.findById(
      consentRecordId
    );

    if (!record) {
      return false;
    }

    return isConsentCurrentlyValid(
      record,
      purpose,
      receivingOrganizationId,
      dataCategory
    );
  }
}
