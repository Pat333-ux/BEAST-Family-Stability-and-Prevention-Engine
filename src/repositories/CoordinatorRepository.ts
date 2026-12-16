
import { Coordinator } from "../domain/Coordinator";

export interface CoordinatorRepository {
  create(
    coordinator: Coordinator
  ): Promise<Coordinator>;

  findById(
    id: string
  ): Promise<Coordinator | null>;

  findByUserId(
    userId: string
  ): Promise<Coordinator | null>;

  findByOrganizationId(
    organizationId: string
  ): Promise<Coordinator[]>;

  findByHouseholdId(
    householdId: string
  ): Promise<Coordinator[]>;

  update(
    id: string,
    changes: Partial<Coordinator>
  ): Promise<Coordinator | null>;

  updateStatus(
    id: string,
    status: Coordinator["status"]
  ): Promise<Coordinator | null>;

  assignHousehold(
    coordinatorId: string,
    householdId: string
  ): Promise<Coordinator | null>;

  removeHouseholdAssignment(
    coordinatorId: string,
    householdId: string
  ): Promise<Coordinator | null>;
}
