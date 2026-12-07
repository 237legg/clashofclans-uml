import { Battle } from "../battle/Battle";
import type { Player } from "./Player";

/**
 * Singleton pattern
 */
export class GameManager {
  private static instance: GameManager | undefined;
  private onlinePlayers: number = 0;

  private readonly players: Player[] = [];
  private readonly battles: Battle[] = [];

  private constructor() { }

  public static getInstance(): GameManager {
    if (!GameManager.instance) {
      GameManager.instance = new GameManager();
    }
    return GameManager.instance;
  }

  public findMatch(p: Player): Battle {
    this.connect(p);

    const opponents = this.players.filter((other) => other !== p);
    if (opponents.length === 0) {
      throw new Error("No opponents available right now.");
    }

    const difference = (other: Player): number => Math.abs(other.getTrophies() - p.getTrophies());
    const opponent = opponents.reduce((best, current) =>
      difference(current) < difference(best) ? current : best,
    );

    const battle = new Battle(opponent.getVillage(), p.getVillage().getArmy());
    this.battles.push(battle);
    return battle;
  }

  // ---- Helpers (not in the diagram) ----

  public connect(p: Player): void {
    if (!this.players.includes(p)) {
      this.players.push(p);
      this.onlinePlayers = this.players.length;
    }
  }

  public getOnlinePlayers(): number {
    return this.onlinePlayers;
  }
}
