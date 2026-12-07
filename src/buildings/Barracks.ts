import type { Troop } from "../units/Troop";
import { Building, type BuildingData } from "./Building";


export abstract class Barracks extends Building {
  protected queueCapacity: number;

  constructor(data: BuildingData, queueCapacity: number) {
    super(data);
    this.queueCapacity = queueCapacity;
  }

  /** Factory Method: each subclass decides which Troop to instantiate. */
  public abstract createTroop(type: string): Troop;

  public train(type: string): Troop {
    if (this.isDestroyed()) {
      throw new Error(`${this.name} is destroyed and cannot train troops.`);
    }
    return this.createTroop(type);
  }

  // ---- Helper (not in the diagram) ----

  public getQueueCapacity(): number {
    return this.queueCapacity;
  }
}
