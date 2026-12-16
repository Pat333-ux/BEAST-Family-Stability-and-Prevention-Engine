
import { ResourceReferral } from "../../ResourceReferral";
import { ResourceReferralRepository } from "../repositories/ResourceReferralRepository";

export type ReferralUpdate = Omit<
  Partial<ResourceReferral>,
  | "id"
  | "householdId"
  | "resourceId"
  | "organizationId"
  | "coordinatorId"
  | "status"
>;

export class ResourceReferralManagementService {
  constructor(
    private readonly referralRepository: ResourceReferralRepository
  ) {}

  async createReferral(
    referral: ResourceReferral
  ): Promise<ResourceReferral> {
    if (
      !referral.id ||
      !referral.householdId ||
      !referral.resourceId ||
      !referral.coordinatorId
    ) {
      throw new Error(
        "Referral must include an ID, household, resource, and coordinator."
      );
    }

    return this.referralRepository.create(referral);
  }

  async getReferral(
    referralId: string
  ): Promise<ResourceReferral | null> {
    return this.referralRepository.findById(referralId);
  }

  async getHouseholdReferrals(
    householdId: string
  ): Promise<ResourceReferral[]> {
    return this.referralRepository.findByHouseholdId(householdId);
  }

  async getResourceReferrals(
    resourceId: string
  ): Promise<ResourceReferral[]> {
    return this.referralRepository.findByResourceId(resourceId);
  }

  async getOrganizationReferrals(
    organizationId: string
  ): Promise<ResourceReferral[]> {
    return this.referralRepository.findByOrganizationId(
      organizationId
    );
  }

  async getCoordinatorReferrals(
    coordinatorId: string
  ): Promise<ResourceReferral[]> {
    return this.referralRepository.findByCoordinatorId(
      coordinatorId
    );
  }

  async updateReferral(
    referralId: string,
    changes: ReferralUpdate
  ): Promise<ResourceReferral> {
    const existing =
      await this.referralRepository.findById(referralId);

    if (!existing) {
      throw new Error("Referral not found.");
    }

    const updated = await this.referralRepository.update(
      referralId,
      {
        ...changes,
        updatedAt: new Date()
      }
    );

    if (!updated) {
      throw new Error("Unable to update referral.");
    }

    return updated;
  }

  async updateReferralStatus(
    referralId: string,
    status: ResourceReferral["status"]
  ): Promise<ResourceReferral> {
    const existing =
      await this.referralRepository.findById(referralId);

    if (!existing) {
      throw new Error("Referral not found.");
    }

    const updated =
      await this.referralRepository.updateStatus(
        referralId,
        status
      );

    if (!updated) {
      throw new Error("Unable to update referral status.");
    }

    return updated;
  }

  async getReferralsByStatus(
    status: ResourceReferral["status"]
  ): Promise<ResourceReferral[]> {
    return this.referralRepository.findByStatus(status);
  }

  async archiveReferral(
    referralId: string
  ): Promise<ResourceReferral> {
    const existing =
      await this.referralRepository.findById(referralId);

    if (!existing) {
      throw new Error("Referral not found.");
    }

    const archived =
      await this.referralRepository.archive(referralId);

    if (!archived) {
      throw new Error("Unable to archive referral.");
    }

    return archived;
  }
}
