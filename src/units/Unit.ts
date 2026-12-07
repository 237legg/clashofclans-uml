import type { Building } from "../buildings/Building";
import type { TargetStrategy } from "./strategies/TargetStrategy";

export interface UnitData {
  name: string;
  level: number;
  health: number;
  damage: number;
  speed: number;
  housingSpace: number;
}

export abstract class Unit {
  protected name: string;
  protected level: number;
  protected health: number;
  protected damage: number;
  protected speed: number;
  protected housingSpace: number;

  private targetStrategy: TargetStrategy;

  constructor(data: UnitData, targetStrategy: TargetStrategy) {
    this.name = data.name;
    this.level = data.level;
    this.health = data.health;
    this.damage = data.damage;
    this.speed = data.speed;
    this.housingSpace = data.housingSpace;
    this.targetStrategy = targetStrategy;
  }

  public move(): void {
    console.log(`${this.name} advances at speed ${this.speed}.`);
  }

  public attack(buildings: Building[]): void {
    if (!this.isAlive()) return;
    const target = this.targetStrategy.chooseTarget(this, buildings);
    target?.takeDamage(this.damage);
  }

  public takeDamage(damage: number): void {
    this.health = Math.max(0, this.health - damage);
  }

  // ---- Helpers (not in the diagram) ----

  public getName(): string {
    return this.name;
  }

  public getHealth(): number {
    return this.health;
  }

  public getHousingSpace(): number {
    return this.housingSpace;
  }

  public isAlive(): boolean {
    return this.health > 0;
  }
}
