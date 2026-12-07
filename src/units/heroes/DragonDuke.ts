import { Hero, type HeroData } from "../Hero";
import { NearestTarget } from "../strategies/NearestTarget";
import type { TargetStrategy } from "../strategies/TargetStrategy";

export interface DragonDukeData extends HeroData {
  armorResistance: number;
}

export class DragonDuke extends Hero {
  private armorResistance: number;

  constructor(data: DragonDukeData, targetStrategy: TargetStrategy = new NearestTarget()) {
    super(data, targetStrategy);
    this.armorResistance = data.armorResistance;
  }

  public activateAbility(): void {
    console.log(
      `${this.name} reinforces armor: ${(this.armorResistance * 100).toFixed(0)}% resistance.`,
    );
  }
}
