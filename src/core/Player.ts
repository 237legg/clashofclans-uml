import { Battle } from "../battle/Battle";
import type { Troop } from "../units/Troop";
import type { Clan } from "./Clan";
import { Village } from "./Village";

export class Player {
  private id: number;
  private name: string;
  private trophies: number;
  private xpLevel: number;
  private gems: number;

  private readonly village: Village;
  private clan: Clan | null = null;

  constructor(id: number, name: string, trophies: number = 0, xpLevel: number = 1, gems: number = 0) {
    this.id = id;
    this.name = name;
    this.trophies = trophies;
    this.xpLevel = xpLevel;
    this.gems = gems;
    this.village = new Village();
  }

  public attack(target: Village): void {
    const army = this.village.getArmy();
    const battle = new Battle(target, army);
    battle.start();
    for (const unit of army.getUnits()) {
      battle.deployUnit(unit, 0, 0);
    }
    battle.finish();
  }

  public donateTroop(t: Troop): void {
    if (!this.clan) {
      throw new Error(`${this.name} must belong to a clan to donate troops.`);
    }
    this.clan.receiveDonation(this, t);
  }

  // ---- Helpers (not in the diagram) ----

  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getTrophies(): number {
    return this.trophies;
  }

  public getXpLevel(): number {
    return this.xpLevel;
  }

  public getGems(): number {
    return this.gems;
  }

  public getVillage(): Village {
    return this.village;
  }

  public getClan(): Clan | null {
    return this.clan;
  }

  public joinClan(clan: Clan): void {
    this.clan = clan;
  }
}
