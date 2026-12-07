import { Building, type BuildingData } from "./Building";
import type { TownHallWeapon } from "./TownHallWeapon";

export interface TownHallData extends BuildingData {
  goldCapacity: number;
  elixirCapacity: number;
}

export class TownHall extends Building {
  private goldCapacity: number;
  private elixirCapacity: number;


  private integratedWeapon: TownHallWeapon | null = null;

  constructor(data: TownHallData) {
    super(data);
    this.goldCapacity = data.goldCapacity;
    this.elixirCapacity = data.elixirCapacity;
  }

  public unlockBuildings(): void {

    console.log(`${this.name} level ${this.level}: new buildings unlocked.`);
  }

  public embedWeapon(w: TownHallWeapon): void {
    if (this.integratedWeapon !== null) {
      throw new Error(`${this.name} already has an integrated weapon.`);
    }
    this.integratedWeapon = w;
  }

  // ---- Helpers (not in the diagram) ----

  public getGoldCapacity(): number {
    return this.goldCapacity;
  }

  public getElixirCapacity(): number {
    return this.elixirCapacity;
  }

  public getIntegratedWeapon(): TownHallWeapon | null {
    return this.integratedWeapon;
  }
}
