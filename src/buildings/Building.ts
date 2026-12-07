import { ActiveState } from "./states/ActiveState";
import type { BuildingState } from "./states/BuildingState";

export interface BuildingData {
  name: string;
  level: number;
  maxHealth: number;
  posX: number;
  posY: number;
  upgradeCost: number;
}

/** State pattern. */
export abstract class Building {
  protected name: string;
  protected level: number;
  protected maxHealth: number;
  protected currentHealth: number;
  protected posX: number;
  protected posY: number;
  protected upgradeCost: number;

  /** Association "state" (1 → 1): upgrade behavior depends on the current state. */
  private state: BuildingState;

  constructor(data: BuildingData) {
    this.name = data.name;
    this.level = data.level;
    this.maxHealth = data.maxHealth;
    this.currentHealth = data.maxHealth;
    this.posX = data.posX;
    this.posY = data.posY;
    this.upgradeCost = data.upgradeCost;
    this.state = new ActiveState();
  }

  public takeDamage(damage: number): void {
    this.currentHealth = Math.max(0, this.currentHealth - damage);
  }

  public upgrade(): void {
    this.state.startUpgrade(this);
  }

  public setState(s: BuildingState): void {
    this.state = s;
  }

  // ---- Helpers (not in the diagram) ----

  public executeAction(): void {
    this.state.executeAction(this);
  }

  public finishUpgrade(): void {
    this.level++;
    this.currentHealth = this.maxHealth;
  }

  public isDestroyed(): boolean {
    return this.currentHealth <= 0;
  }

  public getName(): string {
    return this.name;
  }

  public getLevel(): number {
    return this.level;
  }

  public getCurrentHealth(): number {
    return this.currentHealth;
  }

  public getUpgradeCost(): number {
    return this.upgradeCost;
  }

  public getPosition(): { x: number; y: number } {
    return { x: this.posX, y: this.posY };
  }

  public getState(): BuildingState {
    return this.state;
  }
}
