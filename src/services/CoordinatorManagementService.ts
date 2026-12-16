
import {
  Coordinator,
  isCoordinatorActive
} from "../domain/Coordinator";

import {
  CoordinatorRepository
} from "../repositories/CoordinatorRepository";

import {
  hasCoordinatorPermission,
  CoordinatorPermission
} from "../domain/CoordinatorAuthorizationPolicy";

export class CoordinatorManagementService {
  constructor(
    private readonly coordinatorRepository: CoordinatorRepository
  ) {}

  async registerCoordinator(
    coordinator: Coordinator
  ): Promise<Coordinator> {
    if (
      !coordinator.userId ||
      !coordinator.organizationId ||
      !coordinator.email
    ) {
      throw new Error("Required coordinator information is missing.");
    }

    if (!coordinator.role) {
      throw new Error("Coordinator role is required.");
    }

    return this.coordinatorRepository.create(coordinator);
  }

  async getCoordinator(
    id: string
  ): Promise<Coordinator | null> {
    return this.coordinatorRepository.findById(id);
  }

  async getOrganizationCoordinators(
    organizationId: string
  ): Promise<Coordinator[]> {
    return this.coordinatorRepository.findByOrganizationId(
      organizationId
    );
  }

  async authorizeCoordinator(
    coordinatorId: string,
    permission: CoordinatorPermission
  ): Promise<boolean> {
    const coordinator =
      await this.coordinatorRepository.findById(coordinatorId);

    if (!coordinator || !isCoordinatorActive(coordinator)) {
      return false;
    }

    const rolePermission = hasCoordinatorPermission(
      coordinator.role,
      permission
    );

    const additionalPermission =
      coordinator.additionalPermissions?.includes(permission) ?? false;

    return rolePermission || additionalPermission;
  }

  async assignHousehold(
    coordinatorId: string,
    householdId: string
  ): Promise<Coordinator> {
    if (!householdId) {
      throw new Error("Household ID is required.");
    }

    const coordinator =
      await this.coordinatorRepository.findById(coordinatorId);

    if (!coordinator || !isCoordinatorActive(coordinator)) {
      throw new Error("Active coordinator not found.");
    }

    const updated =
      await this.coordinatorRepository.assignHousehold(
        coordinatorId,
        householdId
      );

    if (!updated) {
      throw new Error("Household assignment failed.");
    }

    return updated;
  }

  async deactivateCoordinator(
    coordinatorId: string
  ): Promise<Coordinator> {
    const updated =
      await this.coordinatorRepository.updateStatus(
        coordinatorId,
        "inactive"
      );

    if (!updated) {
      throw new Error("Coordinator not found.");
    }

    return updated;
  }
}
