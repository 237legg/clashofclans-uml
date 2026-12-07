import type { Spell } from "./Spell";
import type { Unit } from "./Unit";

export class Army {
  private maxCapacity: number;
  private usedSpace: number = 0;

  private readonly units: Unit[] = [];
  private readonly spells: Spell[] = [];

  constructor(maxCapacity: number) {
    this.maxCapacity = maxCapacity;
  }

  public addUnit(u: Unit): boolean {
    const space = u.getHousingSpace();
    if (this.units.includes(u) || this.usedSpace + space > this.maxCapacity) {
      return false;
    }
    this.units.push(u);
    this.usedSpace += space;
    return true;
  }

  public addSpell(s: Spell): boolean {
    if (this.spells.includes(s)) return false;
    this.spells.push(s);
    return true;
  }

  // ---- Helpers (not in the diagram) ----

  public getUnits(): Unit[] {
    return [...this.units];
  }

  public getSpells(): Spell[] {
    return [...this.spells];
  }

  public getUsedSpace(): number {
    return this.usedSpace;
  }

  public getMaxCapacity(): number {
    return this.maxCapacity;
  }
}
