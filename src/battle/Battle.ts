import { TownHall } from "../buildings/TownHall";
import type { Village } from "../core/Village";
import type { Army } from "../units/Army";
import type { Spell } from "../units/Spell";
import type { Unit } from "../units/Unit";
import type { BattleObserver } from "./BattleObserver";

/** Observer pattern */
export class Battle {
  private static readonly DURATION_SECONDS = 180;
  private static readonly LOOT_RATE = 0.2;

  private remainingTime: number = Battle.DURATION_SECONDS;
  private destructionPercentage: number = 0;
  private stars: number = 0;
  private lootedGold: number = 0;
  private lootedElixir: number = 0;

  private readonly defendingVillage: Village;
  private readonly attackingArmy: Army;
  private readonly observers: BattleObserver[] = [];

  constructor(defendingVillage: Village, attackingArmy: Army) {
    this.defendingVillage = defendingVillage;
    this.attackingArmy = attackingArmy;
  }

  public start(): void {
    this.remainingTime = Battle.DURATION_SECONDS;
    this.destructionPercentage = 0;
    this.stars = 0;
    this.lootedGold = 0;
    this.lootedElixir = 0;
    this.notify();
  }

  public deployUnit(u: Unit, x: number, y: number): void {
    if (!this.attackingArmy.getUnits().includes(u)) {
      throw new Error("The unit does not belong to the attacking army.");
    }
    void x;
    void y;
    u.attack(this.defendingVillage.getBuildings());
    this.updateScore();
  }

  public castSpell(s: Spell, x: number, y: number): void {
    if (!this.attackingArmy.getSpells().includes(s)) {
      throw new Error("The spell does not belong to the attacking army.");
    }
    s.apply(x, y);
    this.updateScore();
  }

  public addObserver(o: BattleObserver): void {
    if (!this.observers.includes(o)) {
      this.observers.push(o);
    }
  }

  public notify(): void {
    for (const o of this.observers) {
      o.update(this.destructionPercentage, this.stars);
    }
  }

  public finish(): void {
    this.remainingTime = 0;
    this.lootedGold = this.loot("gold");
    this.lootedElixir = this.loot("elixir");
    this.notify();
  }

  // ---- Helpers (not in the diagram) ----

  public getRemainingTime(): number {
    return this.remainingTime;
  }

  public getStars(): number {
    return this.stars;
  }

  public getDestructionPercentage(): number {
    return this.destructionPercentage;
  }

  public getLootedGold(): number {
    return this.lootedGold;
  }

  public getLootedElixir(): number {
    return this.lootedElixir;
  }

  /**
   * Recalculates destruction and stars, notifying observers if anything changed.
   * Stars: 1 for reaching 50%, 1 for destroying the Town Hall, 1 for reaching 100%.
   */
  private updateScore(): void {
    const buildings = this.defendingVillage.getBuildings();
    const destroyed = buildings.filter((b) => b.isDestroyed());

    const percentage = buildings.length === 0 ? 0 : (destroyed.length / buildings.length) * 100;
    let stars = 0;
    if (percentage >= 50) stars++;
    if (destroyed.some((b) => b instanceof TownHall)) stars++;
    if (percentage === 100) stars++;

    const changed = percentage !== this.destructionPercentage || stars !== this.stars;
    this.destructionPercentage = percentage;
    this.stars = stars;
    if (changed) this.notify();
  }

  private loot(type: string): number {
    const available = this.defendingVillage.getResource(type);
    const amount = Math.floor(available * (this.destructionPercentage / 100) * Battle.LOOT_RATE);
    return this.defendingVillage.spendResource(type, amount) ? amount : 0;
  }
}
