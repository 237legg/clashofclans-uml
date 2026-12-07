export interface SpellData {
  name: string;
  level: number;
  radius: number;
  duration: number;
  cost: number;
}

export class Spell {
  private name: string;
  private level: number;
  private radius: number;
  private duration: number;
  private cost: number;

  constructor(data: SpellData) {
    this.name = data.name;
    this.level = data.level;
    this.radius = data.radius;
    this.duration = data.duration;
    this.cost = data.cost;
  }

  public apply(posX: number, posY: number): void {
    console.log(
      `Spell ${this.name} (level ${this.level}) cast at (${posX}, ${posY}), radius ${this.radius}, duration ${this.duration}s.`,
    );
  }

  // ---- Helper (not in the diagram) ----

  public getCost(): number {
    return this.cost;
  }
}
