import { NearestTarget } from "../units/strategies/NearestTarget";
import { Troop } from "../units/Troop";
import { Barracks } from "./Barracks";

export class ElixirBarracks extends Barracks {
  public createTroop(type: string): Troop {
    return new Troop(
      {
        name: type,
        level: this.level,
        health: 100,
        damage: 40,
        speed: 1.5,
        housingSpace: 1,
        trainingCost: 50,
        trainingTime: 20,
        elixirType: "elixir",
      },
      new NearestTarget(),
    );
  }
}
