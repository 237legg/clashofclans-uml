import { Hero, type HeroData } from "../Hero";
import { DefensesTarget } from "../strategies/DefensesTarget";
import type { TargetStrategy } from "../strategies/TargetStrategy";

export interface RoyalChampionData extends HeroData {
  shieldTargets: number;
}

export class RoyalChampion extends Hero {
  private shieldTargets: number;

  constructor(data: RoyalChampionData, targetStrategy: TargetStrategy = new DefensesTarget()) {
    super(data, targetStrategy);
    this.shieldTargets = data.shieldTargets;
  }

  public activateAbility(): void {
    console.log(`${this.name} throws Seeking Shield, hitting up to ${this.shieldTargets} targets.`);
  }
}
