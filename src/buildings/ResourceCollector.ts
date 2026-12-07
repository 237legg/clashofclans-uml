import { Building, type BuildingData } from "./Building";

export interface ResourceCollectorData extends BuildingData {
  resourceType: string;
  ratePerHour: number;
}

export class ResourceCollector extends Building {
  private resourceType: string;
  private ratePerHour: number;
  private stored: number = 0;

  constructor(data: ResourceCollectorData) {
    super(data);
    this.resourceType = data.resourceType;
    this.ratePerHour = data.ratePerHour;
  }

  public produce(): void {
    this.stored += this.ratePerHour;
  }

  public collect(): number {
    const collected = this.stored;
    this.stored = 0;
    return collected;
  }

  // ---- Helper (not in the diagram) ----

  public getResourceType(): string {
    return this.resourceType;
  }
}
