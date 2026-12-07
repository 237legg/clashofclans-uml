import type { TargetStrategy } from "./strategies/TargetStrategy";
import { Unit, type UnitData } from "./Unit";

export interface HeroData extends UnitData {
  regenerationTime: number;
  activeEquipment: string;
}

export abstract class Hero extends Unit {
  protected regenerationTime: number;
  protected activeEquipment: string;

  constructor(data: HeroData, targetStrategy: TargetStrategy) {
    super(data, targetStrategy);
    this.regenerationTime = data.regenerationTime;
    this.activeEquipment = data.activeEquipment;
  }

  public abstract activateAbility(): void;
}
