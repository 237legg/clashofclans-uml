import { DefensesTarget } from "../units/strategies/DefensesTarget";
import { Troop } from "../units/Troop";
import { Barracks } from "./Barracks";

export class DarkBarracks extends Barracks {
  public createTroop(type: string): Troop {
    return new Troop(
      {
        name: type,
        level: this.level,
        health: 400,
        damage: 120,
        speed: 2,
        housingSpace: 5,
        trainingCost: 100,
        trainingTime: 60,
        elixirType: "darkElixir",
      },
      new DefensesTarget(),
    );
  }
}
