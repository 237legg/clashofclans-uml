import type { Troop } from "../units/Troop";
import type { Player } from "./Player";

export class Clan {
  private static readonly MAX_MEMBERS = 50;

  private tag: string;
  private name: string;
  private clanLevel: number;
  private trophyPoints: number;


  private readonly members: Player[] = [];

  constructor(tag: string, name: string, founder: Player, clanLevel: number = 1, trophyPoints: number = 0) {
    this.tag = tag;
    this.name = name;
    this.clanLevel = clanLevel;
    this.trophyPoints = trophyPoints;
    this.addMember(founder);
  }

  public addMember(p: Player): void {
    if (this.members.includes(p)) return;

    const currentClan = p.getClan();
    if (currentClan !== null && currentClan !== this) {
      throw new Error(`${p.getName()} already belongs to another clan.`);
    }
    if (this.members.length >= Clan.MAX_MEMBERS) {
      throw new Error(`Clan ${this.name} already has ${Clan.MAX_MEMBERS} members.`);
    }

    this.members.push(p);
    p.joinClan(this);
  }

  public startWar(): void {
    console.log(
      `Clan ${this.name} [${this.tag}] (level ${this.clanLevel}) started a war with ${this.members.length} member(s).`,
    );
  }

  // ---- Helpers (not in the diagram) ----

  public getName(): string {
    return this.name;
  }

  public getTrophyPoints(): number {
    return this.trophyPoints;
  }

  public getMembers(): Player[] {
    return [...this.members];
  }

  public receiveDonation(donor: Player, t: Troop): void {
    console.log(`${donor.getName()} donated ${t.getName()} to clan ${this.name}.`);
  }
}
