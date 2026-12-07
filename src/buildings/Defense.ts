import type { Unit } from "../units/Unit";
import { Building, type BuildingData } from "./Building";

export interface DefenseData extends BuildingData {
  damagePerSecond: number;
  range: number;
  targetsAir: boolean;
  targetsGround: boolean;
}

export class Defense extends Building {
  private damagePerSecond: number;
  private range: number;
  private targetsAir: boolean;
  private targetsGround: boolean;

  constructor(data: DefenseData) {
    super(data);
    this.damagePerSecond = data.damagePerSecond;
    this.range = data.range;
    this.targetsAir = data.targetsAir;
    this.targetsGround = data.targetsGround;
  }

  public attack(u: Unit): void {
    if (this.isDestroyed()) return;
    u.takeDamage(this.damagePerSecond);
  }

  // ---- Helpers (not in the diagram) ----

  public getRange(): number {
    return this.range;
  }

  public canTargetAir(): boolean {
    return this.targetsAir;
  }

  public canTargetGround(): boolean {
    return this.targetsGround;
  }
}
