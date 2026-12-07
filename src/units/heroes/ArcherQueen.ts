import { Hero, type HeroData } from "../Hero";
import { NearestTarget } from "../strategies/NearestTarget";
import type { TargetStrategy } from "../strategies/TargetStrategy";

export interface ArcherQueenData extends HeroData {
  bowRange: number;
  invisibilityDuration: number;
}

export class ArcherQueen extends Hero {
  private bowRange: number;
  private invisibilityDuration: number;

  constructor(data: ArcherQueenData, targetStrategy: TargetStrategy = new NearestTarget()) {
    super(data, targetStrategy);
    this.bowRange = data.bowRange;
    this.invisibilityDuration = data.invisibilityDuration;
  }

  public activateAbility(): void {
    console.log(
      `${this.name} turns invisible for ${this.invisibilityDuration}s (bow range: ${this.bowRange}).`,
    );
  }
}
