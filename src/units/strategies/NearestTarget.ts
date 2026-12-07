import type { Building } from "../../buildings/Building";
import type { Unit } from "../Unit";
import type { TargetStrategy } from "./TargetStrategy";

export class NearestTarget implements TargetStrategy {

  public chooseTarget(u: Unit, targets: Building[]): Building | null {
    void u;
    return targets.find((b) => !b.isDestroyed()) ?? null;
  }
}
