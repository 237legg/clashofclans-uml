
import {
  BarbarianKing,
  BattleHUD,
  BattleLog,
  Clan,
  DarkBarracks,
  Defense,
  ElixirBarracks,
  GameManager,
  Player,
  ResourceCollector,
  Spell,
  TownHall,
  TownHallWeapon,
} from "./index";

function title(text: string): void {
  console.log(`\n=== ${text} ===`);
}

title("Singleton");
const game = GameManager.getInstance();
console.log("Same instance:", game === GameManager.getInstance());

const ana = new Player(1, "Ana", 1200);
const bruno = new Player(2, "Bruno", 1150);

title("Clan (aggregation 0..1 ◇ 1..50)");
const clan = new Clan("#UNQ001", "Warriors", ana);
clan.addMember(bruno);
clan.startWar();

title("Bruno's Village (composition)");
const brunoVillage = bruno.getVillage();
const cannon = new Defense({
  name: "Cannon",
  level: 1,
  maxHealth: 400,
  posX: 5,
  posY: 5,
  upgradeCost: 250,
  damagePerSecond: 30,
  range: 9,
  targetsAir: false,
  targetsGround: true,
});
const goldMine = new ResourceCollector({
  name: "Gold Mine",
  level: 1,
  maxHealth: 300,
  posX: 8,
  posY: 2,
  upgradeCost: 150,
  resourceType: "gold",
  ratePerHour: 200,
});
brunoVillage.addBuilding(cannon);
brunoVillage.addBuilding(goldMine);

goldMine.produce();
goldMine.produce();
console.log(`Collected from mine: ${goldMine.collect()} ${goldMine.getResourceType()}`);

const townHall = brunoVillage.getBuildings().find((b): b is TownHall => b instanceof TownHall);
if (!townHall) throw new Error("Every village should have a Town Hall.");
townHall.unlockBuildings();
const weapon = new TownHallWeapon({
  weaponName: "Giga Inferno",
  damagePerSecond: 80,
  range: 7,
  deathDamage: 500,
  poisonEffect: true,
});
townHall.embedWeapon(weapon);
weapon.explodeOnDestruction();

title("State: Cannon upgrade");
cannon.upgrade();
console.log(`State after upgrade(): ${cannon.getState().constructor.name}`);
try {
  cannon.upgrade();
} catch (error) {
  console.log(`Second call rejected: ${(error as Error).message}`);
}
for (let tick = 0; tick < 3; tick++) cannon.executeAction();
console.log(`Cannon level: ${cannon.getLevel()} | state: ${cannon.getState().constructor.name}`);

title("Factory Method + Strategy: Ana's army");
const anaArmy = ana.getVillage().getArmy();
const barracks = new ElixirBarracks(
  { name: "Barracks", level: 1, maxHealth: 250, posX: 3, posY: 3, upgradeCost: 200 },
  5,
);
const darkBarracks = new DarkBarracks(
  { name: "Dark Barracks", level: 1, maxHealth: 250, posX: 4, posY: 3, upgradeCost: 500 },
  2,
);
for (let i = 0; i < 5; i++) anaArmy.addUnit(barracks.train("Barbarian"));
for (let i = 0; i < 3; i++) anaArmy.addUnit(darkBarracks.train("Hog Rider"));

const king = new BarbarianKing({
  name: "Barbarian King",
  level: 5,
  health: 1500,
  damage: 150,
  speed: 1,
  housingSpace: 0,
  regenerationTime: 600,
  activeEquipment: "Giant Gauntlet",
  rageBonus: 0.3,
});
anaArmy.addUnit(king);
const lightning = new Spell({ name: "Lightning", level: 1, radius: 2, duration: 1, cost: 150 });
anaArmy.addSpell(lightning);

console.log(
  `Army: ${anaArmy.getUnits().length} units, ` +
  `${anaArmy.getUsedSpace()}/${anaArmy.getMaxCapacity()} housing space`,
);
console.log("Fits one more dark troop?", anaArmy.addUnit(darkBarracks.train("Hog Rider")));
king.activateAbility();
ana.donateTroop(barracks.train("Barbarian"));

title("Observer: battle Ana vs Bruno");
game.connect(bruno);
const battle = game.findMatch(ana);
battle.addObserver(new BattleHUD());
const log = new BattleLog();
battle.addObserver(log);

battle.start();
battle.castSpell(lightning, 5, 5);
for (let round = 1; round <= 3; round++) {
  for (const unit of anaArmy.getUnits()) battle.deployUnit(unit, 0, 0);
}
battle.finish();

console.log(`Loot: ${battle.getLootedGold()} gold and ${battle.getLootedElixir()} elixir`);
log.saveReplay();
