import type { Building } from "../Building";
import type { BuildingState } from "./BuildingState";
import { UpgradingState } from "./UpgradingState";

export class ActiveState implements BuildingState {
  public startUpgrade(b: Building): void {
    b.setState(new UpgradingState());
  }

  public executeAction(b: Building): void {
    void b;
  }
}
