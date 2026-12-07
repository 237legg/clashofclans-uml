import type { Building } from "../Building";

/** «interface» of the State pattern. */
export interface BuildingState {
  startUpgrade(b: Building): void;
  executeAction(b: Building): void;
}
