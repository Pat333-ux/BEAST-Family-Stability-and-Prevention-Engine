
import {
  CommunityResource
} from "../domain/CommunityResource";

import {
  CommunityResourceRepository
} from "../repositories/CommunityResourceRepository";

export interface ResourceMatchRequest {
  householdId: string;
  categories: string[];
  location?: string;
  accessibilityRequirements?: string[];
}

export interface ResourceMatchResult {
  resource: CommunityResource;
  matchedCategories: string[];
  accessibilityMatches: string[];
}

export class CommunityResourceMatchingService {
  constructor(
    private readonly resourceRepository: CommunityResourceRepository
  ) {}

  async findMatchingResources(
    request: ResourceMatchRequest
  ): Promise<ResourceMatchResult[]> {
    if (!request.householdId) {
      throw new Error("Household ID is required.");
    }

    if (!request.categories.length) {
      return [];
    }

    const resources =
      await this.resourceRepository.findAvailable();

    return resources
      .map(resource => {
        const resourceCategories = resource.category
          .map(category => category.toLowerCase());

        const matchedCategories = request.categories.filter(
          category =>
            resourceCategories.includes(category.toLowerCase())
        );

        const accessibilityMatches =
          (request.accessibilityRequirements ?? []).filter(
            requirement =>
              resource.accessibilityFeatures?.some(
                feature =>
                  feature.toLowerCase() === requirement.toLowerCase()
              )
          );

        return {
          resource,
          matchedCategories,
          accessibilityMatches
        };
      })
      .filter(result => result.matchedCategories.length > 0)
      .sort(
        (a, b) =>
          b.matchedCategories.length -
          a.matchedCategories.length
      );
  }

  async findResourcesByOrganization(
    organizationId: string
  ): Promise<CommunityResource[]> {
    return this.resourceRepository.findByOrganizationId(
      organizationId
    );
  }
}
