import type { Building } from "../../buildings/Building";
import type { Unit } from "../Unit";


export interface TargetStrategy {
  chooseTarget(u: Unit, targets: Building[]): Building | null;
}
