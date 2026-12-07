import type { TargetStrategy } from "./strategies/TargetStrategy";
import { Unit, type UnitData } from "./Unit";

export interface TroopData extends UnitData {
  trainingCost: number;
  trainingTime: number;
  elixirType: string;
}

export class Troop extends Unit {
  private trainingCost: number;
  private trainingTime: number;
  private elixirType: string;

  constructor(data: TroopData, targetStrategy: TargetStrategy) {
    super(data, targetStrategy);
    this.trainingCost = data.trainingCost;
    this.trainingTime = data.trainingTime;
    this.elixirType = data.elixirType;
  }

  // ---- Helpers (not in the diagram) ----

  public getTrainingCost(): number {
    return this.trainingCost;
  }

  public getTrainingTime(): number {
    return this.trainingTime;
  }

  public getElixirType(): string {
    return this.elixirType;
  }
}
