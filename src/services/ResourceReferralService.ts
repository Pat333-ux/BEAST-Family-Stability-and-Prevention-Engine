
import { randomUUID } from "node:crypto";
import {
  ResourceReferral,
  ResourceReferralSchema
} from "../domain/ResourceReferral.js";
import {
  ResourceReferralRepository
} from "../repositories/ResourceReferralRepository.js";

export interface CreateResourceReferralInput {
  householdId: string;
  resourceId: string;
  organizationId: string;
  coordinatorId: string;
  reason: string;
}

export class ResourceReferralService {
  constructor(
    private readonly repository: ResourceReferralRepository
  ) {}

  async create(
    input: CreateResourceReferralInput
  ): Promise<ResourceReferral> {
    const referral = ResourceReferralSchema.parse({
      ...input,
      id: randomUUID(),
      status: "pending",
      createdAt: new Date().toISOString()
    });

    return this.repository.create(referral);
  }

  async getById(
    id: string
  ): Promise<ResourceReferral | null> {
    return this.repository.findById(id);
  }

  async getHouseholdReferrals(
    householdId: string
  ): Promise<ResourceReferral[]> {
    if (!householdId) {
      throw new Error("Household ID is required.");
    }

    return this.repository.findByHousehold(householdId);
  }

  async getResourceReferrals(
    resourceId: string
  ): Promise<ResourceReferral[]> {
    if (!resourceId) {
      throw new Error("Resource ID is required.");
    }

    return this.repository.findByResource(resourceId);
  }

  async updateStatus(
    id: string,
    status: ResourceReferral["status"]
  ): Promise<ResourceReferral | null> {
    const existing = await this.repository.findById(id);

    if (!existing) {
      return null;
    }

    return this.repository.update(id, {
      status
    });
  }

  async count(): Promise<number> {
    return this.repository.count();
  }
}
