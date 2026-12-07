import { Hero, type HeroData } from "../Hero";
import { NearestTarget } from "../strategies/NearestTarget";
import type { TargetStrategy } from "../strategies/TargetStrategy";

export interface BarbarianKingData extends HeroData {
  rageBonus: number;
}

export class BarbarianKing extends Hero {
  private rageBonus: number;

  constructor(data: BarbarianKingData, targetStrategy: TargetStrategy = new NearestTarget()) {
    super(data, targetStrategy);
    this.rageBonus = data.rageBonus;
  }

  public activateAbility(): void {
    console.log(`${this.name} activates Rage: +${(this.rageBonus * 100).toFixed(0)}% damage.`);
  }
}
