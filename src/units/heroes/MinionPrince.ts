import { Hero, type HeroData } from "../Hero";
import { NearestTarget } from "../strategies/NearestTarget";
import type { TargetStrategy } from "../strategies/TargetStrategy";

export interface MinionPrinceData extends HeroData {
  flightSpeed: number;
  darkOrbDamage: number;
}

export class MinionPrince extends Hero {
  private flightSpeed: number;
  private darkOrbDamage: number;

  constructor(data: MinionPrinceData, targetStrategy: TargetStrategy = new NearestTarget()) {
    super(data, targetStrategy);
    this.flightSpeed = data.flightSpeed;
    this.darkOrbDamage = data.darkOrbDamage;
  }

  public activateAbility(): void {
    console.log(
      `${this.name} flies at ${this.flightSpeed} and launches Dark Orb (${this.darkOrbDamage} damage).`,
    );
  }
}
