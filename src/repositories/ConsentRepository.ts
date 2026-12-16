
import { ConsentRecord } from "../domain/ConsentRecord";

export interface ConsentRepository {
  create(consent: ConsentRecord): Promise<ConsentRecord>;

  findById(id: string): Promise<ConsentRecord | null>;

  findByHouseholdId(
    householdId: string
  ): Promise<ConsentRecord[]>;

  findActiveByHouseholdId(
    householdId: string
  ): Promise<ConsentRecord[]>;

  update(
    id: string,
    consent: Partial<ConsentRecord>
  ): Promise<ConsentRecord | null>;

  revoke(
    id: string,
    revokedAt: Date
  ): Promise<ConsentRecord | null>;

  deleteExpired(
    before: Date
  ): Promise<number>;
}
