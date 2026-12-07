import type { BattleObserver } from "./BattleObserver";

export class BattleHUD implements BattleObserver {
  public update(percentage: number, stars: number): void {
    const starDisplay = "★".repeat(stars) + "☆".repeat(3 - stars);
    console.log(`[HUD] Destruction: ${percentage.toFixed(0)}% | Stars: ${starDisplay}`);
  }
}
