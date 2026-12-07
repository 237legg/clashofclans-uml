import type { Building } from "../buildings/Building";
import { TownHall } from "../buildings/TownHall";
import { Army } from "../units/Army";

export interface InitialResources {
  gold: number;
  elixir: number;
  darkElixir: number;
}

export class Village {
  private townHallLevel: number;
  private gold: number;
  private elixir: number;
  private darkElixir: number;

  private readonly buildings: Building[];

  private readonly army: Army;

  constructor(
    townHallLevel: number = 1,
    resources: InitialResources = { gold: 1000, elixir: 1000, darkElixir: 0 },
    armyCapacity: number = 20,
  ) {
    this.townHallLevel = townHallLevel;
    this.gold = resources.gold;
    this.elixir = resources.elixir;
    this.darkElixir = resources.darkElixir;

    this.buildings = [
      new TownHall({
        name: "Town Hall",
        level: townHallLevel,
        maxHealth: 1000,
        posX: 0,
        posY: 0,
        upgradeCost: 1000,
        goldCapacity: 1000,
        elixirCapacity: 1000,
      }),
    ];
    this.army = new Army(armyCapacity);
  }

  public addBuilding(b: Building): void {
    if (!this.buildings.includes(b)) {
      this.buildings.push(b);
    }
  }


  public spendResource(type: string, amount: number): boolean {
    if (amount < 0) return false;

    switch (type) {
      case "gold":
        if (this.gold < amount) return false;
        this.gold -= amount;
        return true;
      case "elixir":
        if (this.elixir < amount) return false;
        this.elixir -= amount;
        return true;
      case "darkElixir":
        if (this.darkElixir < amount) return false;
        this.darkElixir -= amount;
        return true;
      default:
        return false;
    }
  }

  // ---- Helpers (not in the diagram) ----

  public getTownHallLevel(): number {
    return this.townHallLevel;
  }

  public getResource(type: string): number {
    switch (type) {
      case "gold":
        return this.gold;
      case "elixir":
        return this.elixir;
      case "darkElixir":
        return this.darkElixir;
      default:
        return 0;
    }
  }

  public getBuildings(): Building[] {
    return [...this.buildings];
  }

  public getArmy(): Army {
    return this.army;
  }
}
