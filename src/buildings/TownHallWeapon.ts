import type { Unit } from "../units/Unit";

export interface TownHallWeaponData {
  weaponName: string;
  damagePerSecond: number;
  range: number;
  deathDamage: number;
  poisonEffect: boolean;
}

export class TownHallWeapon {
  private weaponName: string;
  private damagePerSecond: number;
  private range: number;
  private deathDamage: number;
  private poisonEffect: boolean;

  constructor(data: TownHallWeaponData) {
    this.weaponName = data.weaponName;
    this.damagePerSecond = data.damagePerSecond;
    this.range = data.range;
    this.deathDamage = data.deathDamage;
    this.poisonEffect = data.poisonEffect;
  }

  public attack(u: Unit): void {
    u.takeDamage(this.damagePerSecond);
  }

  public explodeOnDestruction(): void {
    const poison = this.poisonEffect ? " and poisons nearby troops" : "";
    console.log(
      `${this.weaponName} explodes dealing ${this.deathDamage} damage within a radius of ${this.range}${poison}.`,
    );
  }
}
