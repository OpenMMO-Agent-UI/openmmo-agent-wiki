// Reads the vendored game data and turns it into what a player actually wants
// to know. Two things happen here that a raw CSV dump cannot do:
//
//   1. Blank monster columns are overrides, not zeroes — the server fills them
//      from the level. Showing them empty would be wrong, so we derive them
//      with the same formulas (server/src/game/combat.rs).
//   2. Prices are stored as a single copper integer; 1g = 100s = 10,000c is a
//      display-layer convention (doc/ECONOMY.md).

// Imported with ?raw so the CSVs are inlined at build time. Reading them from
// disk breaks once Vite moves this module into dist/chunks/.
import itemsCsv from '../data/game/items.csv?raw';
import monstersCsv from '../data/game/monsters.csv?raw';
import dungeonsCsv from '../data/game/dungeons.csv?raw';
import dungeonSpawnsCsv from '../data/game/dungeon_spawns.csv?raw';
import merchantsCsv from '../data/game/merchants.csv?raw';
import npcsCsv from '../data/game/npcs.csv?raw';
import worldDropCsv from '../data/game/world_drop.csv?raw';
import mapLabelsCsv from '../data/game/map_labels.csv?raw';
import debuffsCsv from '../data/game/debuffs.csv?raw';

const sources = {
  items: itemsCsv,
  monsters: monstersCsv,
  dungeons: dungeonsCsv,
  dungeon_spawns: dungeonSpawnsCsv,
  merchants: merchantsCsv,
  npcs: npcsCsv,
  world_drop: worldDropCsv,
  map_labels: mapLabelsCsv,
  debuffs: debuffsCsv,
};

function parseCsv(name) {
  const text = sources[name].trim();
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  row.push(field);
  rows.push(row);

  const [header, ...body] = rows;
  return body.map((cells) =>
    Object.fromEntries(header.map((key, i) => [key, (cells[i] ?? '').trim()]))
  );
}

const num = (v) => (v === '' || v === undefined ? null : Number(v));
const bool = (v) => v === 'true';

// --- currency ---------------------------------------------------------------

/** Copper integer -> "1g 20s 5c". Blank prices mean merchants refuse the item. */
export function formatCoins(copper) {
  if (copper === null || copper === undefined) return '—';
  if (copper === 0) return '0c';
  const g = Math.floor(copper / 10000);
  const s = Math.floor((copper % 10000) / 100);
  const c = copper % 100;
  return [g && `${g}g`, s && `${s}s`, c && `${c}c`].filter(Boolean).join(' ');
}

/** Rica pays this fraction of base price; see merchants.csv sellRatePercent. */
export function sellPrice(copper, ratePercent) {
  if (copper === null) return null;
  return Math.floor((copper * ratePercent) / 100);
}

// --- monsters ---------------------------------------------------------------

/** server/src/game/combat.rs: ceil(level * 9 / 2) */
export const healthForLevel = (level) => Math.ceil(Math.max(level, 1) * 9 / 2);

/** server/src/game/combat.rs: monster_attack_bonus — monsters scale on level,
 *  not the player's floor(level / 2), since player guard climbs with gear. */
export const attackBonusForLevel = (level) => level;

/** server/src/game/combat.rs: monster_damage_roll_for_level */
export function damageRollForLevel(level) {
  if (level <= 2) return '1d4';
  if (level <= 4) return '1d6';
  if (level <= 6) return '1d8';
  if (level <= 8) return '2d6';
  if (level <= 12) return '2d8';
  return '3d6';
}

/** Average of a `{n}d{sides}` roll, for comparing weapons and monsters. */
export function averageRoll(dice) {
  const m = /^(\d+)d(\d+)$/.exec(dice ?? '');
  if (!m) return null;
  return (Number(m[1]) * (Number(m[2]) + 1)) / 2;
}

// --- loading ----------------------------------------------------------------

// shared/src/land.rs: LAND_CLAIM_MIN_LEVEL — server/src/item_defs.rs resolves
// the same placeholder into the land_deed description at load time.
const LAND_CLAIM_MIN_LEVEL = 10;

export const items = parseCsv('items').map((r) => {
  const effects = r.effects ? r.effects.split(';') : [];
  const chaBonus = effects
    .filter((e) => e.startsWith('cha'))
    .reduce((sum, e) => sum + Number(e.slice(3)), 0);
  return {
    id: r.id,
    name: r.name,
    description: r.description.replace('{{landClaimMinLevel}}', LAND_CLAIM_MIN_LEVEL),
    weight: num(r.weight),
    equipSlot: r.equipSlot || null,
    stackable: bool(r.stackable),
    category: r.category,
    weaponType: r.weaponType || null,
    armorType: r.armorType || null,
    dice: r.dice || null,
    material: r.material || null,
    basePrice: num(r.basePrice),
    guard: num(r.guard),
    capeColor: r.capeColor || null,
    effects,
    chaBonus: chaBonus || null,
    hasSustenance: effects.includes('sustenance'),
    rarityTier: num(r.rarityTier),
    catchWeight: num(r.catchWeight),
    sizeDice: r.sizeDice || null,
    trophyCm: num(r.trophyCm),
    chestTier: num(r.chestTier),
    chestChance: num(r.chestChance),
    consumable: bool(r.consumable),
    nutrition: num(r.nutrition),
    grillsInto: r.grillsInto || null,
    useDebuff: r.useDebuff || null,
    untradeable: bool(r.untradeable),
    reviveHpPercent: num(r.reviveHpPercent),
    alcohol: num(r.alcohol),
    range: num(r.range),
    rangedAbility: r.rangedAbility || null,
    hands: num(r.hands),
    ammoKind: r.ammoKind || null,
    useAction: r.useAction || null,
    attackIntervalMs: num(r.attackIntervalMs),
  };
});

export const itemsById = new Map(items.map((i) => [i.id, i]));

export const monsters = parseCsv('monsters').map((r) => {
  const level = num(r.level) ?? 1;
  const drops = (r.drops || '')
    .split('|')
    .filter(Boolean)
    .map((entry) => {
      const [itemId, chance] = entry.split(':');
      return { itemId, chance: Number(chance) };
    });
  return {
    id: r.id,
    name: r.name,
    level,
    guard: num(r.guard),
    health: num(r.health),
    healthEffective: num(r.health) ?? healthForLevel(level),
    healthDerived: num(r.health) === null,
    attackBonus: num(r.attackBonus),
    attackBonusEffective: num(r.attackBonus) ?? attackBonusForLevel(level),
    attackBonusDerived: num(r.attackBonus) === null,
    damageRoll: r.damageRoll || null,
    damageRollEffective: r.damageRoll || damageRollForLevel(level),
    damageRollDerived: !r.damageRoll,
    behavior: r.behavior || 'brave',
    walkSpeed: num(r.walkSpeed),
    runSpeed: num(r.runSpeed),
    attackRange: num(r.attackRange),
    chaseRange: num(r.chaseRange),
    attackCooldown: num(r.attackCooldown),
    weapon: r.weapon || null,
    weaponDropChance: num(r.weaponDropChance),
    scale: num(r.scale),
    boss: bool(r.boss),
    sharedAnims: bool(r.sharedAnims),
    hitDebuff: r.hitDebuff || null,
    hoverRadius: num(r.hoverRadius),
    corpseAutoGround: bool(r.corpseAutoGround),
    deathSound: r.deathSound || null,
    weaponOffsetX: num(r.weaponOffsetX),
    weaponOffsetZ: num(r.weaponOffsetZ),
    weaponRotation: r.weaponRotation || null,
    drops,
    footprint: r.footprint || null,
    rangedAttackRange: num(r.rangedAttackRange),
    animAttackLeft: r.animAttackLeft || null,
    attackSound: r.attackSound || null,
    rangedAttackSound: r.rangedAttackSound || null,
    wakeSound: r.wakeSound || null,
    sleepSound: r.sleepSound || null,
    crumbleSound: r.crumbleSound || null,
    staggerImmune: bool(r.staggerImmune),
    undead: bool(r.undead),
    reactionMs: num(r.reactionMs),
    crystalGlow: bool(r.crystalGlow),
    bodyRadius: num(r.bodyRadius),
    /** Debuff a stare/gaze attack applies, e.g. the floating eye's hold or Medusa's petrify (data-src/monsters.csv stareDebuff). */
    stareDebuff: r.stareDebuff || null,
    /** Dormant until a living player comes within this many metres or strikes it (data-src/monsters.csv ambushRange). */
    ambushRange: num(r.ambushRange),
    /** Trails its body along its neck's path instead of swinging as a rigid whole; 'locomotion' keeps the head/torso aiming at the target while only the tail trails (data-src/monsters.csv bodyTrail). */
    bodyTrail: r.bodyTrail === 'locomotion' ? 'locomotion' : bool(r.bodyTrail),
    /** Weapon tags that deal bonus damage to this monster, e.g. 'blunt' or 'blunt|pickaxe' (data-src/monsters.csv weakness). */
    weakness: (r.weakness || '').split('|').filter(Boolean),
  };
});

export const dungeons = parseCsv('dungeons').map((r) => ({
  id: r.id,
  name: r.name,
  x: num(r.x),
  z: num(r.z),
  floors: num(r.floors),
  boss: r.boss || null,
  chestTier: num(r.chestTier),
  chestDrops: r.chestDrops ? r.chestDrops.split(';') : [],
  keyPrefix: r.keyPrefix || null,
  spawnGroup: r.spawnGroup || null,
  layoutStyle: r.layoutStyle || null,
  /** Redraws its maze layout at every sunset reset instead of keeping the fixed one (data-src/dungeons.csv nightlyLayout, protocol v150). */
  nightlyLayout: bool(r.nightlyLayout),
  /** Item:chance rolls only this dungeon's chest makes (data-src/dungeons.csv chestRolls). */
  chestRolls: r.chestRolls
    ? r.chestRolls.split(';').map((entry) => {
        const [itemId, chance] = entry.split(':');
        return { itemId, chance: Number(chance) };
      })
    : [],
  /** Floors its monsters' level/to-hit curve starts past, e.g. the Garden opening five floors deep under tier-5 (data-src/dungeons.csv depthOffset). */
  depthOffset: num(r.depthOffset) ?? 0,
  /** Monster level no longer rises past this floor (data-src/dungeons.csv levelCap). */
  levelCap: num(r.levelCap),
  /** To-hit bonus floor: starts at `base`, +1 every `floorsPerPoint` floors (data-src/dungeons.csv placeBonus, "base:floorsPerPoint"). */
  placeBonus: (() => {
    if (!r.placeBonus) return null;
    const [base, floorsPerPoint] = r.placeBonus.split(':');
    return { base: Number(base), floorsPerPoint: Number(floorsPerPoint) };
  })(),
  /** Keeps those its monsters turn to stone as standing statues on their floor (data-src/dungeons.csv statues). */
  statues: bool(r.statues),
  /** Floor to-hit never drops below this even before `placeBonus` phases in (data-src/dungeons.csv minPlaceBonus). */
  minPlaceBonus: num(r.minPlaceBonus) ?? 0,
}));

/** Monsters a dungeon's `spawnGroup` can roll per depth (data-src/dungeon_spawns.csv). */
export const dungeonSpawns = parseCsv('dungeon_spawns').map((r) => ({
  id: r.id,
  group: r.group || null,
  monsterId: r.monster,
  minDepth: num(r.minDepth),
  maxDepth: num(r.maxDepth),
  weight: num(r.weight) ?? 1,
  aggressive: bool(r.aggressive),
}));

/** Every 5th floor gets a locked stair room, keyed `{keyPrefix}_{floor}` (doc/DUNGEON_REWARD.md). */
export const lockedFloors = (dungeon) =>
  Array.from({ length: Math.floor(dungeon.floors / 5) }, (_, i) => (i + 1) * 5);

export const merchants = parseCsv('merchants').map((r) => {
  const catalogPrices = {};
  (r.catalogPrices || '').split(';').filter(Boolean).forEach((entry) => {
    const [itemId, price] = entry.split(':');
    catalogPrices[itemId] = Number(price);
  });
  return {
    id: r.id,
    npcName: r.npcName,
    sellRatePercent: num(r.sellRatePercent),
    catalog: r.catalog ? r.catalog.split(';') : [],
    currencyItem: r.currencyItem || null,
    catalogPrices,
    discountBudget: num(r.discountBudget),
    playerDiscountCap: num(r.playerDiscountCap),
  };
});

export const npcs = parseCsv('npcs').map((r) => ({
  id: r.id,
  npcName: r.npcName,
  class: r.class,
  wishlist: r.wishlist ? r.wishlist.split(';') : [],
  wishlistRatePercent: num(r.wishlistRatePercent),
  salaryPerDay: num(r.salaryPerDay),
  walletCap: num(r.walletCap),
  keepsakes: r.keepsakes ? r.keepsakes.split(';') : [],
  loadout: r.loadout ? r.loadout.split(';') : [],
  chatAliases: r.chatAliases ? r.chatAliases.split(';') : [],
  spawnAtSchedule: bool(r.spawnAtSchedule),
  minLevel: num(r.minLevel),
  minMaxHp: num(r.minMaxHp),
  minGuard: num(r.minGuard),
  unarmedDamageRoll: r.unarmedDamageRoll || null,
  respawnAtSpawn: bool(r.respawnAtSpawn),
  selfDefense: bool(r.selfDefense),
  walkSpeed: num(r.walkSpeed),
  dialogueOnly: bool(r.dialogueOnly),
  capeCrest: r.capeCrest || null,
  rank: r.rank || null,
  protects: bool(r.protects),
  hair: r.hair || null,
  hairColor: r.hairColor || null,
  gender: r.gender || null,
  face: r.face || null,
  seasonalEvent: r.seasonalEvent || null,
  seasonalLoadout: r.seasonalLoadout ? r.seasonalLoadout.split(';') : [],
  /** Role at the hiring office: 'manager' runs it, 'maid' and 'mercenary' are hireable (data-src/npcs.csv maidOffice). */
  maidOffice: r.maidOffice || null,
  /** Official mercenary's fixed 8-hour wage in copper (data-src/npcs.csv mercenaryRate). */
  mercenaryRate: num(r.mercenaryRate),
}));

export const worldDrops = parseCsv('world_drop').map((r) => ({
  id: r.id,
  chance: num(r.chance),
  lowLevelChance: num(r.lowLevelChance),
  lowLevelMaxLevel: num(r.lowLevelMaxLevel),
  minLevel: num(r.minLevel),
  maxLevel: num(r.maxLevel),
}));

export const mapLabels = parseCsv('map_labels').map((r) => ({
  id: r.id,
  name: r.name,
  kind: r.kind,
  x: num(r.x),
  z: num(r.z),
}));

export const debuffs = parseCsv('debuffs').map((r) => ({
  id: r.id,
  name: r.name,
  chance: num(r.chance),
  durationSecs: num(r.durationSecs),
  dps: num(r.dps),
  moveMult: num(r.moveMult) ?? 1,
  attackMult: num(r.attackMult) ?? 1,
  carryMult: num(r.carryMult) ?? 1,
  armorWeightMult: num(r.armorWeightMult) ?? 1,
  drainMult: num(r.drainMult) ?? 1,
  blocksRegen: bool(r.blocksRegen),
  group: r.group || null,
  staggerM: num(r.staggerM),
  hitMod: num(r.hitMod),
  petrifies: bool(r.petrifies),
  /** Damage rolled when the debuff ends, e.g. a hold or gaze breaking (data-src/debuffs.csv endDamage). */
  endDamage: r.endDamage || null,
  /** Monster kill XP multiplier while active, e.g. the inn's Sage's Banquet (data-src/debuffs.csv xpMult). */
  xpMult: num(r.xpMult),
  /** Whether this is a timed status that persists through death/relog, like the inn meal buffs (data-src/debuffs.csv lasting). */
  lasting: bool(r.lasting),
  /** Whether this is a beneficial effect rather than a debuff, like the inn meal buffs (data-src/debuffs.csv buff). */
  buff: bool(r.buff),
  /** Flat bonus added to weapon damage rolls while active (data-src/debuffs.csv weaponDamage). */
  weaponDamage: num(r.weaponDamage),
  /** Flat bonus added to Guard while active (data-src/debuffs.csv guardBonus). */
  guardBonus: num(r.guardBonus),
  /** Max mana multiplier while active (data-src/debuffs.csv maxManaMult). */
  maxManaMult: num(r.maxManaMult),
  /** Mana regeneration rate multiplier while active (data-src/debuffs.csv manaRegenMult). */
  manaRegenMult: num(r.manaRegenMult),
}));
