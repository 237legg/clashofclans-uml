import { Hero, type HeroData } from "../Hero";
import { NearestTarget } from "../strategies/NearestTarget";
import type { TargetStrategy } from "../strategies/TargetStrategy";

export interface GrandWardenData extends HeroData {
  lifeAuraRadius: number;
  airMode: boolean;
}

export class GrandWarden extends Hero {
  private lifeAuraRadius: number;
  private airMode: boolean;

  constructor(data: GrandWardenData, targetStrategy: TargetStrategy = new NearestTarget()) {
    super(data, targetStrategy);
    this.lifeAuraRadius = data.lifeAuraRadius;
    this.airMode = data.airMode;
  }

  public activateAbility(): void {
    const mode = this.airMode ? "air" : "ground";
    console.log(`${this.name} (${mode} mode) activates Life Aura with radius ${this.lifeAuraRadius}.`);
  }
}
