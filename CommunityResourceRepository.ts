
import {
  CommunityResource
} from "../domain/CommunityResource";

export interface CommunityResourceRepository {
  create(
    resource: CommunityResource
  ): Promise<CommunityResource>;

  findById(
    id: string
  ): Promise<CommunityResource | null>;

  findAll(): Promise<CommunityResource[]>;

  findByOrganizationId(
    organizationId: string
  ): Promise<CommunityResource[]>;

  findByCategory(
    category: string
  ): Promise<CommunityResource[]>;

  findAvailable(): Promise<CommunityResource[]>;

  search(
    searchTerm: string
  ): Promise<CommunityResource[]>;

  update(
    id: string,
    changes: Partial<CommunityResource>
  ): Promise<CommunityResource | null>;

  deactivate(
    id: string,
    deactivatedAt: Date
  ): Promise<CommunityResource | null>;
}
