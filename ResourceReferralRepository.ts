
import {
  ResourceReferral
} from "../domain/ResourceReferral";

export interface ResourceReferralRepository {
  create(
    referral: ResourceReferral
  ): Promise<ResourceReferral>;

  findById(
    id: string
  ): Promise<ResourceReferral | null>;

  findByHouseholdId(
    householdId: string
  ): Promise<ResourceReferral[]>;

  findByResourceId(
    resourceId: string
  ): Promise<ResourceReferral[]>;

  findByOrganizationId(
    organizationId: string
  ): Promise<ResourceReferral[]>;

  findByStatus(
    status: ResourceReferral["status"]
  ): Promise<ResourceReferral[]>;

  findByCoordinatorId(
    coordinatorId: string
  ): Promise<ResourceReferral[]>;

  update(
    id: string,
    changes: Partial<ResourceReferral>
  ): Promise<ResourceReferral | null>;

  updateStatus(
    id: string,
    status: ResourceReferral["status"]
  ): Promise<ResourceReferral | null>;

  archive(
    id: string,
    archivedAt: Date
  ): Promise<boolean>;
}
