
import { randomUUID } from "node:crypto";
import {
  CommunityResource,
  CommunityResourceSchema
} from "../domain/CommunityResource.js";
import {
  CommunityResourceRepository,
  CommunityResourceFilters
} from "../repositories/CommunityResourceRepository.js";

export interface CreateCommunityResourceInput {
  organizationId: string;
  name: string;
  description: string;
  category: string;
  serviceAreas: string[];
  status: string;
  verified?: boolean;
}

export class CommunityResourceService {
  constructor(
    private readonly repository: CommunityResourceRepository
  ) {}

  async register(
    input: CreateCommunityResourceInput
  ): Promise<CommunityResource> {
    const resource = CommunityResourceSchema.parse({
      ...input,
      id: randomUUID(),
      verified: false
    });

    return this.repository.create(resource);
  }

  async getById(id: string): Promise<CommunityResource | null> {
    return this.repository.findById(id);
  }

  async search(
    filters: CommunityResourceFilters
  ): Promise<CommunityResource[]> {
    return this.repository.search(filters);
  }

  async getOrganizationResources(
    organizationId: string
  ): Promise<CommunityResource[]> {
    if (!organizationId) {
      throw new Error("Organization ID is required.");
    }

    return this.repository.findByOrganization(organizationId);
  }

  async verify(
    id: string
  ): Promise<CommunityResource | null> {
    const existing = await this.repository.findById(id);

    if (!existing) {
      return null;
    }

    return this.repository.update(id, {
      verified: true
    });
  }

  async update(
    id: string,
    updates: Partial<CreateCommunityResourceInput>
  ): Promise<CommunityResource | null> {
    const existing = await this.repository.findById(id);

    if (!existing) {
      return null;
    }

    const validated = CommunityResourceSchema.parse({
      ...existing,
      ...updates,
      id: existing.id
    });

    return this.repository.update(id, validated);
  }

  async remove(id: string): Promise<boolean> {
    const existing = await this.repository.findById(id);

    if (!existing) {
      return false;
    }

    return this.repository.delete(id);
  }

  async count(
    filters: CommunityResourceFilters = {}
  ): Promise<number> {
    return this.repository.count(filters);
  }
}
