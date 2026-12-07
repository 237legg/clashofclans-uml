import type { Building } from "../../buildings/Building";
import { Defense } from "../../buildings/Defense";
import type { Unit } from "../Unit";
import type { TargetStrategy } from "./TargetStrategy";

export class DefensesTarget implements TargetStrategy {
  public chooseTarget(u: Unit, targets: Building[]): Building | null {
    void u;
    const standing = targets.filter((b) => !b.isDestroyed());
    return standing.find((b) => b instanceof Defense) ?? standing[0] ?? null;
  }
}
