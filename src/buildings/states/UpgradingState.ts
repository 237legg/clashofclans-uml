import type { Building } from "../Building";
import { ActiveState } from "./ActiveState";
import type { BuildingState } from "./BuildingState";

export class UpgradingState implements BuildingState {
  private remainingTime: number;

  constructor(remainingTime: number = 3) {
    this.remainingTime = remainingTime;
  }

  public startUpgrade(b: Building): void {
    throw new Error(`${b.getName()} is already upgrading.`);
  }

  public executeAction(b: Building): void {
    this.remainingTime = Math.max(0, this.remainingTime - 1);
    if (this.remainingTime === 0) {
      b.finishUpgrade();
      b.setState(new ActiveState());
    }
  }

  // ---- Helper (not in the diagram) ----

  public getRemainingTime(): number {
    return this.remainingTime;
  }
}
