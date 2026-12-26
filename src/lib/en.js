// English names. Same export shape as zh.js and ko.js, but the game is already
// English — item and monster names come straight from the CSV rather than a
// hand-maintained table, so they cannot drift from what the client shows.

import { items, monsters, dungeons, debuffs } from './gamedata.js';

export const itemNames = Object.fromEntries(items.map((i) => [i.id, i.name]));
export const itemDescriptions = Object.fromEntries(items.map((i) => [i.id, i.description]));
export const monsterNames = Object.fromEntries(monsters.map((m) => [m.id, m.name]));
export const dungeonNames = Object.fromEntries(dungeons.map((d) => [d.id, d.name]));
export const debuffNames = Object.fromEntries(debuffs.map((d) => [d.id, d.name]));

export const categoryNames = {
  weapon: 'Weapon',
  armor: 'Armor',
  accessory: 'Accessory',
  food: 'Food',
  drink: 'Drink',
  fish: 'Raw fish',
  junk: 'Junk',
  coin_catch: 'Coin catch',
  currency: 'Currency',
  healing_potion: 'Healing potion',
  return_scroll: 'Return scroll',
  enchant_scroll: 'Enchant scroll',
  enchant_armor_scroll: 'Armor enchant scroll',
  party_summon_scroll: 'Summon scroll',
  instrument: 'Instrument',
  furniture: 'Furniture',
  fishing_rod: 'Fishing gear',
  campfire_kit: 'Campfire',
  tip_hat: 'Tip hat',
  cape_dye: 'Cape dye',
  cape_texture: 'Cape print',
  phoenix_talisman: 'Phoenix talisman',
  reagent: 'Reagent',
  timekeeper: 'Timekeeper',
  dungeon_key: 'Dungeon key',
  ammo: 'Ammunition',
  land_deed: 'Land deed',
  notice_paper: 'Notice paper',
  letter: 'Letter paper',
  tool: 'Tool',
  landscaping_palette: 'Landscaping palette',
  horse_reins: 'Horse reins',
  rowboat: 'Rowboat',
  estate_return_scroll: 'Estate return scroll',
  house_scroll: 'House scroll',
  peddler_stall: "Peddler's stall",
  raid_token: 'Raid token',
  war_horn: 'War horn',
};

export const slotNames = {
  head: 'Head',
  main_hand: 'Main hand',
  off_hand: 'Off hand',
  chest: 'Chest',
  hands: 'Hands',
  pants: 'Pants',
  boots: 'Boots',
  belt: 'Belt',
  neck: 'Neck',
  ring: 'Ring',
  ear: 'Ear',
  back: 'Back',
};

export const materialNames = {
  metal: 'Metal',
  wood: 'Wood',
  leather: 'Leather',
  flesh: 'Flesh',
  cloth: 'Cloth',
  stone: 'Stone',
};

export const behaviorNames = {
  brave: 'Attacks on sight',
  timid: 'Fights back only',
  aggressive: 'Hunts within sight range',
  prey: 'Flees on sight',
  passive: 'Never fights',
};

export const mapKindNames = {
  continent: 'Continent',
  capital: 'Capital',
  city: 'City',
  town: 'Town',
  sea: 'Sea',
  island: 'Island',
};

export const attributeNames = {
  STR: 'Strength',
  DEX: 'Dexterity',
  CON: 'Constitution',
  INT: 'Intelligence',
  WIS: 'Wisdom',
  CHA: 'Charisma',
};

export const itemName = (id) => itemNames[id] ?? id;
export const monsterName = (id) => monsterNames[id] ?? id;
export const debuffName = (id) => debuffNames[id] ?? id;
export const className = (id) => id.charAt(0).toUpperCase() + id.slice(1);
