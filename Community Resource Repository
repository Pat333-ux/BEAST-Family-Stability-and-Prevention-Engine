
import { CommunityResource } from "../domain/CommunityResource.js";

export interface CommunityResourceFilters {
  organizationId?: string;
  category?: string;
  status?: string;
  serviceArea?: string;
  verifiedOnly?: boolean;
  searchTerm?: string;
}

export interface CommunityResourceRepository {
  create(resource: CommunityResource): Promise<CommunityResource>;

  findById(id: string): Promise<CommunityResource | null>;

  findByOrganization(
    organizationId: string
  ): Promise<CommunityResource[]>;

  search(
    filters: CommunityResourceFilters
  ): Promise<CommunityResource[]>;

  update(
    id: string,
    updates: Partial<CommunityResource>
  ): Promise<CommunityResource | null>;

  delete(id: string): Promise<boolean>;

  count(filters?: CommunityResourceFilters): Promise<number>;
}

export class InMemoryCommunityResourceRepository
  implements CommunityResourceRepository
{
  private readonly resources = new Map<string, CommunityResource>();

  async create(
    resource: CommunityResource
  ): Promise<CommunityResource> {
    if (this.resources.has(resource.id)) {
      throw new Error("Community resource already exists.");
    }

    this.resources.set(resource.id, resource);
    return resource;
  }

  async findById(id: string): Promise<CommunityResource | null> {
    return this.resources.get(id) ?? null;
  }

  async findByOrganization(
    organizationId: string
  ): Promise<CommunityResource[]> {
    return Array.from(this.resources.values()).filter(
      (resource) => resource.organizationId === organizationId
    );
  }

  async search(
    filters: CommunityResourceFilters
  ): Promise<CommunityResource[]> {
    return Array.from(this.resources.values()).filter((resource) => {
      if (
        filters.organizationId &&
        resource.organizationId !== filters.organizationId
      ) {
        return false;
      }

      if (
        filters.category &&
        resource.category !== filters.category
      ) {
        return false;
      }

      if (
        filters.status &&
        resource.status !== filters.status
      ) {
        return false;
      }

      if (
        filters.serviceArea &&
        !resource.serviceAreas.includes(filters.serviceArea)
      ) {
        return false;
      }

      if (
        filters.verifiedOnly &&
        !resource.verified
      ) {
        return false;
      }

      if (filters.searchTerm) {
        const term = filters.searchTerm.toLowerCase();

        const searchableText = [
          resource.name,
          resource.description,
          resource.category
        ]
          .join(" ")
          .toLowerCase();

        if (!searchableText.includes(term)) {
          return false;
        }
      }

      return true;
    });
  }

  async update(
    id: string,
    updates: Partial<CommunityResource>
  ): Promise<CommunityResource | null> {
    const existing = this.resources.get(id);

    if (!existing) {
      return null;
    }

    const updated = {
      ...existing,
      ...updates,
      id: existing.id
    };

    this.resources.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.resources.delete(id);
  }

  async count(
    filters: CommunityResourceFilters = {}
  ): Promise<number> {
    const matchingResources = await this.search(filters);
    return matchingResources.length;
  }
}
