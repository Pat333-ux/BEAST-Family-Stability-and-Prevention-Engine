
import {
  ConsentRecord,
  ConsentScope,
  hasConsentForScope,
  isConsentActive
} from "../domain/ConsentRecord";

import { ConsentRepository } from "../repositories/ConsentRepository";

export class ConsentManagementService {
  constructor(
    private readonly consentRepository: ConsentRepository
  ) {}

  async createConsent(
    consent: ConsentRecord
  ): Promise<ConsentRecord> {
    if (!consent.householdId || !consent.subjectId) {
      throw new Error("Household and subject IDs are required.");
    }

    if (!consent.scope.length) {
      throw new Error("At least one consent scope is required.");
    }

    if (!consent.grantedBy || !consent.recordedBy) {
      throw new Error("Consent authorization details are required.");
    }

    return this.consentRepository.create(consent);
  }

  async getConsent(
    id: string
  ): Promise<ConsentRecord | null> {
    return this.consentRepository.findById(id);
  }

  async getHouseholdConsents(
    householdId: string
  ): Promise<ConsentRecord[]> {
    return this.consentRepository.findByHouseholdId(
      householdId
    );
  }

  async verifyConsent(
    householdId: string,
    scope: ConsentScope
  ): Promise<boolean> {
    const consents =
      await this.consentRepository.findActiveByHouseholdId(
        householdId
      );

    return consents.some(consent =>
      hasConsentForScope(consent, scope)
    );
  }

  async revokeConsent(
    id: string,
    revokedAt: Date = new Date()
  ): Promise<ConsentRecord> {
    const existing =
      await this.consentRepository.findById(id);

    if (!existing) {
      throw new Error("Consent record not found.");
    }

    if (!isConsentActive(existing, revokedAt)) {
      throw new Error("Consent is not currently active.");
    }

    const revoked =
      await this.consentRepository.revoke(id, revokedAt);

    if (!revoked) {
      throw new Error("Unable to revoke consent.");
    }

    return revoked;
  }
}
