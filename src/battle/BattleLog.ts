import type { BattleObserver } from "./BattleObserver";

export class BattleLog implements BattleObserver {
  private static readonly TROPHIES_PER_STAR = 10;

  private date: string = "";
  private trophiesEarned: number = 0;

  public update(percentage: number, stars: number): void {
    void percentage; /
    this.date = new Date().toISOString();
    this.trophiesEarned = stars * BattleLog.TROPHIES_PER_STAR;
  }

  public saveReplay(): void {
    console.log(`[Log] Replay saved at ${this.date}: ${this.trophiesEarned} trophies earned.`);
  }
}
