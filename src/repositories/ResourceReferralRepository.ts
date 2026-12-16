
import { ResourceReferral } from "../domain/ResourceReferral.js";

export interface ResourceReferralRepository {
  create(referral: ResourceReferral): Promise<ResourceReferral>;

  findById(id: string): Promise<ResourceReferral | null>;

  findByHousehold(
    householdId: string
  ): Promise<ResourceReferral[]>;

  findByResource(
    resourceId: string
  ): Promise<ResourceReferral[]>;

  update(
    id: string,
    updates: Partial<ResourceReferral>
  ): Promise<ResourceReferral | null>;

  delete(id: string): Promise<boolean>;

  count(): Promise<number>;
}

export class InMemoryResourceReferralRepository
  implements ResourceReferralRepository
{
  private readonly referrals = new Map<string, ResourceReferral>();

  async create(
    referral: ResourceReferral
  ): Promise<ResourceReferral> {
    if (this.referrals.has(referral.id)) {
      throw new Error("Resource referral already exists.");
    }

    this.referrals.set(referral.id, referral);
    return referral;
  }

  async findById(id: string): Promise<ResourceReferral | null> {
    return this.referrals.get(id) ?? null;
  }

  async findByHousehold(
    householdId: string
  ): Promise<ResourceReferral[]> {
    return Array.from(this.referrals.values()).filter(
      (referral) => referral.householdId === householdId
    );
  }

  async findByResource(
    resourceId: string
  ): Promise<ResourceReferral[]> {
    return Array.from(this.referrals.values()).filter(
      (referral) => referral.resourceId === resourceId
    );
  }

  async update(
    id: string,
    updates: Partial<ResourceReferral>
  ): Promise<ResourceReferral | null> {
    const existing = this.referrals.get(id);

    if (!existing) {
      return null;
    }

    const updated = {
      ...existing,
      ...updates,
      id: existing.id
    };

    this.referrals.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.referrals.delete(id);
  }

  async count(): Promise<number> {
    return this.referrals.size;
  }
}
