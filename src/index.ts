// Core
export { GameManager } from "./core/GameManager";
export { Player } from "./core/Player";
export { Clan } from "./core/Clan";
export { Village, type InitialResources } from "./core/Village";

// Battle (Observer)
export { Battle } from "./battle/Battle";
export type { BattleObserver } from "./battle/BattleObserver";
export { BattleHUD } from "./battle/BattleHUD";
export { BattleLog } from "./battle/BattleLog";

// Buildings (State + Factory Method)
export { Building, type BuildingData } from "./buildings/Building";
export type { BuildingState } from "./buildings/states/BuildingState";
export { ActiveState } from "./buildings/states/ActiveState";
export { UpgradingState } from "./buildings/states/UpgradingState";
export { TownHall, type TownHallData } from "./buildings/TownHall";
export { TownHallWeapon, type TownHallWeaponData } from "./buildings/TownHallWeapon";
export { ResourceCollector, type ResourceCollectorData } from "./buildings/ResourceCollector";
export { Defense, type DefenseData } from "./buildings/Defense";
export { Barracks } from "./buildings/Barracks";
export { ElixirBarracks } from "./buildings/ElixirBarracks";
export { DarkBarracks } from "./buildings/DarkBarracks";

// Units (Strategy)
export { Unit, type UnitData } from "./units/Unit";
export { Troop, type TroopData } from "./units/Troop";
export { Hero, type HeroData } from "./units/Hero";
export { Army } from "./units/Army";
export { Spell, type SpellData } from "./units/Spell";
export type { TargetStrategy } from "./units/strategies/TargetStrategy";
export { NearestTarget } from "./units/strategies/NearestTarget";
export { DefensesTarget } from "./units/strategies/DefensesTarget";

// Heroes
export { BarbarianKing, type BarbarianKingData } from "./units/heroes/BarbarianKing";
export { ArcherQueen, type ArcherQueenData } from "./units/heroes/ArcherQueen";
export { GrandWarden, type GrandWardenData } from "./units/heroes/GrandWarden";
export { RoyalChampion, type RoyalChampionData } from "./units/heroes/RoyalChampion";
export { MinionPrince, type MinionPrinceData } from "./units/heroes/MinionPrince";
export { DragonDuke, type DragonDukeData } from "./units/heroes/DragonDuke";
