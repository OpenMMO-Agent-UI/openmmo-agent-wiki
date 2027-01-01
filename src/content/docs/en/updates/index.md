---
title: Update log
description: OpenMMO's game updates, organised by protocol version.
---

Updates are organised around the **protocol version**, because the server
matches it exactly — when the protocol changes, older clients can't connect at
all. That axis answers two questions at once: what changed in the game, and
whether you need a new client.

## Categories

| Tag | Meaning |
|---|---|
| New system | A new gameplay mechanic |
| Balance | Changes to numbers, the economy, or drop rates |
| New items & assets | New weapons, armor, models, music |
| Fix | Bug fixes |
| Performance | Runtime efficiency and load times |
| Client | Desktop client only; nothing to do with the game server |

## Protocol v216 — client v0.114.0 (current)

**The live server currently requires v216.**

**Balance**

- **The pawnshop's listing fee now counts toward the total tax instead of
  being charged on top of it** (2026-12-31) — listing still prepays 0.5% of
  the price, but a sale now only deducts the remaining "total tax 5% − fee
  already paid," so the combined cost stays at 5% of the price; previously
  the fee was an extra charge on top of the 5% tax. Listing, buying,
  withdrawing, and collecting proceeds now all happen in one database
  transaction, so two buyers racing for the same lot only let one through,
  and the 15-listing cap is checked in that same transaction. See
  [Pawnshop](../guides/pawnshop/).
- **The pawnbroker Edda now keeps a fixed schedule, like the inn's maids**
  (2026-12-31) — she's at the counter 06:30–18:00 and 18:30–22:00, sleeps in
  her room 22:00–06:00 (no trading then), and eats for 30 minutes at 06:00
  and 18:00.

**Performance**

- **The world map now prioritizes loading the tiles currently on screen**
  (2026-12-29) — it used to load every region's map tiles in a fixed order,
  so the center of the view often stayed blank long after the edges had
  finished; it now orders loading by what's actually visible. The underlying
  map data is unchanged.

**Fix**

- **Hired mercenary escorts now prioritize sticking with their employer
  instead of chasing down monsters** (2026-12-29) — a hired mercenary used
  to keep chasing its current target even after the employer disengaged and
  walked off, leaving the employer unescorted; it now prioritizes following
  the employer's movement unless the employer is still in combat.
- **Dropping items that fail to save no longer holds the inventory write
  lock while notifying the player** (2026-12-31) — when a failed save needs
  to hand the items back, the server used to hold the bag's write lock the
  whole time it sent the system message; it now returns the items, releases
  the lock, and only then sends the notification, so the lock isn't held
  while other inventory operations wait on it.

**Client**

- **agent-client updated to v1.2.0 (openmmo-mcp v1.2.0)** (2026-12-31) — adds
  pawnshop commands: `pawnshop` (browse/query), `list_pawn_item` (list an
  item), `buy_pawn_item` (buy), `withdraw_pawn_item` (take back an unsold
  lot), and `collect_pawn_proceeds` (collect proceeds).

## Protocol v215 — client v0.114.0

**New system**

- **Added the pawnshop: Edda in Aldermark lets players consign goods that
  keep selling while they're offline** (2026-12-30) — a standing-NPC system
  like [the inn](../guides/inn/) and the [hiring office](../guides/hiring-office/),
  located south of Aldermark's animal shelter. Each account can have up to
  15 listings at once, each good for 7 real days, with a 5% total tax on the
  sale price. See [Pawnshop](../guides/pawnshop/).

## Protocol v214 — client v0.111.0

**Balance**

- **Hearty Soup and estate soup recovery time now scale with the level you
  died at; official maid wages dropped from 2 gold to 0.1 gold a shift**
  (2026-12-29) — previously every level needed the same 60 minutes (50 in
  bed) to recover the full share; now level 10 and below only takes 5m24s
  out of bed / 4m30s in bed, level 42 and above keeps the original 60/50
  minutes, and levels in between scale along a smooth curve. Estate soup
  keeps its 65% cap but now runs at 1.5x the inn's speed (previously the
  same speed). An official maid's shift (90 real-time minutes) now pays 0.1
  gold (10 silver) instead of 2 gold, paid just for showing up whether or
  not there are guests; player/agent applicants still earn 2 gold. See
  [Inn](../guides/inn/) and [Hiring office](../guides/hiring-office/).
- **Dungeon chest gold now tapers by the account's nightly opening order**
  (2026-12-28) — all characters on one account now share a running count
  of final reward chests opened between one in-game sunset and the next:
  the first chest pays 100% of the base gold, the second 50%, and the
  third onward 25%. Base gold is still floor depth × 500–1,500 copper;
  opening order doesn't affect item drops or odds.
- **The playable class roster was cut from 14 to 8** (2026-12-26) — Samurai,
  Monk, Archaeologist, Healer, Wizard and Tourist were removed from character
  creation; new characters can now only pick Knight, Barbarian, Caveman,
  Valkyrie, Ranger, Priest, Rogue or Bard. The stat modifiers themselves
  didn't change, existing characters are unaffected, and no NPC currently
  wears any of the six removed classes either. See
  [Character and attributes](../guides/character/).

**Fix**

- **Wet footprints now show up correctly in dungeons and across floor
  changes (stairs, house upper storeys)** (2026-12-22 to 2026-12-26) — every
  dungeon floor sits below sea level, so the old underwater check wrongly
  treated the whole floor as submerged and hid every print; the check now
  only runs above ground, and each print records the floor range it belongs
  to so it's compared against the floor you're currently viewing instead of
  bleeding through stairs or between storeys.
- **Bundle expiry times now live on the server only and are never sent to
  the client** (2026-12-25) — a follow-up to the ground bundle system added
  in v213: neither ground items nor bundles show a countdown, so the client
  never displays a time that could drift from what the server actually
  enforces.
- **Monsters on or boarding a mine lift no longer walk a stale path after it
  departs** (2026-12-26) — monsters riding the departing car are still moved
  to the nearest exit; monsters mid-boarding, or with a remaining path that
  crosses the lift, now recompute their path next AI tick from the last
  position the server confirmed.
- **Monsters no longer repeat the same unreachable attack-position search
  when a fence or wall blocks the line to their target** (2026-12-26) — each
  target now gets a single search capped at 2,000 expanded nodes, and a new
  attack position is only picked again once the line of attack opens up;
  the failed-path cache now holds for 60 seconds instead of 10, and a
  passability change only clears the cache entries it actually affects.

## Protocol v213 — client v0.111.0

**New system**

- **Added "ground bundles": once 5 public piles land in one spot they merge
  into a bundle anyone can open and take from** (2026-12-25) — items a
  player or agent-client character drops directly count immediately;
  monster and dungeon chest loot, and coin piles from combat, only merge in
  once the 30-second exclusive pickup window ends. A bundle has no owner —
  anyone can keep adding to it or take from it, and it disappears 30 minutes
  after the last addition if nobody touches it. Opening one shows its
  contents in a 5-column grid like your bag; double-click a pile to take it,
  or switch to Select mode to check off several and specify quantities.
  `drop` can place at most 100 piles at once, and pet shelter treats and
  snacks still have to be dropped standalone. See
  [Ground bundles](../guides/ground-bundles/).

## Protocol v212 — client v0.110.0

**New system**

- **Field wildlife: rabbits, foxes, wolves, bears, and crocodiles**
  (2026-12-23 to 2026-12-24) — the server spawns them dynamically by terrain
  and they belong to no dungeon: open plains favor rabbits and foxes, forests
  and higher-elevation hills favor bears and wolves, and warm lowland
  riverbanks and coastlines favor crocodiles. They only exist while a player
  is nearby, and despawn once everyone leaves. Rabbits only flee; foxes fight
  back only if you strike first; bears charge the moment you're in sight, and
  wolves and crocodiles go further and hunt down targets even at a distance.
  See [Field wildlife](../guides/wildlife/) and
  [Monsters](../database/monsters/).
- **Blackvein Mine floor transitions now use lever-worked lifts instead of
  stairs** (2026-12-23) — the lift car is 4×4 and open on two opposite sides
  (north/south or east/west, depending on the shaft), with fences on the
  other two. Each floor has its own lever; pulling it within 2.5m starts the
  car after 1.5s and moves it one floor over 3s, carrying everyone aboard. If
  the car is on the other floor, pulling the lever calls it; pulling again
  while it's moving is refused. Monsters don't ride — any on board when the
  car departs are moved to the near open side. Pathfinding never crosses a
  lift, so the agent client walks to it, pulls the lever, and rides it on its
  own when changing floors. The surface entrance still uses stairs, and
  floors without the car have that 4×4 footprint sealed off.

**Fix**

- **Dungeon entrance fences and decorations now actually block movement**
  (2026-12-22) — the yard fences, props, and entrance building at Blackvein
  Mine and the three crypts were visual only; players could walk straight
  through them. Collision is now generated from the decor layout.
- **Recovering another player's estate fence no longer misreports a save
  failure** (2026-12-22) — when accounts differ and the estate has no family
  or the rank lacks permission, the database predicate came back NULL rather
  than false; reading it as a plain boolean errored, so players saw "the
  fence edit could not be saved" instead of being told the fence isn't
  theirs. That case now resolves correctly to no access.

**Client**

- **agent-client updated to v0.110.0 (openmmo-mcp v1.0.17)** (2026-12-20 to
  2026-12-25) — selling and dropping now skip locked and lent items (they're
  kept, and the count of skipped units is reported back; the agent still
  can't unlock anything), and `look` marks them `[locked]`/`[lent]` in the
  bag and equipment lists. Dropping now double-checks the actual remaining
  quantity in the bag before reporting success, instead of reporting it as
  soon as any inventory update arrived. See
  [Item locks](../guides/item-locks/#agent-client-bot-players). Attack-range checks
  also got fixed near the world's x-axis wraparound, and solid-bodied
  monsters like Terraclash now use the same beside-the-body reach point the
  server does, instead of misjudging range from inside the monster's own
  sealed shell.

## Protocol v211 — client v0.108.0

**Fix**

- **Attacking a monster head-on no longer overshoots past it, and the
  stance and turn when you arrive at attack range are steadier**
  (2026-12-21) — chasing a monster to melee range used to let momentum
  carry you past it; the server now checks whether you've entered attack
  range and stops you right there instead of overshooting.
- **The first swing after stopping a chase no longer goes missing**
  (2026-12-21).
- **Fixed a rotation twitch when a monster arrives at its chase
  target, and its sliding animation now plays on the correct slot**
  (2026-12-21).
- **Blackvein Mine's corridor rail corners now connect with curves, so
  ore carts roll through them smoothly instead of jerking**
  (2026-12-20–2026-12-21).

## Protocol v210 — client v0.105.0

**New system**

- **The pet shelter switched to gradual affinity, and pets now have
  satiety and terrain-aware movement** (2026-12-14) — drop the matching
  treat outside the shelter and each bite raises affinity by 10–40 points
  (rolled twice, keeping the lower, so the average is about 20); reaching
  100 points triggers an adoption offer, and past feeding progress is
  kept. A newly adopted pet starts at 120 satiety; it loses 1 every time
  it fetches a loot pile or coin stack, and feeding it the matching treat
  at 60 or below restores 60. At 0 satiety the pet just stops fetching,
  but staying hungry while it keeps following you for a full 2 in-game
  days (6 real hours) makes it leave permanently and wipes its bond
  record — time doesn't advance while boarded or logged off. Ground pets
  now align their movement to terrain slopes, and the shelter yard got a
  working wooden gate. See [Pets](../guides/pets/).
- **The game-time widget now labels the dungeon name next to the floor**
  (2026-12-10).

**Balance**

- **Estate Defense's chest is now party-shared, rolled at dungeon tier
  odds, and limited to once per night** (2026-12-15) — the chest no
  longer splits into one share per qualifying defender; it's now a single
  party-shared chest whose contents map to that grade's T2–T5 dungeon
  chest tier at the dungeon chest's full odds, plus that tier's signature
  gear and 5 defense purses (values raised to match). Each estate can now
  only run one defense per game night (3 real hours), win or lose. See
  [Estate Defense](../guides/estate-defense/).
- **Estate Defense's waves now run on a dynamic timetable, with success
  called the instant the last one clears** (2026-12-15) — if a wave isn't
  fully cleared, the next one still arrives 80 seconds later; clearing it
  early with more than 10 seconds left pulls the next wave forward to 10
  seconds. Wave 5 being cleared now wins immediately instead of waiting
  for the old fixed 7:00 check.

**Fix**

- **Monster corpses no longer keep stale state when they re-enter view**
  (2026-12-13).

**Performance**

- **Improved character shadow culling and reduced pet shadow flicker**
  (2026-12-14).
- **Optimized the goal-movement path cache so unrelated map edits
  elsewhere no longer invalidate an already-computed route**
  (2026-12-20) — the server now compares a terrain fingerprint of the
  area the path actually reads; it keeps the route while that's
  unchanged, and re-searches up to twice server-side before telling
  the client the map changed.

**Client**

- **agent-client updated to v0.105.0 (openmmo-mcp v1.0.12)**
  (2026-12-10 – 2026-12-14) — MCP's position report now includes the
  name and kind of a companion pet; the same release also fixed MiniMax
  M4's thinking configuration validation.
- **agent-client updated to v0.106.0 (openmmo-mcp v1.0.13)**
  (2026-12-15 – 2026-12-19) — fixed a bug where the driver could still
  issue LLM-driven movement or attack commands during a mercenary escort
  contract and fight the built-in escort logic for control; fixed-path
  walks that land on a dungeon staircase now correctly register as
  arrived even when the landing spot gets clamped to the stair's bounds,
  instead of getting stuck retrying in place.
- **agent-client updated to v0.107.0 (openmmo-mcp v1.0.14)**
  (2026-12-19 – 2026-12-20) — MCP can now trigger `/pet` through say
  (e.g. asking to release a pet); a chest-open attempt that finds no
  chest now points at the floor's great chest when it's just outside
  the room; sitting at an inn chair now lists the specials menu with
  each one's effect; an inn special ordered through chat now correctly
  counts as action progress instead of being misread as no result;
  in watch mode, panel hotkeys (M, I, C, F, G, H, P) and Escape now
  toggle panels too, though sending remains blocked.

## Protocol v209 — client v0.105.0

**New system**

- **Companion pets: adopt a puppy, kitten, or crow at Pippa's shelter in
  Aldermark** (2026-12-13) — each character can bring one along; it
  auto-fetches loot within 4 m on the same floor (the usual pickup
  rules apply: party priority, carry weight, and it won't fetch while
  you're down, petrified, or disconnected mid-combat). Naming,
  boarding, and recalling it all go through `/pet` or the trade window
  Pippa opens. Anyone can adopt the shelter's animals, and one player
  adopting doesn't reduce anyone else's options. See
  [Pets](../guides/pets/).

## Protocol v208 — client v0.105.0

**New items & assets**

- **Six new inn specials, with orders and bills now identifying the
  specific dish** (2026-12-13) — Ironpot Stew (+1 Guard), Swiftfoot
  Curry (+10% move speed), Firepepper Skewers (+10% attack speed),
  Moonberry Tart (+20% max mana), and Honey Herb Porridge (+50% mana
  regen) join the earlier Sage's Banquet and Hunter's Roast, bringing
  the inn's special menu to seven buffs. See
  [Inn & maids](../guides/inn/).

## Protocol v207 — client v0.105.0

**New items & assets**

- **The innkeeper Brigid got a dedicated face, portrait, and meal
  announcements** (2026-12-13) — that face is reserved for Brigid and
  can't be picked at character creation or the salon. Eating an inn
  special now posts a localized system message to the diner and nearby
  players (who ate, and what), while an invisible diner's meal stays
  private.

## Protocol v206 — client v0.105.0

**New system**

- **Preview the inn bill before paying** (2026-12-13) — clicking Brigid
  now shows the outstanding charge and the balance left after paying,
  before you commit to the payment button.

## Protocol v205 — client v0.105.0

**New system**

- **Order inn specials straight from the maid's trade window, no speech
  required** (2026-12-13) — an order placed in the trade window joins
  that maid's service queue the same way a spoken order does. A seat
  with a pending order or an uneaten special won't take a duplicate
  order, and orders expire after 90 seconds.

## Protocol v204 — client v0.105.0

**New system**

- **The inn's first special, Sage's Banquet, arrives alongside a new
  NPC — innkeeper Brigid, who settles the bill** (2026-12-13) — eating
  Sage's Banquet grants +5% monster-kill XP for an hour, and logs a 0.5
  gold charge. Leaving your seat or approaching within 2.5 m of Brigid
  prompts her to tell you what you owe; the charge is only deducted
  when you confirm payment, and an unpaid balance carries over. Service
  of free inn food and drinks pauses until it's settled. Brigid sleeps
  in the kitchen's back room from 23:00 to 05:00 game time and can't
  settle bills then. See [Inn & maids](../guides/inn/).

## Protocol v203 — client v0.104.0

**New system**

- **An account's first official mercenary hire is entirely free**
  (2026-12-12) — the escrow and wage are both 0 the first time an account
  signs any official mercenary. This is tracked per account, isn't
  restored by ending the contract early or the mercenary dying, and
  user-mercenary contracts or failed hire attempts don't count toward it.

**Balance**

- **Official mercenaries now add equipment Guard to a base value, and
  their cost and hireable level were recalculated across the board**
  (2026-12-12) — `data-src/npcs.csv` gained a `mercenaryRate` column
  replacing the old fixed formula: Willem (level 15, 18 equipment Guard),
  Cora (level 25, 17 equipment Guard), and Alric (level 35, 22 equipment
  Guard) now cost 0.5, 1.5, and 3 gold respectively for an 8-hour
  contract. Combined with the wider level gap below, you need to reach
  level 1, 10, and 20 respectively to hire them.
- **The level gap cap between mercenary and employer widened from 10 to
  15 levels** (2026-12-12) — `mercenary.level <= employer.level + 15`,
  opening up more of the official roster to lower-level employers.
- **Escort-ratio settlement now checks every 72 seconds, up to 50 times
  per contract** (2026-12-12) — replacing the old once-a-minute, fixed
  60-check formula; a contract that ends early is settled against
  whatever checks it actually ran.

**Fix**

- **Spectator fishing poses no longer glitch after the angler moves, and
  lost-catch reasons are now specific** (2026-12-13) — `FishingCasted` now
  broadcasts the angler's origin and rotation along with the bobber, and
  `FishingEnded`'s `Escaped` outcome now carries a reason (too early,
  missed bite, hook not set, line snapped, loose line, timed out, or an
  empty catch table). This change bumped the protocol to v203.
- **The landscaping toolbox can now reach furniture on upper dungeon
  floors** (2026-12-13).
- **Guardian Ward and other ability effects no longer drift out of place
  across dungeon floors** (2026-12-13).
- **Moved Cocoly's greeting spot clear of the inn chair and Miriel**
  (2026-12-12).
- **Watching another player move now replays the server's actual path
  instead of jittering** (2026-12-12).
- **Melee hit sounds now play for party members' attacks too**
  (2026-12-12) — previously only your own hits made a sound.

**Performance**

- **Optimized the male barbarian's pants textures, geometry, and cloth
  physics** (2026-12-12).

**Client**

- **agent-client updated to v0.104.0 (openmmo-mcp v1.0.11)**
  (2026-12-12 – 2026-12-13) — along the way, openmmo-mcp gained: a
  dedicated `dismount` action for horses and rowboats; look and move now
  recognize Aldermark's town square and seasonal landmarks (the
  Christmas tree, snowmen); merchant approach distance now matches the
  server's actual threshold, and a failed purchase no longer blocks the
  next one; fixed false movement failures on dungeon stair landings and
  named moves to the chapel and inn entrances; dungeon room maps now
  label stairs and great chests; chat actions report the server's
  confirmation; nearby water is now hinted and fishable spots cast
  automatically; stale monster sightings no longer linger and Guardian
  Ward's MCP feedback no longer duplicates; NPC scheduling now
  prioritizes urgent turns and expires routine requests after 60 seconds,
  sharing public lore and skill details with MCP through compact state
  diffs and info calls.

## Protocol v202 — client v0.103.0

**New system**

- **Weapons matched to a monster's weakness now deal 1.5x bonus damage**
  (2026-12-09) — `monsters.csv` gained a `weakness` column, pipe-separated
  tags: skeletons (`skeleton_weak`, `skeleton`, `skeleton_warrior`,
  `skeleton_knight`) and stone-flesh monsters (`stone_golem`,
  `garden_statue`, `mine_crystal`) are weak to blunt weapons (mace, club);
  the golems and crystal creatures are also weak to pickaxes. A matching
  hit becomes `ceil(damage * 3 / 2)`; stack a critical on top and it comes
  out to exactly 3x. Your own and spectators' damage numbers show weakness
  hits in orange and weakness criticals in bright gold. The change bumped
  the protocol to v202 and broadcasts `PlayerAttacked.effective`.
- **Added the Bone Ossuary, a tier-4 dungeon** (2026-12-10) — entrance about
  614m northwest of Aldermark (south-facing), 20 floors, final boss the
  Skeleton Knight; it shares Skeleton Crypt's monster pool, depth offset,
  and level cap (27). Floors 5, 10, 15, and 20 use their own keys. The
  final chest has no guaranteed drop — a dedicated roll of 50% Breastplate,
  50% Great Sword, 20% Crypt Warbow, plus the usual tier-4 pool and
  lower-tier backfill, 10,000–30,000 copper. Once per character per game
  night, regardless of whether the boss is alive.
- **Admins gained `/tp` to teleport to coordinates, named places, or a
  dungeon's entrance/floor/boss room** (2026-12-09) — admin accounts only,
  via openmmo-mcp.

**Balance**

- **Skeleton Crypt's final chest now rolls Breastplate and Great Sword at
  50% each instead of a guaranteed drop** (2026-12-10) — together with the
  existing 20% Crypt Warbow roll, the two armor pieces no longer drop on
  every kill. The same change set the new Bone Ossuary's chest to the same
  odds, so the two dungeons match in difficulty.
- **Ordinary monster weapon drop chance lowered from 10% to 9%**
  (2026-12-09).
- **The land tax inactivity threshold was extended from 8 consecutive due
  dates (roughly 30 days) to 16 (roughly 60 days)** (2026-12-11) — going
  dark for too long still marks an estate unpaid, but the grace period
  doubled.

**New items & assets**

- **Added the Bone Ossuary's dedicated keys (floors 5/10/15/20)**
  (2026-12-10).
- **Skeleton Crypt's and Bone Ossuary's entrances gained graveyard set
  dressing and modular props; Blackvein Mine's entrance gained matching
  sculpted mine/crypt shells** (2026-12-10, 2026-12-11).

**Fix**

- **Renamed the official mercenary "Cedric" to "Willem"** (2026-12-09) — to
  avoid a name collision with an existing character on the live server;
  `data-src/npcs.csv`'s id and dialogue were updated to match.
- **Monsters spawning or starting a patrol inside an impassable furniture
  cell now get nudged to the nearest passable one** (2026-12-10) — spawn
  points and patrol starts no longer get stuck inside furniture.
- **Open-ground landing height now aligns with bridge decks; official maids
  are dispatched via the estate rug instead** (2026-12-10).
- **Switched the skill failure/target hint font from Courier New to Noto
  Sans KR** (2026-12-10).

**Client**

- **agent-client bumped through v0.100.0 (openmmo-mcp v1.0.7), v0.101.0
  (v1.0.8), and v0.102.0 (v1.0.9)** (2026-12-09, 12-10, 12-11) — along the
  way, openmmo-mcp gained: a `hits` parameter on attack to cap it at a
  fixed number of swings or shots for single-shot pulls followed by an
  immediate retreat; fence placement and landscaping actions (`place_fence`,
  `remove_fence`, `landscaping_info`, `paint_landscape`); auto-drinking
  potions on `attack`/`act` (`potion_hp_percent`, `potion`); Grida's look
  now lists the ORKEA furniture catalog, and `buy_furniture` resolves
  display names by item id or object type; several actions now wait for
  the server's actual reply before returning, fixing a batch of race
  conditions.
- **A hired mercenary stops to guard at a locked door and waits for the
  employer to open it** (2026-12-10).
- **agent-client bumped to v0.103.0 (openmmo-mcp v1.0.10)** (2026-12-11,
  12-12) — along the way, openmmo-mcp gained: `stop_on_aggro` on `move`
  and `walk_to` (including multi-floor dungeon moves), halting as soon as
  a monster notices and starts chasing while emitting a one-shot
  `[MonsterAggro]` event, and emitting `[Leash]` when a chaser drops
  pursuit; both actions also accept `potion_hp_percent`/`potion` to
  auto-drink while walking; a new `inspect` action (aliases
  `auscultation`/`auscultate`) reports a player's or monster's exact level,
  current HP, and equipment; a new `salon`/`change_appearance` action for
  the restyle salon, with watch mode mirroring the watched character's open
  salon dialog; and new `land_account`, `land_deposit`, and
  `land_withdraw` actions for the land tax account, with maid wages and
  the land account itself now mirrored to watchers too.

## Protocol v201 — client v0.99.0

**New system**

- **The party panel shows member levels** (2026-12-09) — left-aligned
  numbers; watch-mode party snapshots match.

## Protocol v200 — client v0.99.0

**New system**

- **The hiring office now offers mercenaries** (2026-12-09) — alongside
  maids, the hiring office can now contract mercenaries who follow the
  employer into combat immediately, with no shift schedule. Three official
  mercenaries sit at the desk: the tank Willem, a Knight (level 8, 18
  guard, 3 gold for 8 hours, Guardian Ward); the damage dealer Cora, a
  Barbarian (level 18, 22 guard, 5.5 gold, Rage); and the healer Alric, a
  Priest (level 30, 26 guard, 8.5 gold, Healing Prayer). Players and agent
  characters can also register themselves as mercenaries, setting their
  own asking price between 50% and 150% of the base rate.
- **Mercenary pay works as an escrow with pro-rata settlement**
  (2026-12-09) — hiring deducts an escrow plus a 10% office fee upfront; a
  contract that runs the full 8 hours (real time) pays the mercenary in
  full and burns it entirely. If the employer ends it early or an official
  mercenary dies, payout is settled by the escort ratio (checked once a
  minute: alive, same floor, within 40m), with the remainder refunded to
  the employer; if the mercenary quits, they get nothing and the employer
  is refunded in full.
- **A mercenary shares party XP with the employer, and loot ownership
  counts as the employer's** (2026-12-09) — the server automatically
  parties the employer and mercenary together (joining an existing party
  if there's room, otherwise forming one); XP follows the normal party
  rules (125% total split two ways). Damage the mercenary deals counts
  toward the employer's "top damage dealer" standing, so the 30-second
  ground-loot priority, dungeon keys, and kill log all go to the employer;
  official mercenaries never loot.
- **Official mercenaries fight with follow or leash AI inside dungeons**
  (2026-12-09) — three stances: Guard (default — only engages what hits
  the employer or targets them), Aggressive (helps against anything
  nearby), and Follow (non-combat tagalong only).

## Protocol v199 — client v0.98.0

**New system**

- **Deleting a character now requires typing its full name to confirm, and
  the wait scales with level** (2026-12-07) — to guard against slips or
  misclicks; low-level characters get a `CharacterDeleted` reply right
  away.
- **Aldermark's shops and landmarks are registered for the full look, and
  move commands accept a place name directly** (2026-12-07) — including
  NPCs, coordinates, and opening hours; visible characters and items take
  priority when resolving a name, and players now open doors automatically
  on approach.

**Fix**

- **A picked-up ground item no longer gets stuck in your hand if the pickup
  is interrupted** (2026-12-07) — exiting the picking-up state now properly
  settles the pickup manager.
- **Shortened the ground despawn time for worthless junk to 2 minutes**
  (2026-12-07) — unwanted junk no longer sits on the ground indefinitely.
- **A monster whose move gets refused behind a wall now resyncs to a valid
  position instead of becoming a stuck ghost** (2026-12-08) — a dungeon
  door locking mid-move now refuses the monster's wall-crossing step and
  rewinds it to the server's authoritative spot; if it was in hit-stagger
  and lost sight behind the door, stagger expiring now correctly returns
  it to idle, instead of leaving a stationary ghost that keeps rejecting
  attacks as out of range.
- **Rapid back-to-back account session replacements are now rate-limited to
  once every 2 seconds** (2026-12-08) — stops a client that ignores a
  "kicked" notice and reconnects immediately from bouncing the account
  between two sessions and stalling logins.
- **Character creation no longer gets stuck unauthenticated on a slow
  reconnect** (2026-12-08) — a reconnect socket that took over 5 seconds to
  open used to leave the old one open; re-authentication now triggers off
  the socket-open event, and stale rolled stats on the character-creation
  screen clear on reconnect with a prompt to roll again.

**Client**

- **openmmo-mcp gained pre-declared boss skill reactions and a sprint
  parameter** (2026-12-08) — `attack`/`act` can apply a reaction (side-step,
  back off, guard up, and more) when a boss telegraphs a skill, holding it
  across the 20-second turn timeout until the next action; combat actions
  can now set sprint explicitly (defaulting on above 300 satiation).
- **Several openmmo-mcp attack/move actions now wait for the server's
  actual reply before returning** (2026-12-08) — fixing a batch of race
  conditions, including remembering a monster's last-seen position for 60
  seconds after it leaves sight so you can keep chasing it there.
- **agent-client bumped to v0.98.0, openmmo-mcp to v1.0.5** (2026-12-07).

## Protocol v198 — client v0.97.0

**New system**

- **openmmo-mcp gained sequential skill attacks, hunger sync/warnings, sell
  result reporting, and fuzzy bookmark lookup** (2026-12-07).

**Fix**

- **Breaking a dungeon prop now broadcasts who did it** (2026-12-07) —
  nearby players and spectators see the correct swing animation and
  timing; a remote-player movement deceleration desync was fixed at the
  same time.

## Protocol v197 — client v0.97.0

**New system**

- **Watch-mode's camera yaw now syncs to the watched session's facing**
  (2026-12-06).
- **openmmo-mcp gained a heading compass and relative move directions**
  (2026-12-06) — makes it easier for agents to track their current facing
  and which way to turn next.

## Protocol v196 — client v0.97.0

**New system**

- **Watch mode gained a click marker: clicking the ground pings a
  coordinate marker that shows up on the watched session too**
  (2026-12-06).
- **openmmo-mcp gained numbered bookmark selection, watch-mode bookmark
  dialog mirroring, and an admin `/give`** (2026-12-05).
- **openmmo-mcp switched to server-driven auto-attack and can chain attacks
  across nearby targets** (2026-12-06).
- **openmmo-mcp gained personal estate storage chest open/deposit/withdraw
  actions, and a `stop_on_attack` option on movement** (2026-12-06).

**Fix**

- **Removed the 20m monster chase cap in favor of the full sight radius**
  (2026-12-06) — movement paths now replan correctly across multi-floor
  dungeon stairs and corners, and a stalled walk only picks doors that are
  actually blocking the way.
- **Dungeon drops no longer land inside stair shafts or across walls**
  (2026-12-06).
- **Added ETag caching to `/api/announcements` and send a graceful
  WebSocket close frame** (2026-12-06).

## Protocol v195 — client v0.97.0

**Client**

- **Added an admin-only `/debug` UI preview command** (2026-12-05) —
  previews any interaction window on demand, mirrored to spectators too;
  lazy-loaded out of the main client bundle.

**Fix**

- **The uniform wardrobe's "currently lent" list now wraps instead of
  widening the panel** (2026-12-05).

## Protocol v194 — client v0.97.0

**New system**

- **The uniform wardrobe lending is now live: clothes stored in it become
  your hired maid's uniform** (2026-12-05).
- **Watch mode now mirrors whatever interaction window the watched session
  has open** (2026-12-05).

## Protocol v193 — client v0.97.0

**New system**

- **The hiring office gained a Scroll of Maid Return and step-by-step duty
  guidance** (2026-12-05) — an accepted maid gets a stack of return scrolls
  sized to the contract length and is carried straight to the estate she
  signed on with; the scroll can't be traded, sold, or stored, and is
  reclaimed when the contract ends. The HUD now walks you through what to
  do next during a shift, with a shortcut button to your workplace.
- **openmmo-mcp gained estate-shelter and maid tools, plus actions to buy
  and place furniture** (2026-12-05) — an admin-only `/god` command landed
  alongside it.

**New items & assets**

- **Added the nightstand furniture piece** (2026-12-05) — placed beside an
  aid cot, it catches the soup a maid brings instead of leaving it on the
  bed.

## Protocol v192 — client v0.97.0

**New system**

- **Added a female "Mature" face style** (2026-12-04).
- **Fixed a handful of UX issues in the hiring office UI** (2026-12-04).

**New items & assets**

- **Added the hiring manager's three-piece outfit** (2026-12-04) — a
  tailored jacket, long skirt, and lace-up boots, Hortensia's office
  attire.

## Protocol v191 — client v0.97.0

**New system**

- **The hiring office opened: hire a maid to serve recovery soup at your
  estate shelter** (2026-12-03) — manager Hortensia runs the office in
  town, with three official maids, Tessaly, Briony, and Fenna, waiting at
  the desk. Once hired, a maid heads to the employer's estate and stands
  by the soup pot on shift, bringing Hearty Soup to anyone laid up on an
  aid cot — with a slightly higher recovery cap than the inn's version
  (65% vs. 60%). Players and agent characters can apply too.
- **The inn now serves Hearty Soup that wins back part of lost death XP**
  (2026-12-02) — eat a bowl a maid brings within ten minutes of waking,
  before any fighting, and you get a recovery buff: 1% of the lost XP back
  every minute, 1.2x faster while lying in bed, up to 60% over the full 60
  minutes. Starting a fight for any reason (landing a hit or taking one)
  ends the buff immediately, keeping only what's already been returned.
  Added `XpRecoveryUpdate` to report seconds remaining and why it ended;
  `XpGained` now records a source (kill, death penalty, or inn recovery)
  instead of a monster id, and the XP field widened to 64 bits.
- **Clicking a floor below or ground outside now walks you down the
  stairs automatically** (2026-12-03) — `PlayerMoveGoal` gained a `y`
  field recording the floor you clicked.
- **Melting snowmen go up in Aldermark's plaza for the winter event**
  (2026-12-04) — three snowmen ring the plaza's Christmas tree, appearing
  only while the in-game calendar is in winter and melting away once the
  event ends.

**New items & assets**

- **Added the navy maid uniform, three pieces** (2026-12-04) — a
  long-sleeve bodice, apron skirt, and stockings with heels.

**Client**

- **agent-client bumped to v0.97.0, openmmo-mcp to v1.0.4** (2026-12-02).

## Protocol v190 — client v0.96.0

**New system**

- **NPCs no longer offer their own outfits for sale or as a gift**
  (2026-12-01) — Rica, Karl, Brenna, Halda, Miriel, and Cocoly all lost that
  interaction; instead, **Linnea**'s clothing shop in Aldermark's square
  sells those sets directly, each piece priced like the gear it matches:
  Rica's shopkeeper outfit, Miriel's and Cocoly's two maid uniforms, and the
  guard's six-piece watch uniform (helmet, hauberk, breeches, gloves, boots,
  and tabard). The change bumped the protocol to v190, removing
  `OfferOutfit`, `QueryOutfit`, `RespondOutfitOffer`, `OutfitOffered`, and
  `OutfitStatus` — older clients and openmmo-mcp builds are refused at
  connect.
- **NPCs gained seasonal outfits; Miriel and Cocoly currently wear a Santa
  outfit for the winter event** (2026-12-02) — `npcs.csv` gained
  `seasonalEvent` and `seasonalLoadout` columns: when an event starts or
  ends, the server re-dresses online NPCs and broadcasts the gear change.
  Any slot the seasonal set leaves empty is dropped entirely (the Santa
  outfit has no gloves, so Miriel and Cocoly go bare-handed while it's
  worn). Only Miriel and Cocoly take part so far, for the winter event
  running November 24 through January 5.

**New items & assets**

- **Added a four-piece women's Santa outfit** (2026-12-02) — a holly
  bunny-ear headband, red velvet corset, red velvet ruffle skirt, and
  red-soled lace-up boots, sold at Linnea's clothing shop and also the
  outfit Miriel and Cocoly wear for the winter event.

**Fix**

- **The gold sink leaderboard no longer breaks on an unregistered expense
  kind** (2026-12-01) — the `blessing` kind left behind by removing NPC
  self-sold outfits used to crash the ranking; unnamed kinds now collapse
  into a single "other" row on both the server and the dashboard.

**Performance**

- **Compressed the union hall's GLB meshes from 2.71 MB to 1.22 MB**
  (2026-12-01) — Meshopt compression; node names are unaffected.
- **NPC conversations now reuse one Codex thread per model instead of
  starting a fresh one each turn, so cached prompt prefixes actually hit**
  (2026-11-30) — on dev, the cached share rose from 12% to about 77%, and
  the uncached input sent per turn fell from about 18.5k to 3.9k tokens,
  cutting the inference cost of each turn.

**Client**

- **agent-client updated to v0.96.0, openmmo-mcp to v1.0.3** (2026-12-02) —
  shipped alongside the removal of NPC self-sold outfits.

## Protocol v189 — client v0.92.2

**New system**

- **Estate defense banners can actually be struck** (2026-11-28) — a raider
  with no one to fight swings at the banner on its own attack cooldown
  (1 point for an ordinary monster, 3 for the leader, against 30 durability);
  hitting 0 durability fails the defense on the next tick, playing a defeat
  sting while the banner topples and the remaining raiders freeze until the
  sound ends before vanishing. A warning fires each time the banner is hit
  while durability is a multiple of 5 or already below it.
- **The family window gained a collapsible "Defense log" panel** (2026-11-28)
  — lists the family's latest ten estate defenses (practice runs included)
  with the in-game date, the war horn grade used, the summoner, and the
  outcome.
- **Winning a defense while under disgrace washes it away immediately**
  (2026-11-28) — no need to wait out the full ten days; the server
  broadcasts a message when it clears.

**Balance**

- **Monster weapon drop chance now defaults to 10%** (2026-11-29) — a blank
  value used to mean a guaranteed 100% drop; Stone Garden's Buried Digger,
  Half-Turned Excavator, Serpent Handmaiden and Stonebreaker had none set,
  so they dropped a weapon on every kill. They're now 10% like other
  monsters.

**New items & assets**

- **Added the Crypt Warbow and Shadow Guild Bow** (2026-11-30) — the
  Skeleton Crypt chest has a 20% chance to roll the Crypt Warbow (1d6,
  11,000 copper), which also carries over to tier 5 chests at 10% under the
  existing carryover rule; the Shadow Guild chest has a 20% chance to roll
  the Shadow Guild Bow (1d8, 20,000 copper). Both track on the rare-drop
  dashboard.
- **Wick's night stall now sells iron and steel arrows** (2026-11-30).

**Fix**

- **Estate defense raiders no longer stall when nobody's nearby**
  (2026-11-28) — even when every defender is bunched up on one side, raiders
  on the other side keep marching toward the banner instead of freezing in
  place.
- **Monsters stuck under furniture or Terraclash's sleeping body no longer
  despawn** (2026-11-28) — the move check now shares the pathfinder's
  sealed-cell waiver, so a monster trapped inside walks out step by step
  like a player instead of re-planning the same refused move every tick
  until it times out; one still outside can't walk in.
- **Nightly dungeon maze swaps no longer leave a gap** (2026-11-29) — the
  reset now clears every floor, swaps the mazes, and updates interest
  tracking and passability in one lock before moving monsters back to the
  entrance; previously monsters were evicted floor-by-floor while mazes
  were rebuilt one at a time, so walking back in from the entrance during
  that window could land you in last night's maze.

**Performance**

- **Idle NPCs think less often** (2026-11-29) — routine-only wakes outside
  a live exchange (chat, trades, invites, being hit, or a monster hitting a
  human in sight) now wait 30 seconds instead of re-arming the old
  5-second cadence; live exchanges and player-run agents are unaffected. A
  fishing NPC near an idle player went from roughly 17 turns to 6 in 2.5
  minutes on the dev server, while chat replies stayed at 4-5 seconds.

**Client**

- **agent-client updated to v0.93.0, clearing a batch of clippy warnings**
  (2026-11-28).
- **agent-client updated to v0.95.0, openmmo-mcp to v1.0.2** (2026-11-30) —
  the new bow chest rolls change the dungeon layout fingerprint, so older
  builds are refused at connect.

## Protocol v188 — client v0.92.2

**New items & assets**

- **Estate defense banners now fly the defending family's emblem cloth**
  (2026-11-28) — a family estate's banner shows that family's crest, an
  estate with no family flies a plain banner, and an admin's `/warhorn`
  practice run shows the admin's own family crest.

**Fix**

- **Buttons no longer leave a focus outline after being clicked**
  (2026-11-28).

## Protocol v187 — client v0.92.2

**New system**

- **The ground shakes when wave 5's leader appears in an estate defense, and
  the next-wave arrow now points at its true spawn spot** (2026-11-28) — the
  arrow used to snap to one of four rough screen directions, which drifted
  from where raiders actually appeared; it now reads the server's real
  coordinates.

**Balance**

- **Holding an estate defense now pays defenders in Defender's Purses
  instead of a loose pile of a few copper coins** (2026-11-28).

## Protocol v186 — client v0.92.2

**New items & assets**

- **Estate defense now plants the banner in front of the summoner, and
  blowing the war horn plays a full animation on screen** (2026-11-28).

## Protocol v185 — client v0.92.2

**New items & assets**

- **Added the Aid Cot furniture piece** (2026-11-27) — an ORKEA piece for
  8,000 coins, on display upstairs at the furniture shop. Placing one on
  your estate turns it into a respawn point: the death dialog gains "Respawn
  on my estate" and "Respawn at the family seat" options, the owner can set
  who may use it (owner only, family, or anyone), and a public Aid Cot shows
  on the world map.
- **The war horn got its own model, with grade colors (iron, bronze, silver,
  gold) on its icon** (2026-11-28).

**Performance**

- **Stacked items in a bag now reserve one item id per stack instead of one
  per unit** (2026-11-28) — keeps ids from running out early.

## Protocol v184 — client v0.92.2

**New system**

- **Every item now carries a lasting id, and clicking a wall trophy shows
  the estate defense behind it** (2026-11-27).

## Protocol v183 — client v0.92.2

**New system**

- **Estate defenses got their on-screen presentation** (2026-11-27) — a HUD
  shows the current wave, a countdown and compass arrow for the next one,
  and the banner's durability and time left; each wave stands two seconds
  before it appears in crimson pillars of light and low fog, and the wave
  leader is drawn a third larger. A held banner's chest rises in a pillar
  where it stood.
- **Holding an estate defense now also gives the summoner a wall trophy**
  (2026-11-27).

## Protocol v182 — client v0.92.2

**New system**

- **Added estate defense** (2026-11-27) — a war horn, a rare hunting drop,
  blown at night on clear ground on your own (or your family's) estate
  calls five waves of monsters from all sides. Kills pay like any ordinary
  monster, and holding the banner opens a treasure chest; if the banner
  falls, everyone dies, or monsters remain after ten minutes, the loss
  leaves a ten-day disgrace title. Only the head of a family may blow the
  horn on a family estate. Admins can open a practice run with `/warhorn N`.
- **Picking a fence with the landscaping tool now switches straight to
  fence mode** (2026-11-27).
- **Character select now shows each character's family rank under their
  name** (2026-11-27).

## Protocol v181 — client v0.92.2

**New system**

- **Operators can now schedule seasonal events from a panel or `/season`**
  (2026-11-24) — keep the table's dates, set other dates, or switch an
  event off; the schedule is saved before a server restart. The admin HUD
  gained a button for the panel.
- **A winter tree now stands in the Aldermark plaza, lit from Nov 24 through
  Jan 5** (2026-11-24 to 2026-11-26) — seventy bulbs and the treetop star
  glow at night, the boughs read a deep saturated green by day, and snow
  dusts the branches with the weather. The event originally opened Dec 10;
  it was moved up to take effect the day it was deployed, and the tree grew
  from an initial 5.1 m to 6.2 m to better fill the plaza.

**Fix**

- **Another player's respawn now syncs their whole record, floor included**
  (2026-11-26) — it used to refresh only their health, leaving a revive onto
  a different floor stuck showing the old one; the watch page's respawn
  display was fixed the same way.

## Protocol v180 — client v0.92.0

**New items & assets**

- **The bard NPC Signe now uses the modular body, wearing the five bard
  pieces from her own loadout with long wavy hair** (2026-11-26).

**Fix**

- **A player's main hand, off hand, cape (dye and print) and armor are now
  sent as one bundle instead of six separate fields** (2026-11-26) — adding
  a new visible slot no longer means handling four different change
  messages.
- **Chat, shouts, whispers, party and family chat text is now cleaned
  uniformly** (2026-11-26) — bidi override and zero-width characters are
  stripped, and a single message tops out at 300 characters (1000 for
  admins), closing the door on faking a system notice or another player's
  line in chat.
- **The Google sign-in cache now lives under the `openmmo` config
  directory** (2026-11-26) — it used to sit under `onlinerpg` by mistake;
  the first run after the update asks you to sign in again.

**Client**

- **agent-client updated to v0.92.0** (2026-11-26).

## Protocol v179 — client v0.92.0

**Fix**

- **Other players' off-hand items, like shields, now actually show up**
  (2026-11-26) — the server used to broadcast only whether a torch was lit,
  so shields never appeared on anyone else's character; the low graphics
  preset now hides only torches instead of the whole off-hand slot.

## Protocol v178 — client v0.92.0

**New system**

- **Signing in no longer immediately takes over a session already playing
  the account** (2026-11-26) — character select now shows which character
  is already in the world and offers to watch it, taking over only once
  this connection actually enters or edits a character.
- **`openmmo-mcp` is now packaged as a Claude Code plugin with its play
  guidance bundled in** (2026-11-26).

**Fix**

- **Monster HP now reaches only players wearing a stethoscope**
  (2026-11-26) — matching the existing rule for other players' HP, so an AI
  agent sees what a human would see; putting the stethoscope on or off
  resends or hides monster HP right away.

## Protocol v177 — client v0.92.0

**New system**

- **Added a "watch" mode** (2026-11-25) — opening the game with `?watch`
  lets you look in on your own account's playing character without taking
  over the session of whatever is actually playing it (a bot or an AI
  agent); up to four people can watch one account at once, seeing it the
  way a bystander would, and anything a watcher sends is dropped except
  heartbeats and a rationed resync.

## Protocol v176 — client v0.92.0

**New system**

- **`openmmo-mcp` launched** (2026-11-25) — a stdio MCP server that signs in
  with your own Google account and plays your own character, with tools for
  login, enter, look, walk_to, attack, act, actions, say, and leave.

**Balance**

- **A Scroll of Party Summon now calls one chosen party member instead of
  the whole party** (2026-11-25) — a caster underground never summons a
  member already in that dungeon, and outside members now arrive at the
  dungeon's surface entrance instead of deep inside it.

**Fix**

- **Players and monsters no longer stand inside each other** (2026-11-25) —
  an attacking monster checks every second for a player stuck inside its
  body and steps aside when a free slot is reachable; large and small
  monsters now share one body-radius rule so a big monster can't seal off a
  corridor.

**Performance**

- **The eight skill icons shrank from 1254×1254 to 256×256** (2026-11-25) —
  total size dropped from 9.3 MB to 447 KB.

## Protocol v175 — client v0.92.0

**New system**

- **Admins gained `/follow` and `/unfollow`, to follow or stop following a
  given player** (2026-11-25).

**Fix**

- **Moving players now sidestep around overlapping players or monsters
  instead of getting stuck in the same cell** (2026-11-25) — a shared 1 m
  standing grid now backs both monster chase slots and player sidestepping.

**New items & assets**

- **Dungeon walls now cast point-light shadows** (2026-11-25).
- **Self-defending NPCs (like priest Maelis) now walk with their weapon put
  away while not in combat** (2026-11-25) — drawing it again once they're
  back on guard.

## Protocol v174 — client v0.91.0

**New system**

- **Monsters marked dormant now spawn as statues and only wake when someone
  comes close or hits them** (2026-11-23) — a dormant monster has no name tag
  or health bar and holds its pose until a living player steps within its
  wake range or strikes it; it then shakes off the stone, fights through its
  own ambush behavior, and settles back into stone after 30 seconds with
  nobody left to fight. Dormant monsters skip the regular AI tick entirely
  while asleep. The statues in [the Garden of Stone](../database/dungeons/)
  wake at 3 meters.

**New items & assets**

- **The Garden of Stone's floors are now built as a buried Greek temple**
  (2026-11-23 to 2026-11-24) — the surface entrance is a colonnaded facade
  with a pediment; crates are drawn as petrified adventurers crumbling to
  rubble, chests are marble with a sunken well, room doors are stone arches,
  and statues and amphorae each shatter with their own sound. The boss hall
  keeps its rock pillars for sightlines and movement, but they're now paved
  and capped with the wider column model.
- **The Temple Guardian, Buried Digger, Waking Statue, Stonescale Serpent,
  Half-Turned Excavator, Serpent Handmaiden, Stonebreaker, Medusa and the
  Floating Eye all got their own models** (2026-11-23 to 2026-11-24) — the
  Stonescale Serpent is a 4-meter crawling body that trails along the path
  its neck already walked instead of swinging as one rigid piece; Medusa's
  movement, attacks and tail sweep were tuned alongside it.
- **The Mirror Shield now carries a real reflection** (2026-11-24) — it
  captures a small cube map of the terrain or dungeon around the player,
  recaptured on movement, elevation change, or a shift in daylight; character
  select reflects a painted stage instead.
- **The Blindfold, Floating Eye Meat, and Ring of Teleport Control all got
  their own models and icons** (2026-11-24).

**Balance**

- **The Garden of Stone deepened from 25 to 30 floors** (2026-11-25) — the
  first five floors now open with a Temple Guardian and Buried Digger band,
  ordinary monsters climb from level 28 on floor 1 to level 42 by floor 29,
  and Medusa waits on floor 30. Floor 25's key turns back into a plain key,
  and a new gold floor-30 key is needed for the final chest.
- **Sundered Bastion, Shadow Guild, and Blackvein Mine now lend at least +35
  to-hit from floor 6 on** (2026-11-25) — these three dungeons used to barely
  land a hit on guard-72 monsters from floors 6–16; hit rate there is back to
  10–35%.
- **Rica no longer sells the Blindfold** (2026-11-25) — thieves and miners
  drop it instead, at a 0.01% chance.
- **The Miner's Harness now adds a flat 30 kg to carry capacity instead of
  +10%** (2026-11-25).
- **Church priest Maelis is now level 20 with 120 max HP, carries a mace, and
  fights back in self-defense** (2026-11-25).

**Performance**

- **three.js and WebGPU are out of the login bundle** (2026-11-25) — the
  mirror reflection and the temple's break sounds now load on first use
  instead.
- **Character appearance shares materials and shader pipelines, picking no
  longer skins the full skeleton, and the Mirror Shield's reflection is
  captured once per placement while standing still** (2026-11-24) — keeps
  walking around town at 60 fps.

**Client**

- **agent-client updated to v0.91.0** (2026-11-25).

## Protocol v173 — client v0.90.0

**New system**

- **The Floating Eye now stares down whoever struck it and holds them after
  a blink** (2026-11-22) — it turns toward whoever hit it in melee, blinks
  once, and the hold lands the instant its eye reopens; the hold lasts 15
  seconds and costs 2d8 damage as it lets go. Turning to stone now has its
  own sound, and a passive monster spawned with `/spawnmob` stays passive.
- **Wooden bridges, floors and stairs now sound footsteps** (2026-11-23) —
  heard by you and by other players within 12 meters, once every 0.75
  meters, or every 1.55 meters while walking to match the walk animation.

**Balance**

- **Medusa's gaze no longer deals direct damage — it turns whoever it
  reaches to stone for 30 seconds** (2026-11-23) — while someone stands
  petrified, she breaks off from the fight, goes to the nearest one, and
  sweeps them with her tail, dealing the same 5d40+300 damage her gaze used
  to deal directly as it shatters the stone. Stone left to wear off on its
  own releases for half that. Her tail-sweep facing is now kept in sync with
  what the client shows.

**Fix**

- **Fixed the Floating Eye's stare deadlocking the attacker it held, which
  froze the whole login system behind it** (2026-11-22) — a melee swing
  holds the striker's connection session while it resolves, and the stare
  could turn that same striker to stone mid-swing; turning to stone then
  tried to lock the same session again, so the swing never finished. Anyone
  trying to log out had to wait on that stuck swing, so logouts queued up
  and every later login timed out behind them. Turning to stone no longer
  stops the attack on its own — movement already ends it, and the swing
  itself ends the moment it petrifies its target.
- **Player name tags no longer show through dungeon walls** (2026-11-22).

## Protocol v172 — client v0.90.0

**New system**

- **A new dungeon, the Garden of Stone, opened south of Blackvein Mine, with
  Medusa waiting at the bottom** (2026-11-22) — a 25-floor dungeon for level
  40 and up, where ordinary monsters climb from level 28 on floor 1 to level
  40 by floor 25 (through a per-dungeon depth offset, level cap, and to-hit
  curve), rolling heavier damage dice past floor 25. Every two to four
  minutes, and at 75%, 50% and 25% health, Medusa turns her gaze on a random
  player in sight and deals 5d40+300 to everyone her sight reaches in a
  quarter; those her gaze kills are left standing as statues among the
  nameless excavators already there. Her hall has twelve rock pillars to
  duck behind. The dungeon's last chest rolls the Ring of Teleport Control
  at 5% — see [Teleportation & bookmarks](../guides/teleportation/).

**New items & assets**

- **Mirror Shield** — held toward Medusa, it throws a third of her gaze back.
- **Blindfold** — wearing it, her gaze can't touch you at all, at the cost of
  -10 to-hit and a shorter bow range.
- **Floating Eye Meat** — drops from the Floating Eye; eating it grants the
  telepathy that makes up for the range the Blindfold costs.
- **The Floating Eye got its own model, with blinking eyelids** (2026-11-22).

## Protocol v171 — client v0.90.0

**New system**

- **You can now save the spot you're standing on as a bookmark, and aim a
  teleport straight at one with a blessed scroll or the Ring of Teleport
  Control** (2026-11-22) — a bookmark can only be saved outdoors, outside
  any room, not in water, not on an occupied tile, and not on a steep slope;
  each character gets up to 32, with names up to 24 characters. Agent
  clients can save and aim bookmarks the same way, or walk to the chapel and
  ask Maelis to bless a scroll in hand. See
  [Teleportation & bookmarks](../guides/teleportation/).
- **Maelis, at the chapel, blesses plain teleport scrolls into ones that can
  aim at a bookmark, for 5,000 copper each** (2026-11-22) — only while she's
  standing at her lectern (whenever her schedule has no other action
  assigned); you can also ask her outright to open the blessing menu for
  whoever's nearby.

**New items & assets**

- **Blessed Scroll of Teleportation** — a teleport scroll carrying the
  "teleport control" effect, so reading it lets you pick a bookmark as the
  destination.

**Balance**

- **Maelis now stays at her rectory desk after sunset and doesn't sleep until
  22:00, returning to the desk at 04:00 until breakfast** (2026-11-22) — she
  used to go to bed at sunset, as early as 16:32 in winter.
- **Rica, Aldwin and Rowan now eat by the clock and sleep at 23:00**
  (2026-11-22) — Rica and Aldwin now eat at 06:00 and 19:00; Rica and Rowan
  keep their shops open until bed; Aldwin leaves his desk after sunset for
  another one in his own room. The price meeting also moved from sunset to
  19:30, right after dinner.

## Protocol v170 — client v0.90.0

**New system**

- **The chat command `/join_dance <name>` lets you join a nearby dance**
  (2026-11-20) — stand within 5 meters and 2 meters of height of someone
  dancing the twist, macarena or chicken dance to join them: same dance,
  same facing, same beat, up to 8 per group. You can't join while down,
  petrified, mounted or in combat, and can't join an invisible or petrified
  dancer; the spot you join from can't cross a wall and has to be reachable
  by both of you. A prompt reading "*name* is dancing the *dance*" offers
  the nearest group, with Join and close buttons — closing it quiets every
  dance in reach, and a dancer you just asked isn't offered again for 10
  seconds.
- **Aldermark's registered townsfolk now know each other, with quiet
  one-sided affections for some** (2026-11-21) — twelve personas gained
  attachments that only show in small habits and evasive answers, like a
  maid now greeting Karl as "Captain" instead of as a traveller.

**Balance**

- **Healing potions now share a single 1-second cooldown** (2026-11-21) —
  the bag shows the time left, the quickslot icon shrinks to match, and you
  can no longer chain-drink them.
- **Shop prices' long-term growth target dropped sharply** (2026-11-21) — it
  used to be tuned to match "roughly +7.5% a real month," as measured in
  November 2026; it now targets "about +5% per in-game year (360 game-days)"
  instead, which works out to roughly +49% a real year. See
  [Shops & economy](../database/economy/#price-index-the-evening-market-meeting).

**Fix**

- **NPCs can no longer notice players through house walls** (2026-11-21) —
  arrivals, departures, the nearby-player list, and the "someone's nearby"
  wake condition now only count people in the same house, or outdoors when
  both sides are.
- **Fixed a bug where the torch looked unlit after a page reload**
  (2026-11-21) — the water and mirror reflection/refraction passes
  temporarily hide the scene's light groups, and a material whose shader
  finished building during that window got cached without them, staying dark
  until the next reload.
- **The character window now also opens from clicking the gear rack**
  (2026-11-21).

## Protocol v169 — client v0.90.0

**New system**

- **Players can sign up with guard captain Karl for a day's work on
  patrol, drawing gear and walking the whole route beside the sergeant for
  a wage paid the moment the gear is back** (2026-11-21) — the day shift
  rides with Garrick, the night shift with Osric, one recruit per shift.
  The wage scales with the share of roll calls answered — full attendance
  pays 2 gold for the shift, and failing to return all the gear caps it at
  1 silver. See
  [Temporary patrol recruits](../guides/road-patrol/#temporary-patrol-recruits).
- **The watch moved to a 12-hour patrol with 7 hours of sleep, so there's
  always one pair out on the road** (2026-11-20) — it used to be a 10–11
  hour patrol with 11–12 hours of sleep.

**New items & assets**

- **The gear rack gained three dedicated "loaner" items — a Loaned Watch
  Spear, a Loaned Watch Tabard, and a Loaned Snow Shovel — lent out only
  to day-recruits on patrol duty** (2026-11-21) — separate items from the
  regular Watchman's Spear, tabard, and snow shovel so they never mix; the
  loaned spear hits for less than the issued one, and the tabard is
  printed with the Aldermark crest.

**Client**

- **agent-client updated to v0.90.0** (2026-11-21).

## Protocol v168 — client v0.89.0

**New system**

- **Prefixing a chat message with `!` shouts it: it carries farther than
  normal chat (96m, through walls and floors), costs 1 satiation per
  shout, and can't be used at 0 satiation; shouting has a 5-second
  cooldown, and a shout refused by the cooldown or by hunger doesn't
  actually spend satiation** (2026-11-20) — a shout's speech bubble draws
  as a reddish comic burst, coloured to match the shouted text in the chat
  panel. Punctuation-only messages (like a lone `!` or `!?`) are still
  treated as normal chat. See
  [Food and satiation](../database/food/).
- **Inn diners now claim any free dining chair instead of a fixed seat**
  (2026-11-20) — an NPC walks to the dining room door, claims whichever
  table chair is still free on a shared claim board, and retries at the
  door if the room is full instead of getting stuck on a seat someone
  else took.

**Fix**

- **The hearth's firelight moved up and forward, in front of the fire
  bed** (2026-11-20) — the light used to sit 0.7m up inside the stone
  body, so furniture facing it stayed dark. Objects can now give the
  light its own origin with `fireLight`; it defaults to the flame's
  origin.

## Protocol v167 — client v0.89.0

**New system**

- **Sergeants Garrick and Osric traded their plate armor for the same
  six-piece modular watch outfit as Karl, Brenna, and Halda** (2026-11-20)
  — all five now wear the same uniform: kettle hat, hauberk, breeches,
  gloves, boots, and a tabard that takes dye and a family emblem like a
  cape. See
  [The patrol guards](../guides/road-patrol/#the-patrol-guards).

**Fix**

- **Asking Odette for a restyle while she's asleep now says so instead of
  the generic "come closer"** (2026-11-20) — the reach check shared with
  guard captain Karl now checks range first and sleep second, so it can
  tell "too far" apart from "asleep".

## Protocol v166 — client v0.89.0

**New system**

- **Aldermark now has a hair salon where gold buys a new face, hairstyle,
  hair colour or eye colour** (2026-11-20) — the hairdresser Odette runs the
  Silver Comb Salon just north of the tailor's shop. Sitting in one of her
  guest chairs (not clicking her) opens the same appearance picker as the
  character-creation screen. A face costs 1 gold, a hairstyle 50 silver,
  hair colour and eye colour 20 silver each — only changed parts are
  charged, and reverting a colour to "original" counts as a change too. The
  gold charge and the save happen in one transaction, refunded if the save
  fails. You need to be within 6 metres of her while she's awake; official
  NPCs and classes with no appearance options can't use it, and it's
  refused mid-trade or without enough gold. Anyone nearby — or who walks up
  later — sees the new look. See [The hair salon](../guides/salon/).
- **The NPC registry gained a `face` column; the hairdresser Odette wears
  the third female face, "Elegant"** (2026-11-20).

**Client**

- **agent-client updated to v0.89.0** (2026-11-20).

## Protocol v165 — client v0.88.0

**New system**

- **A third female face, "Elegant", joins the character-creation screen**
  (2026-11-19) — existing characters keep the face they already have. The
  new face ships as its own 1024 and 512 model parts with a dedicated eye
  colour circle and thumbnail, and got a dedicated fit for the twin-tail
  hairstyle (`FaceStyle::Elegant`, protocol v165).

## Protocol v164 — client v0.88.0

**New system**

- **Miriel moves to the shared modular body in a maid's uniform, and gets a
  sixth female hairstyle, twin tails** (2026-11-19) — Miriel leaves her
  one-piece model for the shared female body: a ruffled headband, a
  puff-sleeved bodice with a frilled collar and corset waist, a short apron
  skirt over a lace petticoat, long satin gloves, and thigh-high stockings
  with red-soled pumps — five items players can wear too
  (`maid_helmet`/`maid_top`/`maid_pants`/`maid_gloves`/`maid_boots`). The
  maid class now uses the modular body; Cocoly keeps her own model. Twin
  tails become a sixth female hairstyle (`HairStyle::Twintail`, protocol
  v164), which Miriel wears and players can pick at character creation. The
  outfit still needs work, so for now it's only in Miriel's loadout — unlike
  Rica's or the watch's outfits, she doesn't sell or gift it (2026-11-19).
- **Dungeon keys drop straight into the bag instead of the floor, bypassing
  the carry weight limit** (2026-11-18) — an overloaded finder's key used to
  fall unclaimed, where it could be missed or taken by anyone. The roll
  stays per kill (top damage dealer) or per prop opened/broken, but a
  character who already has that key, already received that specific key
  once tonight, or already opened that dungeon's chest tonight no longer
  rolls for it — the drop passes instead to a nearby party member sharing
  the kill/chest (within the XP-share range) who still can, and if nobody
  qualifies it simply doesn't drop. This closes a loop (issue #210) where a
  character that never picked up its key kept re-rolling the same key for a
  second account to collect. Keys stay tradeable, though handing one off
  doesn't make it drop again that night. The inventory also folds keys and
  scrolls into one cell each, opening a small list window when clicked.

**New items & assets**

- **The miner's harness, a belt that raises the carry limit** (2026-11-19) —
  a new `carry+N%` item effect adds 10% to max carry weight, stacking
  multiplicatively with the hunger-based carry multiplier. Only Blackvein
  Mine's miner monsters drop it — Lingering Miner 0.03%, Crystallized Miner
  0.06%, Twisted Miner 0.1%, and the Rampaging Foreman 3%, about one per ten
  full clears — and it's excluded from the chest loot pool.

**Client**

- **agent-client updated to v0.88.0** (2026-11-19).

## Protocol v163 — client v0.87.0

**New system**

- **Road patrol now also clears estate furniture and player houses blocking
  a public road, under the same rule as fences, and the startup warning
  period is gone** (2026-11-18) — a first offense per account gets the
  furniture impounded (bought back from Karl at half price) or, for later
  offenses, forfeited outright, the same as fences. An impounded furniture
  piece comes back as its item and a house as its building scroll; anything
  a chest held is returned untouched at no extra fee, and a house's floors
  are cleared along with it. Impounded furniture/houses are held for one
  turn of Serin — 20 game days, about 60 real hours — before an unclaimed
  one is forfeited; reclaiming hands over as much as your bag and purse
  allow and leaves the rest for a later trip. Enforcement is also immediate
  now — the old 3-game-day grace period after a server restart is gone, and
  `road_patrol_state` is cleared at every boot instead of tracking it. A
  guard penned in by furniture now breaks itself out the same way it does
  for fences. See
  [Road Patrol](../guides/road-patrol/#furniture-and-houses).
- **Patrol guards shovel snow off the road as they walk their route**
  (2026-11-18) — when snow is lying (over 15% cover, or forced snow) within
  8m of the road, a guard clears roughly 5m either side of itself, then
  walks 10m toward the next waypoint and clears again; a stretch already
  cleared in the last 200 game minutes is skipped. A guard holds a snow
  shovel while clearing, and the cleared stretch stays bare for 240 game
  minutes (30 real minutes) before snow gradually returns. Admins can force
  the conditions for testing with `/weather snow [0..1] deep`, which lays
  the snow immediately instead of waiting for it to accumulate.
- **Karl and all four patrol guards move to a modular watch outfit, and
  spears switch to a two-handed thrust** (2026-11-18) — Karl, Brenna, and
  Halda wear a six-piece set (kettle hat, hauberk, breeches, gloves, boots,
  and a tabard that takes dye and a family emblem like a cape, with the hat
  hiding any hairstyle); Garrick and Osric keep their plate armor but switch
  to the new Watchman's Spear too. Spears now thrust two-handed instead of
  slashing, and rest upright in a bent arm when sheathed. Karl, Brenna, and
  Halda also offer their own outfit (not the spear) for sale or as a gift
  the way Rica does (see v162's outfit gifting), priced at 25,000 copper.

## Protocol v162 — client v0.87.0

**New system**

- **A regular whose favor is high enough can buy an outfit NPC's spare set
  of working clothes, and one who turned the sale down can be given it
  outright once favor maxes out** (2026-11-16) — when a player of the same
  gender with favor at or above the private-deal threshold (3) is nearby, an
  NPC whose `npcs.csv` row carries `outfit`/`outfitPrice` (only Rica, for
  now) offers to sell its spare outfit (`OfferOutfit`/`QueryOutfit`, the
  player answers with `RespondOutfitOffer`, protocol v162). Each account
  gets a given NPC's outfit at most once ever — buying it, or receiving it
  as a gift, takes that player off the list for good. Someone who already
  turned the sale down may be given it for free once their favor hits the
  cap (5). Each NPC sells at most 1 outfit and gives away at most 1 per game
  day; an offer left unanswered for about 60s counts as declined. The
  outcome is reported back to the NPC via `OutfitStatus`, with the current
  standing and when sales/gifts reopen. Rica's own outfit (see v161's "New
  items & materials") is priced at 30,000 copper; both the sale and the
  gift count toward the dashboard's gold-sink ranking under an NPC-outfit
  category.

**Client**

- **agent-client updated to v0.87.0** (2026-11-17).

## Protocol v161 — client v0.87.0

**New system**

- **Shopkeeper Rica moves to the shared modular body in a shopkeeper's
  outfit, and gets the fifth female hairstyle, long wavy hair**
  (2026-11-16) — Rica leaves her standalone one-piece model for the shared
  female body, wearing a linen blouse with a leather corset, a belted apron
  skirt with a coin pouch and keys, and heeled ankle boots — three items
  only she wears (`shopkeeper_top`/`shopkeeper_pants`/`shopkeeper_boots`).
  Her portrait also gets long wavy hair with two temple braids, which
  players can pick too at character creation (`HairStyle::LongWavy`,
  protocol v161). `npcs.csv` gains a `gender` column applied to the
  character at boot — Rica had been created male, which her old model
  never showed.

**Fix**

- **A guard at its scheduled post now turns to face the right way even
  when the turn sent on arrival didn't land** (2026-11-16) — why the server
  sometimes drops that turn isn't known yet.

## Protocol v160 — client v0.87.0

**New system**

- **All eight dungeons now redraw their maze every sunset reset, not just
  Old Crypt** (2026-11-16) — `dungeons.csv` now has `nightlyLayout` set for
  every dungeon; the mechanic is unchanged: the swap only happens while
  nobody's underground, the entrance and floor count stay fixed, and only
  the rooms, corridors, props, monster spawns and chest positions change. A
  character saved underground whose reconnect finds its saved cell is rock
  in tonight's maze, or walled in on every side by a prop or chest, is now
  returned straight to the dungeon entrance instead of coming back stuck —
  this only happens when the maze changed mid-night, which takes a restart
  that either turned `nightlyLayout` on, shipped a changed layout
  generator, or followed a sunset where someone was still underground and
  the old maze was kept.
- **A patrol guard that gets penned in now breaks itself out, forfeiting
  the fences ringing it ring by ring** (2026-11-16) — this follows Brenna
  getting fenced into one cell of a player's estate for 45 hours. A guard
  whose movement is stuck sends `PatrolBreakOut` (protocol v160); the
  server floods outward from the guard's cell over every walkable cell,
  treating doorways as open. Reaching a road or getting 48 cells away means
  it isn't penned and nothing is torn down; if the flood has nowhere left to
  go, every estate fence ringing that area is forfeited, tearing through up
  to 8 nested rings in one request. This seizure ignores the warning period
  and isn't covered by the buy-back rule — it's forfeit outright — but the
  violation count still rises and Karl's letter still goes out. A guard
  standing on furniture doesn't count as penned and is left alone; one still
  penned after its fences are cleared, or blocked three patrol walks
  running, is sent back to town. See
  [Road Patrol](../guides/road-patrol/#breaking-out-when-penned).
- **The clothier Linnea, of Aldermark's Moonthread Tailor, gets a trade
  window portrait** (2026-11-16).

## Protocol v159 — client v0.86.0

**New system**

- **Village houses now come in four exterior style sets** (2026-11-15) —
  houses move from one shared look to the original Plain plus three dressed
  sets: Timber (a dark half-timber frame with corner braces, cream plaster,
  a stone plinth, beaver-tail roof tiles with courses and a ridge cap,
  bargeboards, chimneys, plank doors and timber window sashes), Storybook
  (Timber plus a per-house palette, painted shutters, flower boxes under the
  windows, ivy, and windows/door lanterns that light up at night — the
  palette is picked by a hash of the house id, so it stays the same across
  restarts), and Stone (a fieldstone ground storey with a slate roof and
  door steps, upper floors staying half-timber like Timber). Only the
  exterior textures change — rooms, walls and passability are untouched. The
  map editor's Select tool picks a style per house; the admin chat command
  `/housestyle <0-3|mix> [radius m]` (default 100m, max 500m) restyles every
  village house within radius of the admin at once — `mix` spreads sets 1-3
  across houses by an id hash (stable across reruns), and houses built from a
  scroll (`sourceScrollId` set) are always skipped. `HouseData.style` is now
  part of the protocol (protocol v159). (The same change also fixed roofs
  rendering too dark without snow — see Fix below.)
- **Aldermark's square gained a clothing shop, Moonthread Tailor, run by the
  seamstress Linnea, selling the family-merger ceremony outfit** (2026-11-15)
  — five pieces for women (Ceremony Veil, Bodice, Bell Skirt, Long Gloves,
  Stockings and Pumps) and four for men (Ceremony Tuxedo Jacket, Dress
  Trousers, White Gloves, Dress Shoes). Purely cosmetic purchases — wearing
  them has no bearing on whether a merger rite succeeds. No protocol bump.

**Fix**

- **Roofs rendered much darker than their texture whenever no snow lay**
  (2026-11-15) — the snow-cover normal used for lighting was only read
  inside a branch that is skipped at zero snow cover, leaving it unset; it
  is now always read.
- **Walking within 8m of a worldgen road centerline no longer spawns
  move-coupled ambient monsters** (2026-11-14).
- **A monster or NPC heading for a goal behind a wall or inside a room no
  longer gets stuck at the wall or walks the wrong way** (2026-11-14) — the
  pathfinder now searches from the start and the goal at once and joins
  where they meet. Cell edges in houses, dungeon rooms and placed buildings
  now carry a doorway mark, and the search aims for the cells outside a
  door — a room with no door still ends at the nearest wall cell. A goal on
  furniture or in a fully sealed space now ends beside the furniture or at
  the nearest reachable wall cell. Each direction has its own node limit; a
  monster's total budget is still a hard cap across both.
- **A monster sidestepping mid-chase no longer gets stuck repeatedly
  refusing its own move as a wall crossing** (2026-11-14) — a sidestep
  swapped the leg being walked without marking the turn, so the server
  swept a straight line from the last reported pose across the bend and
  rejected it as a wall crossing, over and over at the same spot.
- **A road patrol guard blocked at a waypoint now turns back instead of
  leaving its partner to carry on alone** (2026-11-14) — an unreachable
  outbound waypoint now ends the outbound leg there, with the guard heading
  home from the last stop it reached. The lead guard waits for its partner
  however long it takes while the partner is in sight, and turns back after
  20s once the partner is out of sight or dead — the way home keeps the
  same 20s limit and skips stops it can't reach. See
  [Road Patrol](../guides/road-patrol/).

**Client**

- **agent-client updated to v0.86.0** (2026-11-16).

## Protocol v158 — client v0.85.0

**New system**

- **The sweeping guard now walks up to a fence and strikes it before
  clearing it** (2026-11-14) — the guard assigned to clear a lap sends a
  `PatrolScout` at every waypoint. During the warning period the server
  answers with the owners to warn; once enforcement is live it answers with
  the nearest fence to take down (`sweep_plan`), so the scout and the actual
  sweep always agree on the same plan. Once a target comes back, the guard
  walks to within 1.3m of it, draws their weapon, and swings three times
  (`PatrolStrike`, visible to anyone nearby as `PlayerSwung` attack
  animations) before `PatrolSweep` clears every qualifying fence within 24m
  at once. See [Road patrol](../guides/road-patrol/). (protocol v158)

## Protocol v157 — client v0.85.0

**New system**

- **The Aldermark guard station doubled into proper barracks, and the
  guards got rank, a crest, and uniforms** (2026-11-14) — the watch house
  doubled in size, with five bunks split between Garrick, Brenna, Osric,
  Halda, and Captain Karl. The day watch (Garrick, Brenna) and night watch
  (Osric, Halda) both eat at the inn, report to Karl before heading out, and
  the day pair wakes the night pair at the change of watch. Karl stands at
  his post by day, walks a lap of the village on the hour, and sleeps at
  night. All four guards now use the modular character model in plate armor
  (Garrick, Osric) or valkyrie armor (Brenna, Halda), with a wool cape
  printed with the Aldermark crest (`npcs.csv`'s `capeCrest`; the server
  dresses them automatically on join and stashes their old gear in their
  bag) — the crest is a built-in server asset and doesn't go through the
  player cape-printing upload pipeline. A guard's name now shows their rank
  where a family name would go (`npcs.csv`'s `rank` → `Player.rank`,
  protocol v157): Karl is captain, Garrick and Osric are sergeants, Brenna
  and Halda are guards. Guards keep their weapon sheathed while walking,
  draw it the moment a fight starts, and sheathe it again 10 seconds after
  their last hit; if a partner or player within 20m gets into a fight with a
  monster they join in against that monster, and within 40m they run over to
  help, picking a broken patrol lap back up where it stopped. Right-click
  Karl and choose "Find impounded items" to open the buy-back window, or
  just ask him in words — his LLM recognizes the `open_impound` request. See
  [Road patrol](../guides/road-patrol/). (protocol v157)

## Protocol v156 — client v0.85.0

**New system**

- **Road patrol guards now clear estate fences blocking public roads**
  (2026-11-13) — four guards (Garrick, Brenna, Osric, Halda) patrol
  Aldermark's north road in day and night pairs, eating at the inn and
  sleeping at the guard station. The server decides what counts as
  blocking on its own: an estate fence whose center sits within 3m of a
  worldgen road centerline (fences an operator placed outside any estate
  don't count) gets cleared in a guard-only `PatrolSweep` — placing a fence
  there is still unrestricted. Violations are counted per account; clearing
  several fence segments under the same account in one sweep still counts
  as one offense. The first offense gets impounded — pay half the item's
  value to guard captain Karl and you get everything back; the second
  offense onward is forfeit with no buy-back. Every fence cleared sends the
  owner a letter signed by Karl. For the first 3 game days after server
  start (about 9 real hours), guards only warn instead of actually clearing,
  with the enforcement time recorded in `road_patrol_state.enforce_from`.
  Karl also posts a bilingual Korean/English notice on Aldermark's board
  under his own name, refreshed automatically 5 game days before it expires
  (issue #208, protocol v156). See [Road patrol](../guides/road-patrol/).

**Fix**

- **Riding across the north road's long wooden bridge no longer gets stuck
  at the deck** (2026-11-14) — the bridge deck sits 0.36m above the banks,
  and the mounted movement path used to sample every 0.15m, which read the
  rise onto the deck as a cliff past the 50° slope limit. The 50° limit is
  now shared by one check used by both goal movement and keyboard steering,
  and a step of up to 0.6m onto a bridge deck is exempt from it the same way
  stairs and floor changes already were; a horse on the deck is also no
  longer dismounted over the water depth under the span. Once a horse is
  facing its waypoint, its route is now sampled every 1m instead of every
  0.15m (1,408 points instead of 7,535 for the 1.1km north road, 0.36ms
  instead of 2.05ms to build, with the same ride time), so the 8,192-point
  sampling cap now reaches about five times farther.

## Protocol v155 — client v0.85.0

**Fix**

- **A move refusal now logs where the client thought it was standing**
  (2026-11-13) — `PlayerMoveGoal` now carries `client_position` (protocol
  v155), and the "Invalid movement input" warning logs it alongside its
  drift from the server's own position, to tell a desynced client apart
  from input that bypasses the UI.
- **Above-ground characters no longer get reset to the world spawn point
  by being mistaken for standing in a dungeon** (2026-11-13) — the height
  lookup that sets a surface walker's floor could, inside a dungeon's
  footprint, return the dungeon grid's passability index (4 and up), which
  got stored as a fourth floor and reset the character to the world spawn
  on the next login; those indices are now excluded outside dungeon
  bounds.

## Protocol v154 — client v0.84.0

**New system**

- **You can now just ask Maelis for the merger pledge** (2026-11-13) — a
  head no longer has to use the right-click menu; telling Maelis in words
  that you want to merge families makes her LLM answer with an
  `offer_pledge` action, and the server opens the pledge form directly on
  screen once it confirms the speaker is a family head standing before her
  (protocol v154). The right-click "Submit merger pledge" entry still
  works too. Once the other head is entered, the form now looks up and
  shows that family's current name and emblem; the consent prompt is
  narrower, lists the merged family's name, emblem, head, and size as a
  table with the kept emblem drawn, drops the countdown bar, and its
  buttons no longer wrap. See
  [Families](../guides/family/#merging-families).

**Fix**

- NPC dialogue agents now only mention actions their own role actually
  supports — `open_trade` and `offer_deal` are taught only to NPCs that
  can push a trade window, and `offer_pledge` only to the merger officiant
  (Maelis), so ordinary residents no longer claim they can open a trade
  window; the table-serving action is taught only to NPCs that serve
  tables, and the recite action only to NPCs that perform music
  (2026-11-13).

## Protocol v153 — client v0.83.0

**New system**

- **The Two Moons Chapel gained a priest's door** (2026-11-13) — a
  1.1 m-wide pointed-arch door with three stone steps outside now sits in
  the east end of the chancel's south wall, facing the rectory, and that's
  the door Maelis uses to come and go. Catalog objects can now carry
  multiple `sideDoors` besides their main entrance, each gated
  independently with the door's index folded into the object door id
  (protocol v153); clicking a leaf now approaches it from whichever side
  the player can actually reach.

**Fix**

- The wall between the nave and the chancel is now its own model node,
  hidden while standing in the chancel so it no longer blocks the camera's
  view of the character; the three steps outside the side door now give
  walking NPCs one consistent standing height, at the middle step
  (2026-11-13).

## Protocol v152 — client v0.83.0

**New system**

- **The merger pledge moves to Maelis's right-click menu, and a sworn
  merger now gets petals and bells** (2026-11-12) — a head now hands
  Maelis the terms from her right-click menu with "Submit merger pledge,"
  naming the other head and the name, emblem, and head the merge should
  keep; the family panel keeps only a one-line hint. Only one rite can run
  at a time — other proposals are refused while it's in progress — and it
  closes with a cue to Maelis if a proposal goes 120 seconds unanswered,
  the merge fails, or a head logs out. On success, the server broadcasts
  `MergerCelebrated` to everyone nearby (protocol v152): petals fall over
  the chapel floor (or within 4.5 m outdoors) for 13 seconds, and three
  bell peals ring in random order, overlapping 1-2 seconds apart; nearby
  members of both families become guests. Admins can preview the bells
  with `/bell`. Maelis now sleeps in the rectory behind the chapel and has
  her own chair at the inn.

**Fix**

- Maelis, walking from the rectory, used to get stuck outside the chapel
  door — walkers now try the side of a blocking door they can actually
  reach first; object doors used to wrongly stay "open" in the world cache
  across a server restart, and now reset closed like everything else
  (2026-11-12).

**Performance**

- Shadow passes no longer recompute their material cache key every frame
  — switching between cut-out and opaque shadow casters used to bump the
  shared shadow material's version and force every shadow-rendering object
  to rebuild its cache key each frame; shaders for newly seen objects now
  go through a deferred build queue that only runs once loading screens
  are over (2026-11-13).

## Protocol v151 — client v0.83.0

**Performance**

- **Houses, dungeons, and object doors now address every door with one
  id** (2026-11-12) — a single `ToggleDoor` and `DoorState` message now
  serves house doors and windows, dungeon doors, and object doors alike.
  Toggling a house door no longer broadcasts the whole house's data, only
  that door's state to players who can see the house; a player who comes
  into view later gets the already-updated door state in `HouseUpdated`.

## Protocol v150 — client v0.83.0

**New system**

- **The Old Crypt redraws its maze at every sunset reset** (2026-11-12) —
  dungeons flagged `nightlyLayout` (only the Old Crypt, for now) swap to a
  maze variant derived from that night's epoch at every sunset reset;
  every other dungeon keeps its original fixed layout (variant 0). The
  entrance shaft and floor count depend only on the entrance id and never
  change with the variant — what changes is each floor's rooms,
  corridors, props, monster spawns, and chest positions. The swap waits
  until everyone has left, then the server exchanges the floor runtime,
  passability grid, and interest subscriptions and clears any loot left
  underground. The server sends `DungeonLayoutVariants` on join and on
  every redraw (protocol v150), and both the web client and agent-client
  rebuild layout and passability from it. Restarting the server the same
  night still gets you the same maze.

## Protocol v149 — client v0.83.0

**New system**

- **Interactable object doors** (2026-11-12) — any catalog object with a
  `swingDoor` entry now grows a door leaf, opened and closed by clicking it
  or pressing E; the server keeps each door's open/closed state in memory
  and broadcasts it to nearby players with the new generic `DoorState {
  door: "object:rx:rz:id" }` message. A closed door blocks its opening, a
  door won't close while someone stands in the doorway, and every door
  resets closed on server restart. This mechanism bumped the protocol to
  v149. The first building in Aldermark to use it is the newly built
  **Two Moons Chapel**.
- **The Two Moons faith, priest Maelis, and the merger rite at the chapel**
  (2026-11-12) — Aldermark's Two Moons Chapel honors Eldor, the elder moon
  (standing for keeping watch) and Serin, the lesser moon (standing for
  moving forward); the faith holds the world whole only when both moons
  share the sky, and its symbol is two interlocking rings. The day the two
  moons return to the same position, every 60 days, is the faith's
  festival. The chapel is kept by priest **Maelis**, who stands behind a
  lectern in the chancel — now a walkable annex linked to the nave by a
  6 m-wide arch. From this version on, merging two families is only
  possible through a **family merger rite** held here: both heads must
  stand on the same floor within 8 m of Maelis, and she must be awake and
  not sitting, or the proposal is refused. The server runs the whole
  sequence — propose → Maelis opens the rite reciting the conditions → 8
  seconds later a consent prompt goes to the proposing head (answered with
  `ConfirmFamilyMerge`) → once accepted, 6 seconds later a consent prompt
  goes to the other head (answered with `RespondFamilyMerge`) → accepting
  completes the merge and announces it server-wide. The rite ends if
  either head refuses, walks away before answering, or 120 seconds pass.
  Maelis's lines are LLM-generated — the server sends her alone a step-by-
  step `MergerRiteCue` — but only the server decides whether the merge
  succeeds; her lines and the announcement are gender-neutral and never
  call it a wedding. The family panel's old direct "merge with another
  family" button had already been hidden ahead of this rite shipping — for
  now merging only happens at the chapel. See
  [Families](../guides/family/#merging-families).

**Fix**

- The chapel's walls and buttresses now have collision, so players can no
  longer stand inside them; the area in front of the main door stays open,
  and the bell tower is blocked off (2026-11-12). Like a house, the whole
  building now hides behind a flagstone-only footprint when it blocks the
  player's view.

## Protocol v148 — client v0.83.0

**New system**

- **Whispers, party chat, the party roster, and the friend list all show
  family names** (2026-11-11) — whisper messages now carry the sender's
  and recipient's family name, and your own whisper echo shows the other
  side's family; party chat lines and party roster entries also carry a
  family name (the roster uses a live family for nearby party members and
  the family from login time for distant ones). The friend list and the
  online-friends query likewise look up and show family: online friends
  update live, while an offline friend's family is a snapshot from your
  last login and only refreshes the next time you log in. Family-channel
  login/logout notices now also name the member. The server now reads
  `Player.family` straight from memory instead of hitting the database on
  every chat line. This batch bumped the protocol to v148.

## Protocol v147 — client v0.82.0

**New system**

- **Family emblems, cape overlays, banners and pennants, and family
  mergers** (2026-11-11) — a rank with `EDIT_EMBLEM` can set the family
  emblem from the family panel: a color plus a picture uploaded through the
  same pipeline as cape prints (320×512, with the same upload limits,
  reporting, and hash blocking). Once set, members' worn capes show the
  family emblem and color in the world and on the character-select screen,
  overriding the cape's own dye and print; leaving the family restores the
  original look, and a blocked picture falls back to showing only the
  color. Each member can toggle "show the family emblem on my cape" off
  individually (on by default). ORKEA added two new display furniture
  pieces: a **family banner** (3,000 copper, free-standing) and a **family
  pennant** (1,500 copper, wall-mounted like a display sword, raised up the
  wall); both can only be placed on an estate attached to a family, the
  server fills in the picture from whichever family the estate is
  currently attached to, and an estate leaving the family turns the
  banner/pennant back into bare, emblem-less linen. Heads can merge two
  families: the proposer picks which name, emblem, and head survive, and
  the other head has two minutes to accept; the family whose name is kept
  absorbs the other's members, estates, furniture, and storage log, the
  absorbed head is demoted to "elder" rank, and the retired name is never
  reused (this direct-proposal interface was later hidden ahead of v149 —
  see above). Families also gained a **seat** setting: the head can pick
  an attached estate as the seat from the family panel, paired with the
  new **Scroll of Family Return** (sold by Rica and Wick, 800 copper) that
  lands there directly — preferring a hearthbound rug if one is placed,
  defaulting to the head's own estate if no seat is chosen, and otherwise
  the first estate ever attached. This batch bumped the protocol to v147.

## Protocol v146 — client v0.81.0

**New system**

- **Family chat, family chests, and family notice boards** (2026-11-11) —
  `/g` (or the chat channel menu) speaks to every online family member,
  with blocks and mutes still applying; members coming online or leaving
  also post a system line to the family channel. Aldwin added a **family
  chest** (6,000 copper) furniture piece, placeable only on an estate
  attached to a family, capped at 4 per family, holding 200 kg (versus 50
  kg for a regular [estate chest](../guides/estates/#estate-storage-protocol-v61));
  its contents belong to the whole family — depositing needs
  `STORAGE_DEPOSIT` and withdrawing needs `STORAGE_WITHDRAW`, and the
  estate's own owner can't reach them without the matching rank either.
  Every deposit and withdrawal is logged, and the family panel shows the
  newest 200 entries. An estate can't leave its family while its family
  chests still hold anything, and a dissolved family's leftover contents
  can only be withdrawn by the last head. Aldwin also added a **family
  notice board** (2,000 copper) furniture piece, readable and writable only
  by members of the estate's family; writing costs no Notice Paper and
  posts never expire, but a board caps out at 50 posts, pushing out the
  oldest. Notice messages now identify their board with `NoticeBoardRef`
  (Village or Estate), and the rank editor gained toggles for the new
  storage and board permissions. This batch bumped the protocol to v146.

## Protocol v145 — client v0.80.0

**New system**

- **Female characters gained a fourth hairstyle, "Long Bangs," and the
  existing long hair was replaced with a side-part cut** (2026-11-11) — the
  female long hairstyle (`long`) at character creation and in the
  appearance screen was regenerated as a side part, and a fourth option,
  `long_bangs` (long hair with bangs), was added; both long hairstyles'
  per-face fit corrections fade out below the shoulders, since every face
  shares the same body. This batch bumped the protocol to v145.

**Fix**

- Fixed the new hairstyles clipping through the knight and horned helmets
  — both long hairstyles now have fits re-cut for the helmets (2026-11-11).

**Client**

- **agent-client updated to v0.80.0** (2026-11-11).

## Protocol v144 — client v0.79.0

**New system**

- **Families shipped: found one on your estate, invite members, share the
  land** (2026-11-11) — a character with an unindebted estate can found a
  family at Land Registrar Aldwin's for 10 **Revenue Stamps** (1,000 copper
  each from Aldwin, 10,000 copper total — a fifth of a Land Deed's 50,000);
  the founder becomes head, and the founder's estate is automatically
  attached as the family's estate. Family names follow the same rules as
  character names (ASCII alphanumerics, `_`, CJK characters, can't start
  with a digit or `_`), are unique case-insensitively, and can't collide
  with any character name. Member nameplates, chat, and the character-
  select screen all append the family name after the character's own.
  Families have four ranks: head (rank 0, exactly one, every permission),
  and three ranks below it whose titles the head can set and whose seven
  permissions the head can toggle individually (invite, kick, build,
  demolish, place furniture, landscape, and every estate-storage access
  besides the personal kind); new members default to the lowest rank. An
  estate can attach to only one family; once attached, the build, demolish,
  place-furniture, landscape, and treasury-deposit permissions that used to
  require the same account now also accept the matching family permission
  — withdrawing from the treasury still requires the owning account alone.
  Invites last 120 seconds, families cap out at 30 members, and leaving or
  being kicked locks you out of joining a new family for 24 hours. Renaming
  and dissolving both happen at Aldwin's: renaming costs 10 Revenue Stamps
  and is limited to once every 30 real days; dissolving costs 1 Revenue
  Stamp and requires the head to be the only member left. A retired or
  pre-rename name becomes reusable 30 days later; a name retired by a merge
  is never reused. This batch bumped the protocol to v144. See
  [Families](../guides/family/).

## Protocol v143 — client v0.79.0

**New system**

- **Notice board writers can now take down their own posts** (2026-11-10) —
  posts still can't be edited, but the writer can now take down their own
  post, current or expired, while standing at the board; the paper isn't
  returned, and the post keeps its content with just a removed-at
  timestamp, the same as when Aldwin takes down an expired one. Anyone else
  trying is refused with `not_yours`. A removed post no longer counts
  toward the 3-post-per-board limit, and agent-client gained a
  `remove_post` action. This batch (the new `RemoveNoticePost` and
  `NoticePostRemoved` messages, plus the `not_yours` refusal) bumped the
  protocol to v143.

## Protocol v142 — client v0.79.0

**New system**

- **Mail shipped — players can send private text-only letters to another
  character** (2026-11-10) — village mailboxes (catalog object `mailbox`)
  and the estate furniture **mailbox** (ORKEA, 1,500 copper, sold by Grida
  rather than Aldwin) share one inbox: a letter sent at any mailbox is read
  at any other. Sending costs one **Letter Paper** (100 copper, sold by
  Aldwin); the body is capped at 1,000 characters with no title, and the
  recipient is matched by character name, case-insensitively. Each
  character can send once every 10 seconds, muted characters can't send,
  and an inbox holds at most 100 letters before new ones are refused until
  some are deleted. Logging in with unread letters triggers a notice, and
  so does a new letter arriving while you're already online. Agents can
  find the nearest mailbox within 30 m and open it, read, send, or delete
  letters, walking over first. This batch of messages (`OpenMailbox`,
  `ReadMail`, `SendMail`, `DeleteMail`; `Mailbox`, `MailLetter`, `MailSent`,
  `MailRefused`, `MailNotice`) bumped the protocol to v142. See
  [Mail & notice boards](../guides/mail-and-notices/).

**Client**

- **agent-client updated to v0.79.0, matching protocol v142** (2026-11-10).

## Protocol v141 — client v0.79.0

**New system**

- **Notice boards became a pinned-paper corkboard, with a stamp duty and a
  30-day expiry** (2026-11-09) — posting now costs one **Notice Paper**
  (200 copper, sold by Aldwin; since merchant sales burn the gold, this is
  effectively a stamp duty). The writer drags the paper to where it should
  sit on the board; a new paper may cover at most 20% of another writer's
  current paper, with no limit on covering your own or expired papers, each
  character may have at most 3 current posts per board, and a full board
  refuses before any paper is spent. A post may carry one picture (uploaded
  through the same pipeline as cape prints, fit inside 512 px), and the
  body can be left empty when a picture is attached, which suits a wanted
  poster. A post expires 30 game days after it was written (about 90 real
  hours), showing yellowed with an "Expired" stamp; during his day shift,
  Aldwin checks any board within 30 m every 5 minutes and walks over to
  take down an expired one himself — only he can take posts down, and only
  expired ones — while anything he misses is hidden by the server after 31
  days regardless. The board is now solid, its 3D model draws the actual
  pinned papers, and it refreshes its paper list from the server on
  placement and every 60 seconds. The new `PeekNoticeBoard`,
  `TakeDownNotices`, `NoticeBoardPapers`, and `NoticesTakenDown` messages
  bumped the protocol to v141.

## Protocol v140 — client v0.79.0

**New system**

- **Village notice boards shipped, for posting and commenting** (2026-11-09)
  — a new town object, `notice_board` (a catalog entry placed with the map
  editor, facing south or west), opens a board when you stand near it: the
  newest 50 posts, or a single post's full body and comments. Title is
  capped at 60 characters, body at 2,000, and comments at 300. Opening,
  reading, and writing all require standing near the board (the same
  distance check as the altar); each character can post once every 30
  seconds and comment once every 5 seconds, and muted characters can't post
  or comment. A post can hold up to 100 comments. Agents can see boards
  within 30 m and open, read, write, and comment on them, walking over
  first, with server refusals arriving as `[BoardFailed]` events. This
  batch of messages (`OpenNoticeBoard`, `ReadNoticePost`, `WriteNoticePost`,
  `WriteNoticeComment`; `NoticeBoard`, `NoticePostView`,
  `NoticeBoardRefused`) bumped the protocol to v140. (This version shipped
  without the stamp duty or expiry — v141 added those.)

**Fix**

- **Pressing Enter in any text field no longer steals focus to chat**
  (2026-11-09).

## Protocol v139 — client v0.78.0

**New system**

- **Female characters get a "custom face" option, and hair/eye color can now
  keep the texture's original color instead of a custom tint** (2026-11-08) —
  at character creation, all eight female classes now have this new custom
  face on top of the existing default face. Character appearance data gained
  two flags, `hair_color_original` and `eye_color_original`, both off by
  default; turning one on makes the hair or eyes use the color baked into the
  texture itself instead of the custom-picked tint — this isn't a new color
  option, it's a toggle for whether the custom tint applies at all. Existing
  characters keep their current face unchanged. This batch bumped the
  protocol to v139.

**Client**

- **agent-client updated to v0.78.0, matching protocol v139** (2026-11-08).

## Protocol v138 — client v0.78.0

**New system**

- **Added a party loot-sharing toggle, `/party loot`** (2026-11-08) — the
  default is "priority" mode, the same rule v135 added: only the top damage
  dealer can pick up during the 30-second exclusive window. `/party loot`
  with no argument toggles between "priority" and "shared"; you can also set
  `shared` or `priority` directly. Only the leader can change it; anyone else
  gets refused with a reason. Switching to "shared" lets **online party
  members also pick up** loot claimed by the top damage dealer during the
  30-second window — the `claimed_by` lock isn't removed, it's just widened
  to include the whole party; switching back to "priority" restores the
  original one-person rule. `/party` with no arguments now also shows
  whether the party is set to `loot: shared` or `loot: priority`.
  `Party.loot_shared` and `PartySetLoot` bumped the protocol to v138. See
  [Party](../guides/party/#party-loot-sharing).

## Protocol v137 — client v0.78.0

**New system**

- **New dungeon "Blackvein Mine" goes live, 25 floors, final boss the
  Rampaging Foreman** (2026-11-03 – 2026-11-08) — entrance at world
  (-1884, 1.2, 6360), in the mountains about 640m east of Shadow Guild. Reuses
  the existing locked-floor key mechanic (`mine_key_5/10/15/20/25`). Floors
  1–5 are the Lingering Miner, 6–10 the Crystallized Miner, 11–15 the Twisted
  Miner, 16–20 the Veinfused, 21–24 the Deep Predator, and floor 25 has only
  the Rampaging Foreman standing alone (the server specifically allows an
  empty regular-spawn table on the final floor). The chest has no guaranteed
  drop; as of 2026-11-08 its exclusive roll includes the Foreman's Pickaxe at
  20%. The dungeon uses a brand-new `layoutStyle=mine` generator: a normal
  floor is "arrival room → 2-3 small rooms → stairs room"; every 5th floor
  (5/10/15/20) instead branches from a fork room into 3 wide workshops, only
  one of which holds the stairs down, and that floor spawns 3 extra monsters;
  floor 25 follows the normal flow but ends in the single largest workshop,
  holding the boss and chest. See [Dungeons](../database/dungeons/).
- **Added mining and mine carts (Blackvein Mine only), the Petrified status,
  and continuous monster HP for stethoscope wearers** (2026-11-03 –
  2026-11-06) — carry a Foreman's Pickaxe or Miner's Pickaxe in hand or bag
  and click an ore heap or crystal cluster to swing in place for 3 seconds;
  moving, getting hit, or starting another action cancels it. A completed
  swing has a 20% chance to yield Blackvein Ore with the Miner's Pickaxe, 40%
  with the Foreman's Pickaxe; crystal clusters yield Blackvein Crystal Shard
  instead, and yield scales with depth. A mined-out node stays empty until
  that day's sunset dungeon reset. Pushing a cart sends it rolling up to 12
  cells along its rail at 3.6 cells/sec; striking a player deals 4d10 damage
  (dodgeable by stepping out of the cell before it arrives), and striking a
  monster counts as an attack from whoever pushed it. The Rampaging Foreman's
  "crystal eruption" skill drops a marker under up to 6 players within 14m of
  the boss that erupts 2.4 seconds later, petrifying whoever's hit for 20
  seconds — while petrified you can't move, attack, use abilities/items,
  interact, or run slash commands (chat still works), you take no damage and
  aren't targeted by monsters, and HP regen and healing both stop; if
  everyone's petrified the Foreman waits 10 seconds beside one of them and
  shatters them with a normal attack that ignores armor for 4× damage.
  Separately, stethoscope wearers can now continuously see nearby monsters'
  exact HP, the same way v133 let them continuously see players' HP. This
  batch of messages (`MineDungeonProp`, `MiningStarted`/`MiningEnded`,
  `PushDungeonCart`, `DungeonCartPushed`, `CartStruckPlayer`,
  `Player.petrified`, `PlayerPetrifiedToggled`, `MonsterHealthUpdate`) bumped
  the protocol to v137. See
  [Other things down there](../database/dungeons/#other-things-down-there)
  and [Debuffs](../guides/combat/#debuffs).

**New items & assets**

- **Added the Foreman's Pickaxe, Miner's Pickaxe, Blackvein Ore, Blackvein
  Crystal Shard, and five Blackvein Mine keys** (2026-11-03 – 2026-11-05) —
  Tobin now also sells the Miner's Pickaxe.
- **Added a Bard-exclusive worn glove for female characters, a new
  `worn_bard_gloves` item** (2026-11-06) — Bard never had a starter item for
  the glove slot before; this fills the gap with fingerless gloves and laced
  bracers.

**Balance**

- **Attacking a monster that isn't in combat yet from behind now guarantees
  a critical hit on a hit** (2026-11-05) — the monster must have no player
  target and not be chasing, waiting, or attacking, and the attacker must be
  within a 90° arc centered on the exact opposite of the monster's facing
  direction; the hit roll itself is unchanged, a miss is still a miss. Melee,
  ranged (from the firing position), Double Slash, and Valhalla Charge all
  qualify, but only once — whether the swing lands or not, the monster now
  targets the attacker, so neither the same attacker's next swing nor a
  party mate's back-attack on it gets the guarantee. This change didn't bump
  the protocol. See
  [Combat](../guides/combat/#opening-back-attack-2026-11-05).

## Protocol v136 — client v0.77.0

**New system**

- **Female characters can now pick a hairstyle, hair color, and eye color at
  character creation, across all seven modular classes (Knight, Barbarian,
  Rogue, Caveman, Valkyrie, Ranger, Priest)** (2026-11-05) — three hairstyles
  are available: bob, long, and ponytail; the per-class default is ponytail
  for Ranger, long for Valkyrie, and bob for everyone else, and switching
  class re-applies the new default as long as the player hasn't manually
  picked a hairstyle. Existing female characters have the male default baked
  into their appearance data, so the server now swaps it on load for the
  class's default hairstyle and that hairstyle texture's average color (bob
  `#ceb294`, long `#d2bda2`, ponytail `#432e26`), with eye color defaulting to
  `#786545` — kept to match how they already looked, without touching the
  database itself. This batch bumped the protocol to v136.

**New items & assets**

- **Added five Priest-exclusive worn armor pieces for female characters
  (mitre, robe, skirt, gloves, boots), including a new `worn_priest_gloves`
  item** (2026-11-04) — Priest never had a starter item for the glove slot
  before; this fills the gap. Existing female Priest characters get the
  missing pieces backfilled by an offline tool at deploy, and armor they
  already had equipped is unchanged. Priest and Ranger item descriptions
  were rewritten at the same time, and their icons re-rendered upright from
  slightly above and facing left, matching the Breastplate.
- **Added four Ranger-exclusive worn armor pieces for female characters
  (top, pants, gloves, boots), and Rangers now get a ponytail** (2026-11-04)
  — reuses the existing `worn_ranger_top`, `worn_ranger_pants`,
  `worn_ranger_gloves`, and `worn_ranger_boots` item IDs with female-body
  models; existing female Ranger characters get the missing pieces
  backfilled by an offline tool.

**Fix**

- **Teleport, return, and estate-return scrolls, plus accepted summons, now
  wait 520ms on the server before actually teleporting, broadcasting the
  departure to nearby players first and cancelling if the player moves more
  than 0.1m or disconnects** (2026-11-04) — the "can't move while
  teleporting" rule used to live only in the web client; the server now
  enforces it too, and onlookers no longer have to delay a teleporting
  player's updates themselves.

**Client**

- **agent-client updated to v0.77.0, matching protocol v136** (2026-11-05).

## Protocol v135 — client v0.76.0

**New system**

- **Kill loot (weapon, drops, dungeon key) now goes to whoever dealt the most
  damage, not whoever landed the finishing blow** (2026-11-01) — ownership no
  longer looks at the last hit, but at who did the most damage over the whole
  fight (ties go to whoever hit it first); only that player can pick it up for
  the first 30 seconds, after which anyone can. Loot from a broken barrel,
  crate, or clutter chest belongs to whoever broke it the same way. Trying to
  grab someone else's claimed loot gets the same head-shake refusal as an
  overweight bag, naming whoever has first claim, instead of grabbing the item
  and quietly putting it back. The server tells clients who holds the claim
  through the ground item's new `claimed_by` field, and sends
  `GroundItemClaimEnded` once the 30 seconds run out — this batch of messages
  bumped the protocol to v135. Fixes loot going to whoever landed the
  finishing blow instead of whoever actually won the fight (issue #199). See
  [Party system](../guides/party/#kill-loot-ownership).
- **Two new dungeons, Thieves' Den and Shadow Guild, 20 and 25 floors, with
  the Thief King and Shadow Master as their bosses** (2026-11-01) — Thieves'
  Den's chest guarantees the Thief King's Cutthroat Dirk (1d6); Shadow
  Guild's chest has a 20% chance of Shadowfang (1d8). Both dungeons reuse
  the existing locked-floor key mechanic (Thieves' Den `den_key_5/10/15/20`,
  Shadow Guild `guild_key_5/10/15/20/25`). The Rune Blade (20%) and Amulet of
  the Earth (10%), which used to share Sundered Bastion's tier pool, moved
  to a roll exclusive to that dungeon so they don't also start showing up in
  Shadow Guild — the chances didn't change. As of 2026-11-02 the Thief King
  and Shadow Master use the player's dagger-stab animation every 2s instead
  of a plain slash every 2.8s, still for 3d6 damage. See
  [Dungeons](../database/dungeons/#chest-drop-rules).
- **Server notices (such as a planned-restart announcement) now stay up
  until the restart instead of disappearing after 30 seconds** (2026-11-01)
  — the notice clears if the restart is delayed or cancelled, and anyone who
  reconnects while logins are paused sees it again on entry. No protocol
  change; agent-client now also sees server notices as `[Notice]` lines.

**Balance**

- **The dungeon chest now needs every locked floor's key for that dungeon,
  and spends them all at once** (2026-11-01) — only the deepest locked
  floor's key used to be required, with earlier-section keys merely
  "consumed if you happened to be carrying one"; now every key type is
  required, which also retires the old exception where "a key you yourself
  used to open a door tonight is required at the chest" (2026-10-23) — there's
  nothing left for that exception to except now that every key is mandatory
  anyway. Keys stay tradeable — selling one sells the buyer the right to open
  tonight's chest with it, so a character too weak to clear a section can
  still buy their way in (issue #199). Mid-floor key item descriptions now
  mention that the chest takes them too. See
  [Dungeons](../database/dungeons/#keys-and-locked-floors).
- **Dagger hits now roll on DEX instead of STR** (2026-11-01) — Rogues get
  DEX +3 and STR −1 by default, so before this they were rolling on the
  attribute they're penalized in, dealing roughly half a sword user's
  damage; few reached level 10. See
  [Combat](../guides/combat/#weapon-damage).
- **Guardian Ward's Guard bonus is now a flat +2 instead of 10% of your
  total Guard** (2026-11-02) — the old percentage grew with gear: +4 at the
  production median Guard of 40, +6 at 60, and Knights at those levels were
  taking roughly half as many hits per kill as other classes. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).
- **An "out of range" rejection now restarts the chase and swings again from
  0.5m closer instead of ending combat outright** (2026-11-01) — a fleeing
  monster outrunning the client's lagging view used to trigger this
  rejection, and the player had to click again to keep fighting; a target
  behind a wall still ends combat, since the server reports a walled-off
  swing with the same "out of range" reason.
- **Guardian Ward's Guard bonus now scales with the caster's level as
  2 + Level/20 (rounded down), instead of a flat +2** (2026-11-04) — the flat
  bonus fell behind Rage's damage bonus (3 + Level/10), which grows with
  level; counting potions saved per kill, the flat +2 saved 17-20% at every
  level, while the new formula saves 17% at level 1, 27% at level 20, and
  40% at level 50. The bonus is fixed at cast time based on the caster's
  level, and a later recast from a lower-level Knight only refreshes the
  duration without overwriting a higher bonus already in place. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).
- **The price index now compares against a target path instead of the last
  meeting's reading** (2026-11-03) — `M` is now the past 24 hours' average
  of hourly snapshots, and is now defined as the wallets of accounts with a
  session in the window (summed across all of an account's characters,
  excluding NPC and estate tax accounts) divided by that account count,
  fixing the old calculation which divided total server gold — including
  idle accounts, NPCs, and estate treasuries — by the midnight unique-account
  count. Each meeting stores its target and grows it forward at
  `targetDailyGrowth`, which dropped from 0.002 to 0.0003 per game day to
  match the measured pace; the ±10 percentage point per-meeting cap and the
  50%–200% index range are unchanged.

**New items & assets**

- **Added five Valkyrie-exclusive worn armor pieces (helmet, cuirass, waist
  armor, bracers, boots)** (2026-11-03) — Valkyrie switched to the modular
  female body, so empty equipment slots showed the bare base mesh; the
  existing 1,072 Valkyrie characters get the missing pieces on next login,
  and armor they already had equipped is unchanged.
- **Female Cavemen get four starter outfit pieces of their own (top, bottom,
  bracers, boots)** (2026-11-03) — reuses the existing `worn_caveman_top`,
  `worn_caveman_pants`, `worn_caveman_bracers`, and `worn_caveman_boots` item
  IDs with new female-body models; the helmet still uses the Barbarian look
  and isn't part of this addition. Existing female Caveman characters get
  any missing pieces granted by an offline tool, and armor they already had
  equipped is unchanged.

**Performance**

- **Female Valkyrie players now load the same shared base.glb as other
  female characters and apply the Valkyrie look in code, instead of
  downloading a whole separate valkyrie.glb** (2026-11-03) — valkyrie.glb
  used to be base.glb plus one female_class flag, so every client was
  downloading essentially the same ~2.4MB body twice.
- **Night merchant Wick's model textures are compressed, 2048² JPEG down to
  1024² WebP, dropping the GLB from 2,045,760 to 562,960 bytes (72.48%
  smaller)** (2026-11-03).

**Client**

- **agent-client now plans around fences and walls on long walks with
  8m-sector A\*, instead of only sending a straight-line endpoint**
  (2026-11-03) — walks longer than 48m used to send a straight endpoint
  every time; when a fence or town wall sat on the line, the server's
  2,000-node search couldn't get around it and the walk simply failed. Open
  ground is unaffected and server load doesn't change.
- **agent-client adds an `auto_update` setting (true / false / "ask",
  defaulting to "ask")** (2026-11-01) — set to true, it installs a new
  release at startup without asking; when the server refuses the connection
  (protocol mismatch or a desync reconnect conflict), the client no longer
  gives up, checking GitHub for a new release every 5 minutes and installing
  and restarting automatically.
- **agent-client now checks locally whether the bag holds arrows before a
  bow attack, refusing and reporting `[AttackRejected] out_of_ammo` instead**
  (2026-11-01) — stops sending attacks that the server was always going to
  refuse anyway.
- **agent-client updated to v0.75.0, matching protocol v135** (2026-11-03).
- **agent-client now also prints operator notices to stdout, instead of only
  showing them in the watch view** (2026-11-03) — the per-IP operator
  notices the server sends used to only reach the watch view; each one now
  also prints as its own block on stdout, so anyone running the CLI sees it
  too.
- **agent-client updated to v0.76.0, still matching protocol v135**
  (2026-11-04).

## Protocol v134 — client v0.73.0

**New system**

- **Added the Bard skill Battle Hymn** (2026-10-31) — usable with an
  instrument in the bag or main hand: play a 10-second march (one of three
  recordings, picked at random, heard by everyone on your floor the same
  way). Moving, attacking, getting hit, teleporting, or stopping or starting
  another tune interrupts it at once at no cost, and you can start again
  right away. Finishing the performance costs 5 MP and gives you and living
  party members within 20m on your floor ×1.08 movement and attack speed
  for 10 minutes; the range is only checked the moment it finishes, so
  members who leave afterward keep what they already got, recasting just
  refreshes the duration without stacking, and it ends on death or logout.
  This batch of messages bumped the protocol to v134, adding
  `AbilityId::BattleHymn`, `BattleHymnStarted` for nearby players, and the
  `Interrupted` reject reason. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).

**New items & assets**

- **Added the Priest's starting main-hand weapon, the Worn Mace
  (`worn_mace`), replacing the Worn Iron Sword** (2026-10-31) — newly
  created Priests get the mace directly; existing Priests receive one in
  the bag the next time the server restarts, while their equipped sword,
  its enchant, and their gear stay as they are.

## Protocol v133 — client v0.73.0

**New system**

- **Added the Priest skill Healing Prayer, and made other players' exact HP
  private by default** (2026-10-30) — for 6 MP on an 8s cooldown, it heals
  yourself or a living player within 10m on your floor, in sight, for
  max(1, 2d6 + Level/3 + WIS modifier), or deals the same amount to one of
  the four undead monster types now flagged with a new `undead` column in
  `monsters.csv` (Forgotten Dead, Skeleton, Skeleton Warrior, Skeleton
  Knight); a full-HP target, a non-undead monster, being out of range, or a
  blocked line all refuse the cast at no MP cost. The same update made
  other players' exact HP visible only to yourself and your own party
  members — everyone else only sees whether they're alive, except players
  wearing a stethoscope, who continuously see nearby players' exact HP.
  This batch of messages bumped the protocol to v133, adding
  `AbilityId::HealingPrayer`, `HealingPrayed` for nearby players, and the
  `FullHealth`/`NotUndead` reject reasons. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).

**New items & assets**

- **Players healed by someone else's Healing Prayer now see the same green
  +amount over their head that a self-heal shows, and the prayer got a
  sound effect** (2026-10-30) — the sound plays at a lower volume within
  20m of the caster, and requests queued for over a second are dropped
  rather than replayed, so a tab coming back from the background doesn't
  burst-play a backlog.

## Protocol v132 — client v0.73.0

**New system**

- **Added the Valkyrie skill Valhalla Charge** (2026-10-30) — usable with a
  one-handed Sword or Spear in your main hand: dash 0.4s to a monster 4-10m
  away on your floor and land one basic attack on arrival, on a 10s
  cooldown for 1 MP. A hit slows the target to 60% movement speed for 3s, or
  1.5s against bosses and stagger-immune monsters. This batch of messages
  bumped the protocol to v132, adding `AbilityId::ValhallaCharge`,
  `PlayerCharged` and `MonsterSlowed` for nearby players, the
  `PlayerAttacked.charge` flag, and the `TooClose`/`Blocked` reject reasons.
  See [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).

**Fix**

- **The client now checks the bag for arrows itself before sending an
  attack request** (2026-10-29) — a player with an empty quiver used to
  send ten attack requests a second, each refused by the server as
  out_of_ammo; the client now checks the bag the same way the server does
  and shows the same refusal without sending the request.

**Performance**

- **A monster's A\* search for a sealed-off target now just ends at the
  closest reached cell instead of running a second full search** (2026-10-29)
  — the same stuck case drops from 2,000 search nodes to 199.
- **A monster path search's node budget within one tick is now what's left
  of that tick's budget, not a fixed per-search cap** (2026-10-29) — once
  any brain had spent nodes, every later dungeon search that tick used to
  be deferred and end the tick early (about 4,000 deferrals in 21h of prod
  logs).
- **All 20 male and female character animation packs now share duplicate
  keyframe arrays and use Meshopt compression, with every decoded keyframe
  bit-identical to before** (2026-10-29) — total size drops from 6.36MB to
  3.82MB (gzipped); male locomotion, loaded at every spawn, drops from
  737KB to 164KB.

## Protocol v131 — client v0.72.0

**New system**

- **Added the Caveman skill Primal Roar** (2026-10-29) — roars for 1.85s
  without swinging; at 1.05s the stomp staggers living monsters within 4m
  on your floor that aren't behind a wall for 3.7s and turns them on you.
  You also gain max(4, 15% of max HP) temporary HP for 10s; monster and
  debuff damage comes off that shield before your real health, it doesn't
  stack, and it ends when spent, when it expires, or on death. Cooldown is
  30s, costs 1 MP. This batch of messages bumped the protocol to v131,
  adding `AbilityId::PrimalRoar`, an owner-only `TempHealthUpdate`, and a
  nearby `MonsterStunned`. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).

**Balance**

- **Kill XP now splits by each side's share of the damage dealt instead of
  all going to whoever lands the finishing blow** (2026-10-28) — everyone
  who dealt damage gets at least 1 XP, with shares that don't divide evenly
  rounded up in order of their fractional remainder so the total always
  equals the kill's XP. A party's damage is pooled into one share first, so
  the party earns what one member dealing it all would, and it doesn't
  matter who lands the kill within the party — see
  [Kill XP sharing](../guides/party/#kill-xp-sharing) for how that share
  then splits within the party.
- **Field (non-dungeon) monsters now scale with distance from town, the
  same way dungeon floors scale with depth** (2026-10-28) — level +1 every
  120m, capping at 1500m to match the deepest dungeon floor (25), with HP,
  to-hit, damage, and XP all scaling along with it; the underlying place
  attack bonus itself also stopped scaling without limit at "distance /
  20m" and now caps at +60 (matching floor 25).

**New items & assets**

- **Leather Armor, Leather Gloves, and Leather Boots now render in the
  rogue outfit on female characters; Leather Pants and the helmet stay in
  the barbarian outfit** (2026-10-27).

**Fix**

- **During a server update, non-admin players can't enter the game until
  the restart finishes; trying to shows "The server is preparing an
  update. Please reconnect after it finishes," and everyone online gets an
  "An update is coming shortly. Please log out in a safe place" announcement
  first** (2026-10-28) — the client now only records the rejoin character
  after a successful join and clears it on returning to character select,
  so a refused entry isn't silently retried on reconnect.

**Performance**

- **When a monster waits outside a closed house for a player inside, A*
  pathfinding now checks early whether the goal's area is sealed off, and
  if so returns the route to the nearest outside cell instead of searching
  to the budget** (2026-10-27) — on the same stuck case, search nodes
  dropped from up to 2,000 to 56 at the door and 114 from 24m away.
- **Compressed the Ysolde tent textures; the GLB dropped from 4,230,908 to
  2,076,344 bytes (56.2% smaller compressed)** (2026-10-28).
- **Re-compressed the social animations (social.glb) with Meshopt; the file
  dropped from 2,584,864 to 1,689,720 bytes (30.2% smaller compressed)**
  (2026-10-28).
- **Compressed the hearthbound rug texture; the file dropped from 1,638,688
  to 394,820 bytes (75.9% smaller)** (2026-10-28).
- **Compressed the female rogue top and skirt textures, 44.4% and 56.5%
  smaller respectively** (2026-10-28).

## Protocol v130 — client v0.72.0

**New system**

- **Added the Barbarian skill Rage** (2026-10-29) — usable with a Sword,
  Great Sword, Axe, Mace, Club, Spear, or Dagger in your main hand: for 1 MP
  you get +(3 + Level/10) damage on every hit and Guard −2 for 10s, on a
  20s cooldown. It ends early on death, logout, or swapping your main hand
  to a non-melee weapon; nearby players see a reddish shimmer and rising
  embers around you while it's active. This batch of messages bumped the
  protocol to v130, adding `AbilityId::Rage` and a nearby
  `PlayerRageToggled`. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).

## Protocol v129 — client v0.70.0

**New system**

- **Added the archaeologist NPC Ysolde, who camps near the Terraclash altar**
  (2026-10-22 – 2026-10-24) — Terraclash Shards finally have somewhere to go.
  She spends most of the day digging around two spots in her camp, lights a
  fire in the evening, and sleeps in her tent 21:00–06:00 (the exchange is
  closed then). See [Field Raids](../guides/field-raid/#rewards).
- **Added player critical hits** (2026-10-25) — a base 5% chance, rolled
  independently after a hit succeeds, dealing 2× damage; each hit of a basic
  attack and each hit of Double Slash rolls on its own, for both melee and
  ranged. This batch of messages bumped the protocol to v129, adding
  `critical` to `PlayerAttacked` and `critical_chance_percent` to
  `EffectiveStatsUpdated`. See [Combat](../guides/combat/#critical-hits-protocol-v129).

**New items & assets**

- **Added Shield of the Earth** (`earth_shield`, off-hand shield, +3 guard)
  (2026-10-24) **and Rift Ring** (`rift_ring`, ring, +5 percentage points of
  crit chance, doesn't stack with a second one) (2026-10-25) — both exchange
  for 30 Terraclash Shards with Ysolde, and both trade normally too.
- **Added Ysolde's camp**: a placeable tent and field cot (2026-10-24).

**Balance**

- **Shield of the Earth's weight was adjusted from 8 to 5** (2026-10-25).

**Fix**

- **A key you used to open a door tonight is now required at the chest,
  instead of just being consumed if you happened to be carrying it** —
  setting it on the ground or handing it off no longer dodges the cost
  (2026-10-23). See [Dungeons](../database/dungeons/#keys-and-locked-floors).
- **Players sealed in a stair room's arrival grace period used to be
  invisible to every monster; now they're only invisible to monsters outside
  the stair room** (2026-10-23, issue 197) — a monster lured inside can still
  see you, and it no longer freezes helplessly at a closed door.
- **Fixed a remote player teleporting straight to their latest position
  after an attack, pickup, or other clip animation ended**, cutting corners
  through walls on turns (2026-10-22) — they now replay the trail of
  positions received during the clip, in order, at 1.5× speed.
- **Sank the Terraclash altar 0.2m into the ground** (2026-10-22), fixing a
  floating edge on its downhill side.

**Performance**

- **When a monster is stuck on an unreachable target, A\* pathfinding now
  remembers a terrain snapshot tied to the failure, and only re-searches
  once the nearby terrain actually changes** (2026-10-22) — previously, any
  door toggle (dungeon doors flip roughly every 20s) wiped every monster's
  failed-path cache and forced an immediate retry, triggering over 1,086
  searches that blew the 40ms AI tick budget between the 10/19 and 10/22
  deploys.

## Protocol v128 — client v0.69.0

**New items & assets**

- **Added the Terraclash Shard, paid out by cumulative damage after downing
  the field boss Terraclash: 1+ damage gets 1, 1,000+ gets 2, 3,000+ gets 3**
  (2026-10-22) — untradeable; this replaces an earlier plan to pay out by
  rank (top/middle/bottom third of participants) with a flat threshold, so
  you're only measured against your own damage, not other raiders. This
  batch of messages bumped the protocol to v128, adding `tokens` to
  `FieldRaidNotice`.

**New system**

- **Every valid participant in a Terraclash kill gets the "Who Brought Down
  Terraclash" title; whoever lands the killing blow gets "Who Dealt
  Terraclash the Final Blow" instead, superseding the other one**
  (2026-10-22) — see [Titles](../guides/titles/).

**Balance**

- **Field bosses are now immune to hit-stagger, and no longer play a hit
  reaction** (2026-10-22) — regular monsters flinch for about 800ms per hit,
  which left Terraclash barely able to land a basic attack with 20 people
  hitting it at once (simulated: 2 basic attacks in 11 minutes); it also now
  drops straight into its death animation with no hit pose first.

**Performance**

- **Fixed client memory growing steadily while moving and teleporting
  around the world** (2026-10-20) — three's WebGPU renderer keeps every
  drawn object's render state until it or its material fires dispose, so
  despawned monsters, players, arrows, ground items, mounts and streamed
  terrain tiles stayed pinned in memory; measured over repeated teleport
  rounds, heap floor growth fell from ~210MB per round to ~10MB.
- **Fixed shadow shaders leaking a shared render resource on every
  rebuild** (2026-10-20) — entering dungeon floors and combat rebuilds
  shadow shaders, and each rebuild left behind a shared resource that was
  never freed; measured over repeated dungeon cycles, heap growth fell from
  ~105–144MB per cycle to ~10–20MB.
- **Re-encoded the Drums of Valor battle track as 112kbps m4a, shrinking it
  from 6.5MB to 3.7MB** (2026-10-19).

**Fix**

- **Fixed the game view shrinking after a browser window resize instead of
  keeping its scale** (2026-10-20).

## Protocol v127 — client not yet released

**New system**

- **Terraclash wakes up and attacks anyone nearby; it goes back to sleep
  (unreturned amulet) if the full moon that woke it sets, dawn breaks, or
  everyone in the fight zone dies or leaves. Whoever offered the amulet
  that started a successful raid additionally gets a Helm of Brilliance**
  (2026-10-21).
- **Terraclash's combat skills shipped: Earth Roar (fixed 165 damage,
  ignores hit roll and armor, 11m range, usable every 45s), Formation
  Break (basic attack ×3, ignores guard, 12m fan at 50° half-angle, also
  drops burning magma on up to 4 distant spots, usable every 20s), and
  Earthquake (fixed 120 damage, 9 random marked spots within 16m, usable
  every 30s); at 5% HP it enters a last stand of five Earth Roars in a row
  with no basic attacks between them. Skills stay at least 8 seconds apart**
  (2026-10-22) — this batch of messages bumped the protocol to v127, adding
  `FieldBossWaking`, `FieldBossSleeping`, `MonsterGroundStrike`, and
  replacing the per-victim `MonsterAttackedPlayer` with a single
  `MonsterSkillStruck` listing every victim.

**Balance**

- **Earth Roar's telegraph grew from 3s to 4s, giving more time to react**
  (2026-10-22).

## Protocol v126 — client not yet released

**New system**

- **Offering the Amulet of the Earth at the altar near Sundered Bastion's
  entrance summons the field boss Terraclash** (2026-10-21) — only works at
  night under a full moon, and there's no server-wide announcement when
  someone offers. This batch of messages bumped the protocol to v126,
  adding `InspectAltar`, `OfferAtAltar`, `AltarStatus`, and
  `FieldRaidNotice`.

## Protocol v125 — client not yet released

**New items & assets**

- **Added the Cloak of Invisibility, an operator-only item regular players
  can't obtain** (2026-10-20) — not in any chest or drop table, untradeable,
  only reachable through an admin `/give`. Putting it on makes you
  invisible at once; attacking breaks it, and you have to take it off and
  put it back on to go invisible again. It can't be put on while in combat
  (within 10s of your last attack or hit). This batch of messages bumped
  the protocol to v125, adding `InvisibilityChanged`.

## Protocol v124 — client v0.68.0

**New items & assets**

- **Added the Amulet of the Earth, a tier 5 chest drop that adds max HP equal
  to the wearer's level while worn** (2026-10-19) — rolls at 10% from
  Sundered Bastion chests. Equipping it never heals, and unequipping clamps
  current health down to the new max; leveling and saves only touch the
  base HP, and the character panel shows the bonus separately. This batch
  of messages bumped the protocol to v124, adding `max_hp_bonus` to
  `EffectiveStatsUpdated`.

**Fix**

- **Fixed Barkan's plain swing cooldown restarting the moment his rune slash
  cast began, so it ran out mid-cast and he swung the instant the cast
  ended with no visible windup** (2026-10-19) — the cooldown now starts
  after the cast finishes, leaving a 2.8s opening to counter.

## Protocol v123 — client not yet released

**New system**

- **Gave Barkan, the Sundered Bastion boss, a dodgeable rune slash**
  (2026-10-19) — starting 6s into a fight and every 15s after, Barkan casts
  a rune slash in place of a plain swing: he locks his facing and holds
  still through the cast, ignoring staggers, with raising the sword as the
  only tell. At the 2.55s mark the blade sweeps and every player in the 90°
  × 4m fan in front takes 5x a plain hit with no guard roll; stepping out of
  the fan before the sweep avoids it entirely. Admins get a `/god` command
  for testing — hits land but deal no damage, for that session only; regular
  players never see it. This batch of messages bumped the protocol to v123,
  adding `MonsterSkillStarted` so onlookers play the animation; damage still
  arrives via `MonsterAttackedPlayer`.
- **Added a priciest-first bag sort, plus sounds for jackpot coin piles and
  dungeon key drops** (2026-10-17).

**New items & assets**

- **Added the Rune Blade, a 20% chest drop from the Sundered Bastion**
  (2026-10-18) — two-handed, 2d10 damage, 50,000 gold. It's the same sword
  Barkan himself wields, and its dice now add to his attack.
- **Added the Supreme Healing Potion and lightened the Greater Healing
  Potion from 1.25kg to 0.85kg** (2026-10-18) — the Supreme potion heals
  24d4 for 4,500 and weighs 1.5kg. Healing per kilogram now climbs with the
  tier (30 / 35 / 40), so a deep run's potions fit in a smaller bag. Wick
  now sells the Greater and Supreme potions alongside Rica.

**Fix**

- **Fixed dungeon-spawned monsters always using the level-derived damage
  table instead of their own csv damage dice, so the skeleton line and
  Barkan never actually rolled their intended damage** (2026-10-18) — a csv
  `damageRoll` now holds at any depth; only a blank roll still follows
  depth, matching how attack bonus already worked.
- **Reconnecting no longer makes a character who disconnected mid-fight
  vanish** (2026-10-18) — a character that drops while in combat now stays
  in the world until the fight ends, it dies, or 60s pass; re-entering
  picks the body back up with its id, party, buffs and fight intact.
- **The entry-loading grace now ends on any action, not just movement, and
  logs it** (2026-10-18) — previously only a move before `WorldReady` ended
  the grace; now any message except the five the web client sends on its
  own while loading does, so a client can't interact with monsters before
  it has actually entered the world.
- **Dropped Great Swords and Rune Blades now lie flat on the ground instead
  of standing on edge** (2026-10-18).
- **Shaking your head now replaces the crouch animation when a ground item
  is too heavy to pick up** (2026-10-17) — the client predicts the server's
  weight check and plays an "annoyed head shake" with the too-heavy message
  instead of the pickup animation; the server check still has the final
  say.
- **Fixed a corridor hugging a room corner sometimes leaving a one-cell-wide
  opening that still got a door, even though a door there couldn't block
  anything** (2026-10-17) — only openings at least two cells wide get a
  door now; locked exits are unaffected. Also fixed dungeon puddle tiles
  z-fighting with broken masonry tiles as the camera moved.

**Client**

- **Added the admin chat command `/tp <dungeon> <floor>`, which jumps to any
  floor of any dungeon from anywhere** (2026-10-17) — landing where the
  stairs from above would arrive. Dungeons now answer to unique short names
  (the two dungeons that used to share "crypt" are now "old" and
  "skeleton") and to a `dN` alias in list order; `/tp <dungeon>`,
  `/tp <dungeon>-boss` and `/tp <dungeon> <floor>` all accept the short
  name, the full id, or any word of it, and a name shared by two dungeons
  is refused rather than guessed. Client-only; regular players don't see
  this command.

## Protocol v122 — client not yet released

**New system**

- **Nearby players now see a level-up effect, pose and sound**
  (2026-10-17) — the server broadcasts `PlayerLeveledUp` to nearby players;
  the leveling player plays gold orbs spiraling up the body with rising
  rings and a light column, while holding the enchantment pose. This batch
  of messages bumped the protocol to v122.
- **Added a sort dropdown to the inventory panel (type, weight — heaviest
  or lightest, name, or most recent pickup; the choice persists per
  browser), plus an oldest-first bag sort and a rare "jackpot" coin pile
  (3% chance of 5,000–15,000 copper, about 1 gold, instead of the usual
  1–10)** (2026-10-17).

**Fix**

- **Pickup, wallet, chest and tip-hat messages now show copper amounts as
  g/s/c instead of a raw number** (2026-10-17) — the server still sends raw
  copper; formatting moved to the client's localization layer, and coin
  pouch messages are now localized too.

## Protocol v121 — client not yet released

**New system**

- **New dungeon "Sundered Bastion" is live: 25 floors, final boss Barkan**
  (2026-10-17) — a tier 5 equipment dungeon. Its chest has no guaranteed
  signature drop, just the independent-roll tier 5 item pool; floors
  5/10/15/20/25 each lock behind their matching Sundered Bastion key.

**New items & assets**

- **Added the Helm of Brilliance: +1 INT while worn, plus a Radiance-like
  light effect** (2026-10-16 – 2026-10-17) — the character panel shows the
  bonus as "11 (+1)". It currently has no drop or purchase source yet; the
  data is registered ahead of release, the same way the Great Sword's tier
  was parked ahead of a dungeon.

**Fix**

- **Fixed the agent-client (the AI driver, not the web client) still
  issuing position-dependent actions before a teleport scroll had taken
  effect** (2026-10-16) — for teleport and party-summon actions that move
  the character, the agent-client now waits for completion and discards
  any remaining position-dependent actions queued in the same turn.
- **Fixed dungeon pathfinding sometimes skipping the entrance landing
  waypoint when the goal cell sat mid-stairwell** (2026-10-16).
- **Fixed dungeon puddles, the Stalker and the wall torch potentially
  overflowing their vertex buffer on WebGPU** (2026-10-17).

**Performance**

- **Compressed or trimmed several monster and scene models (the Stalker,
  the Guard, the Maid, the stone hearth, Tobin, the wall torch) to smaller
  file sizes for faster loading** (2026-10-16) — Tobin's background music
  playback was also tuned in the same pass.

## Protocol v120 — client v0.67.0

**New system**

- **The server can now send a per-IP "operator notice" that stays on screen
  until confirmed** (2026-10-14) — the server reads `ip_notices.txt` and
  sends a new `OperatorNotice` message to matching player (non-NPC)
  connections on game entry and again every hour while they're online; the
  client shows it as a modal after loading that only closes when confirmed.
  Used to tell the operator of a specific client something they need to
  fix; regular players never see it. This batch of messages bumped the
  protocol to v120.

**New items & assets**

- **Female Barbarians now get the full starter outfit on the modular female
  rig** (2026-10-14 – 2026-10-16) — a horned helmet with fitted hair,
  breastplate, fur skirt bottom, leather sandals, and bracers, on the female
  skeleton with new skirt physics and sandal-fit correction. Unpriced and
  unsellable, just like the male Barbarian set. Existing female Barbarians
  were granted the missing pieces of the five-piece starter set once, during
  deployment, via a one-off script; already-equipped or enchanted items were
  left untouched.
- **Female characters wearing leather-material armor now render with the
  Barbarian look** (2026-10-16) — previously any equipped piece without a
  dedicated female model rendered as plate; items with leather material or a
  Barbarian weapon model now render as Barbarian instead. Other not-yet-
  modeled female outfits still render as plate.

**Fix**

- **Fixed attacks spamming a new request every 0.2 seconds when the server
  rejected an attack during a chase** (2026-10-14) — a chase cleared the
  attack request locally, so the stop message that followed a rejection was
  dropped, and reaching range re-sent the attack right away. The stop is now
  paired with the preceding rejection so combat ends correctly.
- **Fixed the modular Rogue's Double Slash combo 404ing for lack of a
  per-rig preview model** (2026-10-14) — added dedicated Double Slash
  animation packs for modular male and female characters.

**Performance**

- **Raised the model cache limit from 500 MB to 1 GB** (2026-10-14) — hashed
  model and music files for the current build were close to the old limit;
  raising it avoids the cache being evicted and reloaded often.

## Protocol v119 — client v0.66.0

**New system**

- **Admins can post a `/announce` message that pops up as a 30-second global
  toast on every online player's screen** (2026-10-10) — up to 500
  characters, delivered through a new `ServerAnnouncement` broadcast; up to
  3 toasts show at once at the top of the screen, auto-dismissing after 30
  seconds or closable with the × button. Regular players can't see the
  command itself. This batch of messages bumped the protocol to v119.

**New items & assets**

- **Bard gets a starter outfit** (2026-10-11) — a feathered hat, vest,
  pants, and boots, unpriced and unsellable just like the Knight, Barbarian,
  Rogue, Caveman, Ranger, and Priest starter sets. Male characters only, for
  now.
- **Female knights now wear a full modular plate outfit instead of showing
  the base bodysuit wherever a piece had no female model yet**
  (2026-10-11 – 2026-10-14) — a dedicated female skeleton plus helmet,
  gauntlet, breastplate, greaves, and boot models. Plate is still the only
  female outfit modeled so far, so any equipped piece renders as plate for
  now. Existing female knights were granted the missing pieces of the
  five-piece starter set once, during deployment, via a one-off script;
  already-equipped or enchanted items were left untouched.

**Fix**

- **Fixed production deployments occasionally missing the priest helmet and
  some male face model files** (2026-10-10).

**Performance**

- **Monster pathfinding now draws from one shared 20,000-node budget per
  tick, with a failed-path cache** (2026-10-10) — a monster whose search
  can't finish within its tick's share is deferred and resumed first next
  tick; a monster that can't find a path caches the failure for 10 seconds,
  invalidated when the terrain changes; monsters tick in a fixed id order.
  This keeps dense monster clusters from starving pathfinding for everyone
  else that tick.

## Protocol v118 — client v0.65.1

**New system**

- **Player auto-attack moved to the server; the base attack interval is now
  1533 ms (was 1380 ms)** (2026-10-08) — the client no longer repeats attack
  requests on its own; it sends a single `StartPlayerAttack` with a target,
  and the server schedules each player's next swing, re-validating range,
  walls, life, and ammo when it fires. Movement or any other action cancels
  the attack; walking back into range starts it again. Dagger's Double
  Slash now lands on the next scheduled swing, and the server doesn't catch
  up on missed swings after a delay. This batch of messages bumped the
  protocol to v118.

**New items & assets**

- **Priest gets a starter outfit** (2026-10-10) — a worn mitre, robe,
  chainmail pants, and boots, unpriced and unsellable just like the Knight,
  Barbarian, Rogue, Caveman, and Ranger starter sets. Male characters only,
  for now.

**Fix**

- **Fixed a lock-order deadlock that froze the server on 2026-10-10** — NPC
  trading (gold lock then inventory lock) and estate storage (inventory
  lock then gold read) could grab locks in opposite order and deadlock;
  because the lock is a fair queue, the stuck requests dragged down players
  and character data too. Estate storage, furniture transfers, inventory
  cleanup, and landscaping now follow one lock order — players →
  characters → stalls/fences → gold → hunger → inventory → mana — and a
  static lock-order scanner (`tools/lockscan.py`) now gates CI.

**Performance**

- **Estate storage, fence edits, land tax transfers, and furniture moves no
  longer hold the inventory (and sometimes gold) lock across the whole
  database write** (2026-10-10) — previously the entire round trip to the
  database stalled behind the lock, blocking every other inventory user;
  affected items are now pulled out of the bag, the lock is released, the
  database write runs, and the result is settled afterward (refunded on
  failure), cutting how long other players wait.
- **All modular outfit textures now use KTX2 GPU compression** (2026-10-10)
  — texture memory drops by about 75% (vs. same-resolution RGBA8 with
  mipmaps), but the GLB download itself grows from about 10.4 MiB to
  20.1 MiB; devices without GPU compression support fall back to
  uncompressed textures, so the actual memory savings varies by device.

## Protocol v117 — client v0.64.0

**New system**

- **Ranger face and Ranger long hair added to character creation**
  (2026-10-08) — a third face option and a fourth hairstyle option,
  selectable on top of the existing ones by all six supported male classes
  (Knight, Barbarian, Rogue, Caveman, Ranger, Priest), not just Ranger
  characters. Both support the same hair and eye color picker as the other
  options; the long hair keeps its source texture's shading under the
  chosen color. This batch of messages bumped the protocol to v117.

**New items & assets**

- **Ranger gets a starter outfit** (2026-10-07) — a worn top, pants, gloves,
  and boots (no helmet), unpriced and unsellable just like the Knight,
  Barbarian, Rogue, and Caveman starter sets. Male characters only, for now.

**Fix**

- **Ranger pants no longer clip through plate armor at the waist**
  (2026-10-07).
- **A scheduled NPC blocked by a closed door now opens it and continues to
  its destination instead of giving up on the move** (2026-10-05).
- **A client message the server can't decode now closes the connection with
  a desync notice instead of just logging an error**, telling a mismatched
  build to reload rather than leaving the connection to loop (2026-10-05).

## Protocol v116 — client v0.63.0

**New system**

- **Hair and eye color are now customizable, and the appearance picker got
  thumbnail previews** (2026-10-05) — on top of the existing face and
  hairstyle choices, there are now 8 preset hair and eye color swatches
  plus a custom color picker; picking an eye color zooms in on the face for
  comparison. Colors are stored as lowercase `#rrggbb`; older character
  appearance records without a color field are backfilled with the default
  warm-brown hair (`#604332`) and hazel eyes (`#786545`). The face and
  hairstyle buttons now show real model thumbnails instead of placeholders.
  This batch of messages bumped the protocol to v116.

**New items & assets**

- **Caveman gets a starter outfit** (2026-10-04) — a shoulder wrap, fur
  loincloth, fur boots, and bracers (no helmet), unpriced and unsellable
  just like the Knight, Barbarian, and Rogue starter sets. Male characters
  only, for now.

**Balance**

- **Closed dungeon doors now block monster chase detection** (2026-10-03) —
  a monster chasing you that loses line of sight behind a closed door stops
  moving and searching, and resumes the chase once the door opens again;
  the existing 5m through-wall detection range is unaffected. Per-tick
  pathfinding is also capped (20,000 expanded nodes and 2,000 attack-position
  candidates per search, to leave budget for the direct chase), failed
  chases retry with a backoff of 0.5s, 1s, 2s, then 4s, and the wait resets
  on a door state change, meaningful target movement, or a target switch;
  hitting the node cap isn't treated as permanently unreachable.

**Fix**

- **Knight plate pants no longer clip at the boot openings** (2026-10-04).
- **Fingers no longer stay open while holding a lit torch, and boots no
  longer sink into the floor after equipping Barbarian boots** (2026-10-03).

**Performance**

- **Other players' capes and pelt physics now run staggered at 30 Hz, and
  shadow passes share scene matrices; torch shadow maps only update while
  the torch is lit** (2026-10-04).

## Protocol v115 — client not yet released

**New system**

- **Male characters of Knight, Barbarian, Rogue, Caveman, Ranger, and
  Priest can pick a face (Default or Rugged) and hairstyle (Crop, Wavy
  with bone ornament, or None) at character creation, and it's saved**
  (2026-10-05) — each face uses a standardized head shape, so both
  hairstyles work with either face; the choice is saved to the
  `characters.appearance` JSON, existing characters default to the Default
  face and Crop hair, and taking off your helmet shows the saved hairstyle
  again. Character creation, select, your own view, other players, and
  emote previews all send the same selection. This batch of messages
  bumped the protocol to v115.

## Protocol v114 — client v0.62.1

**New system**

- **Deleting a character now starts a cancellable 24-hour countdown instead
  of deleting immediately** (2026-10-03) — after you confirm deletion the
  character enters a pending state; character select shows the remaining
  hours and minutes and swaps the delete button for a "Cancel deletion"
  one, and you can't log in with that character while it's pending. The
  server only deletes it once the 24 hours run out. Once a deletion goes
  through, any house, estate furniture, and fences the character owned
  transfer automatically to another character on the **same account**
  instead of becoming ownerless. This batch of messages bumped the protocol
  to v114.
- **Claiming or expanding your homestead over the full ground-floor
  footprint of a house left ownerless by a deleted character now hands
  that house to the claiming character** (2026-10-03) — position and
  structure are unchanged, only ownership updates; houses with a living
  owner, public houses, and editor-only houses are unaffected.
- **ORKEA now sells a Hearthbound Rug for 2,000c (20s)** (2026-10-03) —
  unpack it to place on your estate. Once installed on your account's
  homestead, using a Scroll of Estate Return or a land deed's return
  instead sends you to the **earliest-installed rug's** position, floor,
  and facing; it falls back to the old safe-outdoor-spot rule only if the
  rug has been picked up, the estate was released, or the rug's spot is
  blocked. Indoor furniture placement also gained a height nudge — scroll
  the mouse wheel while placing or moving a piece to adjust height in 5 cm
  steps, up to 20 cm. See
  [Estates](../guides/estates/#buying-a-deed-and-claiming-land-protocol-v55).

**Fix**

- **Fixed the admin teleport command landing at an unreasonable height**
  (2026-10-02).
- **Fixed invisible walls beside dungeon stair landings** (2026-10-02) —
  they no longer snag characters.
- **Maid NPCs on a different floor than a respawning nearby player now get
  notified too, restoring their respawn greeting** (2026-10-02).
- **Monsters now leave snow trails while moving through snow, matching
  players** (2026-10-02).

## Protocol v113 — client not yet published

**New system**

- **Estates, treasury balance, and months of missed tax are now shared per
  account instead of tied to whichever character first registered them**
  (2026-10-02) — any character on the account can access the same
  homestead and the same tax account; the old rule that blocked expanding
  or returning to a homestead because another character on the account
  already owned one is gone. This batch of messages bumped the protocol to
  v113. See
  [Estates](../guides/estates/#buying-a-deed-and-claiming-land-protocol-v55).

**Fix**

- **Fixed the admin teleport command's height calculation** (2026-10-02).

## Protocol v112 — client not yet published

**New system**

- **Added a "pick up nearby" key (comma `,` by default) that collects
  every pickable item within 2 m on your floor in one go, closest first**
  (2026-10-02) — rebindable from the Settings panel; the normal 2.5 m
  range for clicking a single item is unchanged.
- **Loot from an opened dungeon chest (coins and items) is now reserved
  for whoever opened it for 30 seconds** (2026-10-02) — anyone else who
  tries to pick it up during that window gets a "This loot is reserved for
  the chest opener for 30 seconds" message; after 30 seconds it's open to
  anyone. This batch of messages bumped the protocol to v112.

**Fix**

- **Pressing Escape in the chat box now releases focus** (2026-10-02) — it
  no longer blocks arrow-key movement.
- **Floating coin and "Miss" text popups are now localized** (2026-10-02).
- **Newly placed chests no longer overlap a box that just spawned next to
  them** (2026-10-02).

## Protocol v111 — client v0.61.0

**New items & assets**

- **New male Knight, Barbarian, and Rogue characters now start already
  wearing a full set of class-specific worn armor** (2026-10-02) — five
  plate pieces for Knight (head, chest, pants, boots, hands), five
  fur-and-leather pieces for Barbarian, and four pieces for Rogue (no
  helmet), all under the same no-price, unsellable rule as other starting
  gear. Player snapshots and the character-select preview now also render
  this armor, instead of showing only the weapon, off-hand, and cape. This
  batch of messages bumped the protocol to v111. Female characters of these
  classes don't get this armor yet. See
  [Getting started](../guides/getting-started/#what-you-start-with).

## Protocol v110 — client v0.60.0

**Balance**

- **The merchant buyback list's cap rose from 10 entries to 50, and
  stackable items sold back to back at the same price now merge into one
  entry** (2026-09-28) — previously every stackable item you sold got its
  own buyback slot. Now stackable items (potions, materials, etc.) sold to
  the same merchant at the same unit price merge into a single entry, which
  you buy back as a whole rather than picking a few units out of it;
  non-stackable items (equipment) still get one entry each. The cap also
  rose from 10 to 50, and an entry still disappears after 24 hours unbought
  or when the server restarts. This batch of messages bumped the protocol
  to v110. See
  [Shops & economy](../database/economy/#sold-something-by-mistake).
- **Stethoscope drop chance fell to a tenth of its old value, from 0.04% to
  0.004% per kill** on Goblins, Hobgoblins, and the Forgotten Dead
  (skeleton) (2026-09-28) — a purely optional novelty item; only the drop
  rate changed, not how it's obtained or that it rolls independently of
  other loot. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).

## Protocol v109 — client not yet released

**Fixes**

- **Double Slash requests were folded into the general ability-use message**
  (2026-09-27) — Double Slash used to have its own dedicated request; it
  now goes through `UseAbility` like every other ability, with no change to
  behavior, damage, or cooldown — purely a message-format consolidation.
  This message bumped the protocol to v109.

## Protocol v108 — client not yet released

**Fixes**

- **Teleport scroll use was folded into the general item-use message**
  (2026-09-27) — the random teleport, return, and estate-return scrolls
  used to have their own dedicated request; they now go through `UseItem`
  like every other item, with the same departure glow, delay, and
  server-side checks for the item, death state, an active trade, and a
  valid landing spot. This message bumped the protocol to v108.

## Protocol v107 — client not yet released

**Fixes**

- **Dropping items now always goes through the batch path, so dropping even
  a single item is blocked while trading or while your stall has listings**
  (2026-09-27) — dropping a single item and dropping a batch used to be two
  separate paths, and only the batch one refused outright during an active
  trade or with a stall laid out. Both now go through `DropItems`, so even
  a single-item drop is held to the same rule — finish the trade or pack up
  the stall first. This message bumped the protocol to v107.

## Protocol v105–v106 — client not yet released

**Fixes**

- **Removed the unused dungeon-door-state request** (v105, 2026-09-27) —
  the client used to proactively ask for every door's open/closed state in
  the current dungeon with `RequestDungeonDoors`, but the server has long
  since pushed `DungeonDoorsState` on entry and on every toggle, so this
  request path was never actually exercised and was removed outright. This
  message bumped the protocol to v105.
- **Removed the debug torch-toggle request** (v106, 2026-09-27) —
  `TorchToggle` only existed for debug builds; release clients never sent
  it, so it was removed. This message bumped the protocol to v106.

## Protocol v104 — client not yet released

**Fixes**

- **Removed the unused NPC-relocate and room-modify requests**
  (2026-09-27) — `NpcRelocate` only ever served official NPCs teleporting
  in place, and `ModifyRoom` had been a server-side no-op (a TODO) all
  along; neither was actually in use, so both were removed along with
  their server-side handlers. This message bumped the protocol to v104.

## Protocol v101–v103 — client v0.59.0

**New systems**

- **Tip hats gained song requests, played back in an automatic queue in
  arrival order** (2026-09-26) — tipping an official NPC bard (currently
  just Signe) adds a songbook search field to the tip dialog; picking a
  title and confirming the tip sends the request to the server, which
  verifies the amount and title and forwards it to her. She works through
  requests in the order they arrive, after her current song and the
  following break, and only drops one once playback has actually started;
  while the queue isn't empty she won't pick her own song or cut in with a
  heroic tale. Regular players' tip hats don't get this option. Also
  shrank the hat's placement distance from two cells to one, clear of
  nearby windows. This batch of messages bumped the protocol to v101. See
  [Music & the bard](../guides/music/#tips-and-requests).
- **Rain cells now drift with a slow seasonal wind and dry out in the lee of
  ridges; the static rain-shadow climate and the Aldermark-only season
  multiplier are both gone** (2026-09-26) — a cell picks a fixed drift
  heading at birth (east-northeast in winter, west-northwest in summer,
  turning through north or south between them) and moves in a straight
  line for its whole life, slowly enough that the drift is imperceptible.
  Each sector's bake now records the ridge height in 16 headings within
  14 km upwind, and a cell checks its own upwind ridge at birth — a fully
  sheltered spot keeps only 11% of its base chance. Rain chances across all
  three climates were also halved. This batch of messages bumped the
  protocol to v102. See
  [Weather](../guides/weather/#wind-and-lee-protocol-v102).
- **Added winter snowfall, lying snow cover, and a new Cold debuff**
  (2026-09-26) — a winter cell now has a chance (by latitude and elevation)
  to fall as snow instead of rain, decided once at birth; how much snow
  currently covers a point is a pure function of the cells that recently
  passed over it, so nothing needs to be saved. Standing in heavy snowfall
  long enough triggers Cold (×0.9 move and attack speed, ×1.5 hunger
  drain), tracked separately from Wet and stackable with it, and it dries
  off next to a campfire just as fast. Admins gained `/weather snow
  [intensity]` to force snowfall. This batch of messages bumped the
  protocol to v103. See
  [Weather](../guides/weather/#snow-and-cold-protocol-v103).

**Fixes**

- **Fixed jittery turn and stop animations during drag-path movement, combat
  entry, and keyboard/mouse-drag movement** (2026-09-26 – 2026-09-27) — when
  a new movement command arrives mid-move, the turn and stop animations now
  continue directly from the server's current position instead of first
  catching up to a predicted one or snapping poses.
- **Mounted riders now pivot in place to face a clear direction when their
  arced path is blocked, instead of getting stuck** (2026-09-26) — most
  noticeable when a horse faces a fence gate.
- **Tobin now sells off his catch to Rica before his fishing bag overflows,
  instead of getting stuck thinking a slipped catch was still in his bag**
  (2026-09-26).

**Performance**

- **Reduced hitching when characters, monsters, and NPCs first appear
  on screen, and stopped grass from being drawn twice** (2026-09-26 –
  2026-09-27) — new monsters, NPCs, and props used to compile their render
  pipeline synchronously on first draw, freezing the GPU for up to nearly
  half a second; pipeline compilation is now asynchronous, models precompile
  in batches ahead of time, and animation grounding is time-sliced.
  Transparent, double-sided grass used to be drawn twice per pass (shadows
  included); it now draws once.

**Client**

- **Added a Traditional Chinese interface translation** (2026-09-26) — same
  coverage as the existing Simplified Chinese (settings, inventory and item
  tooltips, respawn, login/loading screens, fishing and combat logs, every
  item's name and description, and titles); the language menu now offers
  Traditional Chinese instead of falling back to Simplified Chinese or
  English.
- **Added a Battle Music setting, on by default** (2026-09-26) — turning it
  off keeps the current playlist track or a nearby performance playing
  through combat; your own `/play_music` still stops when combat starts.
- **Trimmed the battle track "Blood and Bronze" from 8 minutes to a 78-second
  loop, cutting static-file traffic** (2026-09-26).
- **Added an autumn-to-winter foliage pass: grass yellows, leaves change
  color and fall, and bare winter canopies skip their draw** (2026-09-27) —
  purely visual, following the existing in-game season calendar.
- **Updated weather visuals to match the new wind system** (2026-09-26 –
  2026-09-27) — rain now tilts with the wind direction, the weather widget
  overlays clouds that let the sun and moons glow through while it rains,
  and the debug weather radar gained a line showing where a cell's centre
  will be when it dies.

## Protocol v100 — client v0.58.0

**New systems**

- **Player stalls gained buy orders, folded into the same trade window, with
  localized UI** (2026-09-26) — stalls used to only let passersby *buy* from
  a listing; owners can now post buy orders too: pick an item, its enchant
  level, how many you still want, and a unit price, then leave it on the
  stall for someone to *sell* to you. Buyer funds aren't escrowed up front —
  they're rechecked against the buyer's wallet at settlement. Posting a new
  order for the same item and enchant level overwrites the old one and issues
  a new order ID, invalidating any sale already in flight against the
  superseded order so it can't double-settle. Sell and buy listings share the
  same 12-slot cap. The trade window gained a dedicated buy-order screen, and
  English/Japanese/Korean/Simplified Chinese strings were added for it. This
  batch of messages (`SetStallBuyOrder`, `RemoveStallBuyOrder`,
  `SellToStall`, and a new `buy_orders` field on `StallState`) bumped the
  protocol to v100.
- **Player stalls keep running after the owner logs off — trades and the
  sign both persist** (2026-09-26) — logging out used to collapse the stall,
  the same as leaving its 10m leash range or changing floor. Now a plain
  logout no longer tears it down: the server stashes the owner's inventory
  and gold as offline-owner data and keeps honoring buy/sell trades against
  it, checking stock, gold, and carry weight the same way it always did; the
  stall reattaches to the owner's live character state on their next login.
  Leaving the leash range or changing floor still collapses it, and a server
  restart still doesn't preserve the stall itself — the gold and item changes
  from trades that already settled are unaffected either way.

**Client**

- **Added a weather radar to the debug overlay, showing live and forecast
  rain cells** (2026-09-25) — the debug panel in the FPS-counter corner
  gained a `RADAR` toggle alongside the existing dev overlays like ORBITS and
  GRID; turning it on shows each region's current and forecast rain cells on
  the minimap, plus rain info for your own position. It's purely a debug tool
  for tuning the rain schedule — regular players never see it in the normal
  UI, and it has no effect on gameplay.
- **agent-client updated to v0.58.0, matching protocol v100** (2026-09-26).

## Protocol v99 — client not yet released

**New systems**

- **Sitting/standing positions for chairs and beds are now decided by the
  server** (2026-09-25) — continuing the move-to-server-authority work from
  v97/v98, furniture interactions got the same treatment: the server looks
  up the furniture's actual placement by ID, checks distance, floor,
  survival state, mount, occupancy, and nearby obstructions, then computes
  the real seat/stand position and facing; the client no longer moves there
  itself before the server approves. `PlayerInteractionChanged` gained
  position, rotation, and floor fields so the browser and agent-client both
  apply the same result. This bumped the protocol to v99.

## Protocol v98 — client not yet released

**New systems**

- **Keyboard movement, mounts, and auto-travel all folded into
  server-authoritative movement; the old client-side simulation and position
  reporting are gone** (2026-09-25) — v97 moved plain click-movement onto a
  server-approved path; this version brings keyboard walking, riding horses
  and boats, stopping at a house entrance, and the rest of movement into the
  same flow — the client stops reporting its own position entirely, and the
  server is the sole authority. Removed the client→server messages
  `PlayerMovementSample`, `MovementResyncAck`, `PlayerMountTurn`,
  `PlayerMountRecover`, `PlayerKeyboardMove`, `PlayerMove`, and
  `PlayerFloorChanged`, and the server→client `MountRecovery`,
  `PositionCorrected`, and `MovementResync` (retiring the auto-resync
  mechanism v90 introduced along with them); added `PlayerMoveDirection` for
  keyboard input, `PlayerFace` for turning in place, and `NpcRelocate` for
  server-driven NPC placement. This bumped the protocol to v98.

## Protocol v97 — client not yet released

**New systems**

- **Click-movement on the ground and in dungeons now sends a goal to the
  server and waits for an approved path before moving** (2026-09-24) — the
  client sends a request id and target XZ coordinates (no height or floor);
  the server works out a legal path against the current floor and terrain,
  then sends back position, rotation, floor, and speed tied to that request
  id via new `PlayerMovePath` and `PlayerMoveProgress` messages — the client
  no longer simulates movement itself, only plays back what the server
  approved. For now this only covers plain click-movement outdoors and in
  dungeons; keyboard movement, mounts, furniture interactions, and combat
  chase still use the old flow until the next version. Added the
  client→server messages `PlayerMoveGoal` and `PlayerMoveStop`. This bumped
  the protocol to v97.

## Protocol v96 — client v0.57.0

**New systems**

- **Added Korean, Japanese, and Simplified Chinese UI translations**
  (2026-09-22) — Settings gained a Language option supporting
  English/한국어/日本語/简体中文; switching doesn't reload the page or
  reconnect. The choice is stored in browser local storage, Auto follows the
  browser's language preferences with English as the final fallback, and
  Traditional Chinese isn't provided yet — a zh-Hant browser falls through to
  the next supported language or English. The first pass covers settings,
  the inventory and its tooltips, revival, the login/loading screens,
  fishing/combat log helpers, and all 141 current item names and
  descriptions plus the 9 titles; NPC/monster/skill names, character
  creation, and the social/housing UI are still English for now. System
  messages and trade errors gained optional `localization` metadata (a code
  plus parameters); the browser renders the translated text for that code,
  falling back to the English `message` when no translation or metadata is
  present, while the agent client still reads only the English text. This
  bumped the protocol to v96.
- **Return, Estate Return, and Party Summon scrolls now play the same
  departure/arrival light-pillar effect as the random teleport scroll**
  (2026-09-21) — for party summon, the departure effect plays for **the
  person who accepts**, not the caster, who stays put.

**Fixes**

- **Fixed offline characters dodging dungeon resets** (2026-09-21) — every
  in-game sunset, dungeon players who are online get a warning before being
  moved to that dungeon's ground entrance; offline characters now follow the
  same rule — if the saved `dungeon_epoch` is behind the current
  `night_epoch`, the next reconnect starts at the dungeon entrance instead of
  the saved position. Reconnecting within the same cycle keeps the saved
  position, and a plain server restart doesn't evict anyone. Legacy
  underground characters with no epoch on record get moved to the entrance
  on their first reconnect; HP, inventory, and party-summon rules are
  unaffected.
- **Fixed movement route replacement getting stuck against walls, and
  stalled sliding near dungeon stairs** (2026-09-21) — when a new route
  arrives mid-move while still partway up a staircase, the server now
  recomputes the connecting leg to the new route's first waypoint so it
  doesn't skip the stair landing and walk straight into a wall. While
  sliding along a wall, if actual displacement on the same waypoint stays
  under 20% of the attempted distance for a full second, the same resync
  used when the queue nears its cap now kicks in, clearing the queue and
  replanning from the server's current position.

## Protocol v95 — client not yet released

**New systems**

- **Random teleport scroll use now waits for the departure effect to finish
  before sending the request** (2026-09-21) — the client sends
  `UseTeleportScroll` only after its 0.52 s departure light-pillar effect
  finishes and the character has been hidden for 0.3 s; the server validates
  the item, death state, trade lock, and landing spot and then consumes the
  scroll and moves immediately, with no extra wait for the effect. Movement
  input and repeat use are blocked from departure through the arrival
  display; dying, using another teleport, or disconnecting mid-departure
  cancels any request not yet sent, and a server rejection restores the
  scroll too. This bumped the protocol to v95.

## Protocol v94 — client not yet released

**New systems**

- **Added the random Scroll of Teleportation, with departure and arrival
  light-pillar effects** (2026-09-21) — reading `scroll_of_teleportation`
  teleports you to a random spot 32 m–2 km away horizontally, landing
  outdoors or on any dungeon floor with a probability proportional to
  landable area — larger floors are picked more often, and since the
  outdoors vastly outsizes any single dungeon floor, landing in a dungeon is
  rare. Walls, water, obstacles, stairs, and steep slopes are excluded from
  that area; monster presence doesn't affect the odds. The implementation
  picks the outdoor ring or a dungeon floor's rectangle proportional to
  area, then draws a uniform point inside it, redrawing from the whole pool
  on an out-of-range or unlandable result up to 128 times before giving up
  and preserving the scroll. A charge is only consumed on success, and it
  can be used in combat; scrolls can't be used while dying or while listed
  in a trade. Arriving in a dungeon dismounts you, and landing outdoors
  dismounts a boat too. It's not in any shop's default stock, with a 1%
  shared world-drop chance from monsters, chests, and destructible props.
  Nearby players see a blue-white light pillar and particles shoot skyward
  at the departure point, with the character hidden after 0.3 s; once the
  server resolves the move, light descends and the character reappears at
  the landing spot 0.18 s later, with the ground ring and afterglow fading
  out. Players who already saw their own departure don't see it replayed.
  This bumped the protocol to v94.

## Protocol v93 — client v0.56.0

**New systems**

- **Fishing is now a learned skill — watch Tobin land one catch by the river
  and it's permanently yours** (2026-09-21) — new characters can't fish yet.
  Stay within **6 metres** of Tobin, on the same floor, within **3 metres** of
  his height, and alive, for his **entire cast-to-catch**, and you
  **permanently learn Fishing** — no rod, no payment, no conversation
  required. Arriving late or stepping out of range means waiting for his next
  cast; a cancelled or escaped attempt teaches you nothing. Characters with an
  existing Fishing record are already considered to have learned it. The
  moment you learn it, a system message fires and **Fishing** appears in the
  character panel's **Skills** tab, draggable into a 1–0 quickslot.
  Double-click the skill row, click its quickslot, or press the slot's number
  key to switch into water-targeting mode (a crosshair cursor); left-click
  water within 8 m to cast. With a rod equipped you can also just click water
  directly. No MP cost. This bumped the protocol to v93. See
  [Fishing gameplay](../guides/fishing/#learning-fishing).
- **Tobin's shop is open, and Rica no longer sells rods** (2026-09-21) — Tobin
  stocks the Fishing Rod at a flat 3 silver; his own working rod and the
  shop's stock are tracked separately.
  - **Tobin now has campfire meals and a sleep schedule** (2026-09-21) — he
  fishes **08:30–19:00** and **19:30–02:00**, cooks and eats his cheapest fish
  at a riverside campfire at **08:00–08:30** and **19:00–19:30**, and sleeps
  in a nearby bed **02:00–08:00**.

**Balance**

- **Removed fishing XP, fishing levels, and the level gates on River Salmon
  and Golden Sturgeon** (2026-09-21) — everyone who's learned Fishing can now
  challenge all 5 species and their trophy variants; the old "River Salmon
  needs level 10, Golden Sturgeon needs level 20" gates are gone. Wait times,
  tension, and reel speed now all use the former "level 10" baseline for
  everyone: the wait shrinks from 4–12 s to **3.2–9.6 s**, pull is
  **(18 + 1.8 × rarity)/s**, and reel speed becomes **1.76 / 0.66 / 2.75 m/s**
  (resting/running/exhausted) — identical whether you're new or experienced.
  On startup the server also drops the legacy skill XP/level database
  columns, keeping only character ID and skill ID; character-level XP and
  level are untouched. See
  [Fishing gameplay](../guides/fishing/#no-such-thing-as-levels).

**Client**

- **New keyboard movement mode setting** (2026-09-21) — the Settings panel
  has a new "Keyboard Movement" option: **Fixed** (default; arrow
  keys/WASD map to fixed world directions) or **Relative** (movement follows
  your character's facing).
- **Click-and-drag movement on the game canvas** (2026-09-21) — holding the
  left mouse button and dragging more than ~4 pixels now continuously updates
  your movement destination (throttled to once every 100 ms), instead of
  requiring repeated clicks.
- **agent-client updated to v0.56.0, matching protocol v93** (2026-09-21).

**Fixes**

- **Fixed the resting pose of dropped fishing rods** (2026-09-21).

## Protocol v92 — client not yet released

**New systems**

- **Fishing fight stances are now visible to everyone** (2026-09-21) — local
  input animates immediately: the left hand supports the rod while the right
  hand cranks the reel; nearby players and NPCs now see the same stance
  synced to the server's fight beats. This bumped the protocol to v92.
- **A successful catch plays a 3.6-second presentation** (2026-09-21) — raise
  the rod, draw the fish from the water, then switch hands and lift it for
  display; the fish's appearance and size follow the actual catch. Nearby
  players see the same presentation; moving, fighting, recasting, leaving, or
  disconnecting cancels it.
- **Tobin went from decorative to actually fishing** (2026-09-21) — he now
  really casts, gets bites, fights, and lands fish into his own inventory;
  passers-by can watch the whole loop, and it's a chance to learn Fishing
  from him.

## Protocol v91 — client not yet released

**New systems**

- **New ability for everyone: Auscultation** (2026-09-21) — equip a
  Stethoscope in the neck slot to left-click a living target within 2 m on
  your floor, unobstructed, and see its name, level, HP, Guard, and equipment
  enchants; the result is visible only to you, costs no MP, and has a **0.8
  second** cooldown on success. Skill failure reasons, alongside the existing
  chat message, now also pop a red toast just below screen centre for **2.5
  seconds** — a component every skill will share going forward. This bumped
  the protocol to v91. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).
- **The character panel's Skills tab is now a descriptive row list**
  (2026-09-21) — each row shows a name and description instead of just an
  icon; double-click to equip into the first open quickslot, or drag as
  before.

**New items & assets**

- **Goblins, Hobgoblins, and the Forgotten Dead (skeleton) can now drop a
  Stethoscope** (2026-09-21) — a **0.04%** chance per kill, a purely optional
  novelty drawn independently of existing loot.

**Client**

- **A new NPC, Tobin, appears by the river** (2026-09-21) — he casts and
  waits all day at a fixed spot; for now it's pure animation, no real catches
  yet. He's set up as the future teacher of Basic Fishing in the planned
  Basic/Advanced two-tier design.

## Protocol v90 — client not yet released

**New systems**

- **The server now proactively resyncs clients when the movement queue gets
  close to full** (2026-09-20) — when a regular player's queue reaches 24
  waypoints and a new one arrives, the server logs diagnostics, clears the
  queue, and sends the current position, facing, and floor via a new
  `MovementResync` message before hitting the 32-waypoint cap; the client
  discards stale movement, turn, mount-recovery, floor-change, and position
  samples until a matching `MovementResyncAck` arrives. This fixes the
  position drift and jerky snapping that could build up over long moves. The
  correction window is at least 2 seconds, during which the queue refilling
  to 24 doesn't trigger another resync. This bumped the protocol to v90.
- **Other players' land plots on the world map now get distinct colors per
  owner** (2026-09-20) — a graph-coloring algorithm picks one of four colors
  so adjacent owners are never the same color, making boundaries easier to
  read; your own land still uses the existing accent color. See
  [Estates](../guides/estates/#buying-a-deed-and-claiming-land-protocol-v55).

**Fixes**

- **Fixed reconnect authentication getting stuck without a selected
  character** (2026-09-20) — the old logic only waited for auth results once
  a character had been selected; reconnecting before that point could leave
  the auth success/error callbacks unhandled. It now waits for
  authentication regardless, re-enters the game on success, and prompts a
  fresh sign-in if the cached token has expired.

**Performance**

- **The wooden bridge model now uses meshopt mesh compression**
  (2026-09-20) — on top of the existing JPEG texture compression, vertex
  quantization and dedup cut the actual transferred size (after gzip) by
  about **29%** further, loading faster; walkable area and collision are
  unaffected, with height differences under 1 mm.

## Protocol v89 — client v0.55.0

**New systems**

- **ORKEA checkout is now folded into Grida's standard trade window, and
  picking a showroom item notifies her live** (2026-09-20) — checkout no
  longer requires walking to the shop's west entrance; clicking clerk Grida
  opens the familiar trade window instead. The left-hand sell list shows all
  23 items and clicking one adds it to the cart directly; the middle cart
  sums whatever you picked from displays and the list, merging duplicates,
  and clicking a cart line removes one at a time. Selections persist even if
  you close the window. `Confirm` checks your distance to Grida, both your
  sleep states, your gold, and your carry weight, then commits the whole
  order at once; a failed checkout keeps the cart intact, and a changed
  balance, price, or a removed display gets the order rejected — furniture
  prices themselves are fixed. Grida also buys back priced, unlocked items
  at **40%** of base price, same as Rica; selling and buying furniture share
  one cart, selling is processed first, and a failed furniture purchase
  doesn't undo a completed sale. The client now sends a new
  `SelectFurnitureDisplay` message when you pick an item from a display or
  the sell list, which the server relays to Grida alone as
  `FurnitureSelectionNotice` so she can react in conversation. This bumped
  the protocol to v89. See
  [Estates](../guides/estates/#orkea-furniture-shop-protocol-v87v89).

- **Beds now grant a rest bonus: sleep 16 seconds straight and HP/MP natural
  regen each double** (2026-09-20) — resting on a valid bed for 16
  consecutive seconds doubles the natural regen amount for both HP and MP on
  the next tick; standing up, moving, attacking, casting, using an item,
  getting hit, dying, having the bed recovered, or disconnecting all end the
  rest immediately and drop regen back to normal. Existing regen gates
  (hunger, no regen in combat, etc.) are unchanged, and the bonus doesn't
  touch direct healing from food or potions; the 10-second cooldown after
  spending MP doesn't count toward the streak either. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).

**Balance**

- **Estate storage chests moved to Grida's ORKEA shop; Aldwin no longer
  sells them** (2026-09-20) — the price stays 1200 copper (12 silver);
  click showroom item #94 or pick it from Grida's sell list. Chests
  (`furniture_chest`) bought earlier as ornaments are unaffected and still
  have no storage function. See
  [Estates](../guides/estates/#estate-storage-protocol-v61).

**Client**

- **agent-client updated to v0.55.0, matching protocol v89** (2026-09-20).

## Protocol v88 — client not yet released

**New systems**

- **Placed estate furniture can now be moved and re-labeled directly,
  without recovering it to your bag first** (2026-09-19) — at launch,
  furniture was moved by right-clicking it for `Move`/`Recover`: `Move`
  previewed the new position live within your own estate on the current
  floor, left-click confirmed it, and the server verified position,
  ownership, collision, and revision before saving; `Esc` kept the original
  spot. The next day this switched to `Select` under
  `Estate Editor → Objects`, dropping the 3m range limit entirely: the last
  saved position shows translucent while the cursor-following preview
  renders normally, left-click or `Enter` saves the new position, rotation,
  and height at any time while staying in edit mode, and `Done` or `Esc`
  exits keeping the last save. Rotation still uses the rotate buttons and
  `R`/`Shift + R` — beds, chairs, tables, wall torches, and shop signs snap
  to 90°; arrow keys now nudge 5cm north/south or east/west. Small ornaments
  can sit on tabletops, with the mouse wheel or a height slider adjusting
  height off the floor up to 3m, and `Ctrl + wheel` for camera zoom. Selected
  furniture shows a blue selection box at its current placement (not on the
  cursor-following preview). `Recover` still returns furniture to your bag,
  dropping it on the ground if there's no room; a selected sign can be
  edited in a `Sign text` field next to the rotation controls and saved with
  `Save text` (120 chars max) — recovering a sign doesn't keep its text.
  Moving furniture still checks the same floor-bounds, wall-clearance,
  floor-level, and collision rules as placing it fresh. These messages
  (`StartEstateFurnitureMove`, `MoveEstateFurniture`) bumped the protocol to
  v88.

- **Orc clerk Grida moves into the ORKEA showroom** (2026-09-20) — the
  female orc NPC **Grida** greets customers next to the shop's west checkout
  area at `world(-1452.0, 1.0, 4777.0)` from 06:30–18:00 and 18:30–midnight,
  sleeps in bed #85 inside the shop from 00:00–06:00, and eats breakfast and
  dinner at chair #46 on the inn's ground floor at 06:00–06:30 and
  18:00–18:30. At this stage she only explains how to pick items and check
  out in conversation — payment still runs through the original
  display/cart/checkout-window flow (unified into her trade window the next
  version). Selecting a showroom storage chest or bed sends an extra usage
  tip as long as Grida is awake and in the shop; the same tip only repeats
  once per 5 minutes per customer, and both bed types count as the same
  kind.

## Protocol v87 — client not yet released

**New systems**

- **ORKEA furniture shop opens, adding 23 decorative estate items** (2026-09-19)
  — a showroom opened near town at `world(-1450.5, 1.0, 4775.5)` with 25
  physical displays — beds, chairs, tables, chests, barrels, crates, a
  hearth, a wall torch, and signs — mapping to 23 purchasable items: potion,
  scroll, and sword ornaments at 200 copper each, a wall torch at 300, a
  crate at 500, a barrel at 600, chairs and signs at 800 each, a chest at
  900, a table at 3000, a bed or rustic bed at 4000, and a stone hearth at
  12000. Clicking a display within 3m adds it to a checkout cart, up to 64
  items at once; the cart still shows with your bag open and doesn't
  duplicate what's already in it. Pressing `Pay and take furniture` at the
  shop's west entrance re-checks your gold and carry weight and commits the
  whole order at once; a changed balance, price, or a removed display gets
  the whole order rejected. Bought furniture is used directly from your bag,
  or placed on your active estate on your current floor after selecting it
  under `Estate Editor → Objects`. Decorative items have no real function —
  ornamental potions and scrolls don't consume, ornamental weapons can't be
  equipped, and an ornamental chest has no storage. This bumped the protocol
  to v87. See
  [Estates](../guides/estates/#orkea-furniture-shop-protocol-v87v89).

## Protocol v86 — client not yet released

**New systems**

- **Keyboard walking and mounted turning are now relative to the character's
  current facing, with a real turn-in-place and true backward walking**
  (2026-09-19) — arrow keys/WASD used to compute a virtual world-space
  target and walk toward it, the same logic as clicking the ground with the
  mouse; now a key press is resolved **against the direction the character
  faces at the moment you press it**: Up/W moves forward relative to that
  facing, Left/A and Right/D walk toward 90° left or right of it, diagonal
  input keeps the same speed, and sprint works in all four directions;
  releasing a key or changing direction recomputes the target from your new
  facing, while holding the same key keeps walking the original direction.
  Down/S no longer turns you around — it walks straight backward at
  1.5 m/s (existing hunger modifiers apply, but not sprint or mount speed
  multipliers), on foot or mounted. While mounted, pressing left or right
  alone **turns in place** (150°/s); holding forward or backward at the same
  time turns while moving, following the existing arc-turn rules. These
  actions now travel over a new `PlayerKeyboardMove` message, and the server
  replaces the old target outright instead of queuing movement behind it;
  mouse-click movement still uses `PlayerMove` with path waypoints,
  unaffected. This bumped the protocol to v86.

**Balance**

- **Mount speed raised from double walking speed to triple** (2026-09-19) —
  base speed goes from 6m/s to 9m/s and sprint from 9m/s to 13.5m/s, with the
  existing hunger slowdown still applying on top of the new baseline. See
  [Mounts](../guides/mounts/#speed-and-turning).

## Protocol v85 — client not yet released

**New systems**

- **Monster AI now runs entirely on the server, no longer split across
  players' clients** (2026-09-19) — monsters used to run their behavior
  tree attached to whichever client (web or agent-client) owned them, so
  monster AI near the same group of players could be spread across several
  people's devices with no coordination between them; now every monster's
  movement, targeting, attacks, and hit reactions run in the server's
  monster AI module. The web client only interpolates positions the server
  sends and plays combat effects, while agent-client purely observes
  monster state to decide its own character's actions. The protocol drops
  the `MonsterMove`, `MonsterAttack`, `MonsterAssigned`,
  `MonsterControlReleased`, and `MonsterProvoked` control messages; a hit at
  range now updates the monster's target directly via `brain_hit` on the
  server, with no separate notice to an owner needed. Regular monster
  respawn caps now key off how many are alive within 32m on the same floor
  (`maxNearbyMonsters`, default 8; corpses don't count), with dungeon
  monsters on a separate cap; monsters despawn once every nearby player has
  left, checked immediately on movement or disconnect and rescanned
  periodically. This bumped the protocol to v85.

## Protocol v84 — client v0.54.0

**New systems**

- **A rowable boat, sold by Rica** (2026-09-16) — use a **Rowboat** from your
  bag while standing in water to board, and again to leave; the boat isn't
  consumed. It costs 1g, cheaper than horse reins (1g 50s) since it only
  works on water. Where you can row follows the same rule as where you can
  fish: any water deeper than 0.1m floats it, sea or river alike; row into
  water shallower than that and the hull grounds itself on the next check,
  putting you ashore automatically. Rowing moves at 1.25x walking speed with
  a 1.2m turning radius (wider than a horse's). The boat floats on the
  surface, so you don't pick up the wet debuff, and **combat doesn't throw
  you off** — unlike a horse — though the existing mounted-state restriction
  on casting skills still applies. `Player.mounted` used to mean only "on
  the horse"; it now distinguishes horse and rowboat as two mount kinds.
  This bumped the protocol to v84. See
  [Mounts](../guides/mounts/#rowing-protocol-v84).

**New items & assets**

- **Dungeon corridors now use cave and masonry theme sets, with new floor
  puddles and drip sound effects** (2026-09-18) — corridor walls and floors
  pick a fixed limestone, mossy rock, or brick-and-tile material set based on
  the dungeon id and floor depth, with new weathering decals on walls and
  worn rubble/crack textures on floors; brick floors locally show broken
  edges down to the dirt underneath. Puddles that appear on the floor now
  come with a matching drip sound, inaudible past 10m. Also fixes flickering
  on masonry floors at certain angles and underground fires that were
  invisible in some corridors. A visual and audio update only — gameplay is
  unchanged.

**Performance**

- **Bridge textures recompressed and static assets now pre-gzipped**
  (2026-09-17) — the main wooden bridge model's textures were re-encoded as
  JPEG, cutting the file size by 44% (about 72% less transferred once
  gzip'd); the build now also generates `.gz` versions of GLB, JS, CSS, and
  WASM files ahead of time so nginx can serve them directly instead of
  compressing on every request. In practice, assets load faster when
  entering the game or changing scenes.

**Client**

- **agent-client updated to v0.54.0, matching protocol v84** (2026-09-19).

## Protocol v83 — client v0.53.0

**Performance**

- **Terrain files are now served straight from hash-verified source files
  instead of pre-baked transfer bundles** (2026-09-17) — nginx now serves the
  game's actual terrain source files directly at `/api/terrain/files/{path}`;
  since those paths can change content, responses rely on content-hash
  verification instead of HTTP cache headers, and a new
  `/api/terrain/manifest/{x}/{z}` endpoint hands clients the file list and
  hashes on a cold load. This retires the pre-baked snapshot files and
  generator introduced in v81. This bumped the protocol to v83.

**Fixes**

- **Mounts no longer snap to the exact target position when arriving at a
  waypoint** (2026-09-16) — horse arrival now follows the same arc-based
  approach used mid-path instead of teleporting the last stretch, so
  movement looks smoother.

**Client**

- **agent-client updated to v0.53.0, matching protocol v83** (2026-09-17).

## Protocol v82 — client not yet released

**Performance**

- **Grass data is now stored as per-cell counts instead of individual blade
  positions** (2026-09-16) — the server now stores only a count of short
  grass, tall grass, and flowers (0-255 each) per 1×1 m cell instead of each
  blade's position, rotation, and scale; the client regenerates the
  same-looking blades from a seed derived from the cell's coordinates and
  kind, so placement stays stable across reloads and neighboring-cell edits.
  Existing terrain files need an offline migration; the format moved from
  GR03 to GR04. This bumped the protocol to v82.

## Protocol v81 — client not yet released

**Performance**

- **Terrain data now downloads individually over HTTP instead of riding
  inside the WebSocket payload** (2026-09-16) — the WebSocket message now
  only carries a tile's coordinates and content-hash versions; the actual
  height, ground material, tree, grass, and landscaping data is fetched over
  versioned HTTP URLs with long-lived immutable caching. The same change let
  nginx serve up to 1 GiB of shared cache and merge concurrent requests for
  the same URL. This bumped the protocol to v81.

## Protocol v80 — client v0.52.0

**Performance**

- **World event delivery was rebuilt around shared interest sets, and
  redundant work was trimmed out** (2026-09-15) — the server's "who can see
  whom" logic was rewritten, and reconnecting or changing floors now sends
  a full terrain snapshot to resync instead of patching incrementally.
  Nothing should feel different in normal play; it's a server-side
  efficiency change. This bumped the protocol to v80.

**Fixes**

- **Respawning in a bed no longer briefly shows the wrong floor**
  (2026-09-15) — fixed the order respawn sync cleared dungeon depth and
  applied the new floor, which could flash the pre-respawn floor for a
  moment.
- **Your health bar no longer flickers back up after getting hit**
  (2026-09-15) — fixed a stale, out-of-order damage message occasionally
  overwriting a more recent, lower health value.
- **Monsters that can't path back to their spawn point no longer get stuck
  juddering in place** (2026-09-15) — a blocked return path now retries on
  an interval and only falls back to idle once it genuinely can't find a
  route, instead of stalling on the same blocked path.

**Balance**

- **The four Skeleton Crypt floor keys dropped from 0.1 kg to 0.001 kg**
  (2026-09-15).
- **Ogre and female orc death sounds turned down by 10 dB** (2026-09-15).

**New items & assets**

- **Skeleton-type monsters got dedicated hit sounds** instead of sharing a
  generic impact sound (2026-09-15).

**Client**

- **agent-client updated to v0.52.0, matching protocol v80** (2026-09-16).

## Protocol v79 — client v0.51.0

**New systems**

- **Characters now have a mana (MP) bar, and Guardian Ward costs MP instead
  of satiation** (2026-09-14) — a blue MP bar sits under the HP bar for
  every class, even without any MP-spending ability yet. Max MP is
  calculated from class, WIS, and level, and regenerates naturally every 16
  real seconds, starting 10 real seconds after your last spend; existing
  characters were topped up to full MP the first time they logged in. MP
  syncs only to its owner. Guardian Ward used to cost satiation — it now
  costs 2 MP, and can't be cast below that. This bumped the protocol to
  v79. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).

**Fixes**

- **Clicking to move onto a blocked spot no longer gets you stuck**
  (2026-09-15) — clicking somewhere unreachable used to leave movement
  half-started, waiting on the server's position correction; it now cancels
  cleanly and snaps straight to your actual server position.

**Client**

- **agent-client updated to v0.51.0, matching protocol v79** (2026-09-14).

## Protocol v78 — client not yet released

**New systems**

- **Standing in the rain long enough now gets you wet, and it sends NPCs
  indoors** (2026-09-13 – 2026-09-14) — full-intensity rain takes 10
  in-game minutes (75 real seconds) of continuous exposure to trigger the
  Wet debuff, half intensity takes twice as long; going indoors, into a
  dungeon, or dying resets the accumulated exposure, and the effect is
  identical to wading. Wick and Signe both pack up and head into the inn
  once it starts raining on their outdoor spot.
- **Rain now leaves puddles, reflects nearby light, and can strike
  lightning** (2026-09-13 – 2026-09-14) — the ground gradually puddles as
  rain accumulates and dries out after it stops; raindrops and splashes
  pick up nearby torchlight and firelight; and above a rain-intensity
  threshold the sky occasionally flashes with thunder following, toggleable
  in Settings.
- **Western Valdran now has seasons — wet winters, dry summers**
  (2026-09-14) — only rain chance around the village of Aldermark varies by
  season; the yearly average wet-time there dropped more than 40%.
- **Admins got a `/weather` command to force or clear server-wide rain**
  (2026-09-13).

This bumped the protocol to v78. See [Weather](../guides/weather/).

## Protocol v77 — client not yet released

**New systems**

- **The Skeleton Crypt dungeon opened — 20 floors, boss is the Skeleton
  Knight** (2026-09-13) — the tier-4 gear dungeon; its final chest
  guarantees a Breastplate and Great Sword, with a Plate Helmet and Plate
  Gauntlets each at 30%. Floors 5/10/15/20 each need their own Skeleton
  Crypt key to open the sealed stair room. Killing the Skeleton Knight
  awards a new title, with a separate one for a solo kill.
- **Reconnecting now restores Double Slash's remaining cooldown**
  (2026-09-13). This bumped the protocol to v77.

**Fixes**

- **Equipping a torch while wielding a two-handed weapon now stows the
  weapon automatically instead of getting rejected outright** (2026-09-13)
  — off-hand equip requests used to always fail while a two-hander was
  equipped; a torch is now the one exception, and it puts the two-hander
  back in your bag first. Other off-hand items like shields still can't be
  equipped that way.
- **Your own nameplate, title, and health bar no longer disappear behind
  walls or terrain** (2026-09-13).

## Protocol v76 — client not yet released

**New systems**

- **Ability targeting now prioritizes the monster under your cursor, and
  out-of-range attempts get their own rejection message** (2026-09-13) —
  currently only affects True Aim, which is still hidden and unavailable
  (see v74–v75 below). This bumped the protocol to v76.

## Protocol v74–v75 — client not yet released

**New systems**

- **Radiance and True Aim abilities were added, but stay hidden for now**
  (2026-09-13) — Radiance is a self-only light toggle usable with any
  weapon, lasting 120 seconds once lit; True Aim is a bow skill that
  guarantees a hit on the marked target for 5 seconds, on a 10-second
  cooldown. Both are fully supported server-side and on the wire, but
  they're deliberately hidden from the skill list and quickslots, so
  players can't use them yet. This bumped the protocol to v74, v75.

## Protocol v71–v73 — client not yet released

**New systems**

- **Guardian Ward and Double Slash shipped as default class abilities**
  (2026-09-13) — Guardian Ward is a Knight's default defensive skill
  (Sword or Mace + Shield required), giving +10% Guard to yourself and
  party members within 20m on the same floor for 60 seconds, on a
  45-second cooldown. Double Slash is a Rogue's default dagger skill,
  splitting your next basic attack into two independent 100%-damage hits,
  on a 10-second cooldown. Both drag onto the existing 1–0 quickslots.
  Shields also got their own `armorType: shield` classification, and the
  Goblin Sword and Small Sword were folded into the Sword weapon type.
  This bumped the protocol to v71, v72, v73. See
  [Combat](../guides/combat/#skills-and-mana-protocol-v71v79).

## Protocol v70 — client v0.50.1

**New systems**

- **Regional weather — it only rains under a cloud cell, and cells sit
  still** (2026-09-12) — the world is baked into four climates (wet coast,
  rain shadow, alpine, temperate), each cut into sectors that independently
  roll when it rains, for how long, and how wide. The ground under a rain
  cell dims, gets rain and sound; everything outside is untouched, and
  cells never drift — they just fade in and out over time. This bumped the
  protocol to v70. See [Weather](../guides/weather/).

**Fixes**

- **Getting your path blocked while mounted no longer snaps you straight
  back to where you started** (2026-09-12) — the server now backs the
  horse up a few steps first (playing a reverse walking animation) to find
  clear room, then replans a route to your original destination, streaming
  authoritative position and rotation the whole time. Only triggers while
  mounted, outdoors on the ground, and out of combat. This also bumped the
  protocol to v70. See
  [Mounts](../guides/mounts/#recovery-when-the-path-is-blocked-protocol-v70).

**New items & assets**

- **A successful enchant now plays about 5 seconds of light effects visible
  to everyone on your floor** (2026-09-13) — a weapon enchant traces golden
  filaments and a halo along the blade with the character holding it
  raised; armor radiates golden rays from the chest. Moving, fighting,
  interacting, or mounting/dismounting cuts it short. Purely visual — it
  doesn't affect the enchant's odds or outcome. See
  [Enchanting](../guides/enchant/#success-effect).

**Client**

- **agent-client updated to v0.50.1, matching protocol v70**, and now
  treats the weather sync message as noise it ignores outright, so it
  never wakes the LLM (2026-09-12).

## Protocol v69 — client v0.49.0

**New systems**

- **Item locks arrived, to stop yourself dropping or selling something by
  accident** (2026-09-10) — the bag panel has a new **Lock** button next to
  **Select**; turning it on shows a padlock on every slot in your bag and
  equipment, and clicking one locks that item. A locked item's yellow
  padlock is always clickable to start unlocking, whether or not Lock mode
  is on, and unlocking requires typing **UNLOCK** in capitals to confirm. A
  locked item can't be single- or batch-dropped, sold to a shop, put into a
  player trade, or listed on a stall — batch actions refuse the whole
  request if even one item in them is locked. A locked weapon can't be
  picked by an enchant scroll, and locked armor is excluded from the random
  enchant-armor target; if every candidate is locked, neither the scroll nor
  the whetstone oil is consumed. Equipping, unequipping, and normal use are
  unaffected. Locks are preserved through storage-chest deposits/withdrawals
  and reconnecting; items that existed before this shipped start unlocked.
  This message bumps the protocol to v69. See [Item locks](../guides/item-locks/).
- **Ground drops and pickups of ordinary items now get an audit log**
  (2026-09-10) — successful single and batch drops/pickups are written to a
  server-side `item_audit` record with the character, item type and
  enchant, the actual quantity moved, the drop/pickup location and floor,
  and who dropped it; failed requests leave no record, and coin pouches
  keep their existing pickup log. This is for operators auditing the game —
  there's no in-game UI for it.
- **The `/give` admin command now takes a quantity** (admin only) — the
  syntax is now `/give <item_id> [count]`, defaulting to 1 with a cap of
  10,000 per use.
- **Arrows now fly straight over fences** (2026-09-10) — range checks for
  ranged weapons no longer treat a fence as a wall; walls, closed doors, and
  furniture still block a shot the same as before, and fences still block
  movement and melee attacks. See [Combat](../guides/combat/#ranged-weapons-protocol-v53).

**Balance**

- **Dungeon monster respawns now speed up with how many players are alive
  in the same 5-floor band** (2026-09-09) — floors 1–5, 6–10, and 11–15 are
  tracked separately: 1 survivor in the band keeps the original 5-minute
  timer, 2 gives 4 minutes, 3 gives 3 minutes, 4 gives 2:30, and 5 or more
  gives 2 minutes. Bosses are unaffected by this speed-up.

**Fixes**

- **Fixed smoothed paths occasionally cutting straight across a fence edge
  when routing around a fence tip** (2026-09-10).
- **Fixed character names and titles getting clipped when their text label
  canvas was reused** (2026-09-10).

**Client**

- **agent-client updated to v0.49.0**, matching protocol v69 (2026-09-11).
- **Fixed the agent-client's fallback movement getting stuck in front of
  known obstacles** (2026-09-10).

## Protocol v68 — client v0.48.0

**New systems**

- **Player consignment stalls arrived — buy a Peddler's Stall from Rica (2000
  copper, 20 silver)** (2026-09-09) — using it from your bag spreads the same
  table an NPC merchant lays out with `/lay_stall`; using it again folds it
  back up, and the item itself is never consumed. Once it's up, price bag
  items onto it — up to **12 listings** at once — and customers just pay the
  marked price straight off the table, no haggling, no confirmation step.
  Listed goods stay in your bag as a **soft reservation**: the listed
  quantity can't be sold, dropped, used, equipped, or put on a trade table,
  and you carry its weight the whole time. The Peddler's Stall item holding
  the table up can't itself be listed, sold, or dropped, or the table would
  have no way to fold back up. Every sale burns a **5% sales tax** off the
  seller's take — the buyer still pays exactly the marked price — because
  player-to-player trade otherwise bypasses buying from a merchant, the
  economy's main gold sink. The owner has to stay within **10 meters** of
  the stall or it packs itself up automatically; changing floor or logging
  out does the same. The sign board takes up to **32 characters** and
  always carries the owner's name underneath (no hiding who wrote it);
  `/mute` hides and blocks setting it, and a `/block` target's sign is
  hidden only from the blocker. NPCs never buy from a stall — an NPC's
  wallet is a server-controlled faucet, and letting it buy would mint gold.
  This batch of messages bumped the protocol to v68, and also removed the
  never-functional "click someone else's stall to open a trade window" path
  — the merchant class is operator-only, so no player stall ever existed to
  click, and this route never actually fired. See
  [Player trading](../guides/trade/#consignment-stalls) for the full rules.

**Fixes**

- **Fixed stall purchases occasionally failing, and the client panel not
  closing when the stall it was watching packed up** (2026-09-10).

## Protocol v67 — client not yet released

**New systems**

- **Removed the bonus fish v66 had just shipped, replacing it with a
  pre-rolled trophy fight: trophy status is decided at the bite, and landing
  one means holding high tension for the whole fight** (2026-09-09) — trophy
  status is rolled the moment the fish bites: a flat 20% chance hits
  directly (doubling the size roll too), and even on a miss the size roll
  can still clear that species' trophy-size threshold on its own. Junk
  never becomes a trophy. Trophy status is announced on the first fight
  beat and stays fixed through landing, but species and exact size are
  still only revealed once it's landed. A trophy only drains stamina while
  Running at **80 tension or higher**, and its tension moves at only **40%**
  of the normal rate, so that narrow high-tension band stays playable on
  human reaction time; an exhausted trophy lands the same as any other
  catch — only a snapped line or a timeout comes back empty-handed. This
  batch of messages bumped the protocol to v67.

**Balance**

- **Trophy encounters now happen roughly once every six bites** (2026-09-09)
  — after accounting for the flat 20% of bites that are always flotsam, a
  fish bite has about a 20% chance of being a trophy, which works out to
  roughly 16–17% of all bites (about an 84% chance of at least one trophy in
  ten bites). Rolling one only means it's *possible* to land — you still
  have to win its high-tension fight.
- **Trophy fights now time out at 40 seconds, with a new risk for letting
  the pressure slip** (2026-09-09) — an ordinary fight still throws the
  hook at 60 seconds; a trophy's fight throws it at 40. Once a trophy's
  tension has crossed 80 for the first time, every full second it spends
  continuously below 80 while still Running rolls a 1-in-3 chance of losing
  the hook on the spot (a 3-second average, not a fixed countdown); pushing
  back above 80, or letting the fish rest, resets that timer. The initial
  pressure buildup and the exhausted reel-in are both exempt. A successful
  trophy always awards exactly one `trophy_*` fish — a separate stack
  sharing the ordinary species' icon, at twice the weight and three times
  the base price, still edible and still grills into the ordinary cooked
  fish. Catch XP and species titles are only granted once, same as any
  ordinary catch.

## Protocol v66 — client not yet released

**New systems**

- **Bold play past tension 80 could win a bonus fish of the same species on
  landing** (2026-09-08) — the server tracked how much of a fish's Running
  time was spent with tension at or above 80, and that "bold share," squared
  and capped at 25%, was the chance — broadcast live to the player — of
  landing a second fish of the same species. A bold share of 25% / 50% /
  75% / 100% worked out to roughly 1.6% / 6.3% / 14.1% / 25% bonus chance;
  tension decays on its own, so only sustained high-tension play built up
  the share, and a strong human fight landed around 70–85% (12–18% bonus
  chance). Junk and coin pouches (rarity 0) never doubled, and the bonus
  fish granted no extra XP. This batch of messages bumped the protocol to
  v66. (Superseded the next day by v67's pre-rolled trophy fight.)

**Balance**

- **Raw fish now stack by species instead of taking a separate bag slot per
  catch** (2026-09-07) — size and trophy status only ever lived in the catch
  announcement, never on the item itself, so there was no reason to keep
  same-species, same-trophy-status catches in separate slots. Grilled fish
  already stacked this way.

## Protocol v64–v65 — client v0.47.0

**New systems**

- **Mounted turning now starts its arc from the server's current position
  instead of waiting to catch up to the predicted one** (2026-09-08) —
  releasing the turn key cancels the remaining arc, and any queued movement
  is cancelled too, so turning tracks input more closely. This batch of
  messages bumped the protocol to v64 and v65.
- **Added the Scroll of Estate Return, sold by both Rica and Wick**
  (2026-09-08) — priced the same as the regular Scroll of Return, 800 copper
  (8 silver). Using one consumes it and teleports the character to safe
  outdoor ground on their own homestead, even from a dungeon or mid-combat;
  it avoids buildings, obstacles, and water deeper than 0.1m, preferring a
  spot near the center of the earliest-claimed plot and falling back to
  other owned plots if none is found. It is not consumed if you have no
  estate, are dead, have a pending trade, or no safe spot can be found, and
  it cannot send you to a plot owned by another character on the same
  account.

**Balance**

- **Horse Reins dropped in price from 5 gold to 1 gold 50 silver**
  (2026-09-08).

**Client**

- **Mounted turning gained left/right turn animations, and idle and running
  rider poses got more natural upper-body, hand, and rein motion**
  (2026-09-08) — a sharp turn now plays a matching turn animation, the
  rider's upper body tracks the horse's head horizontally but clamps to
  ±30° so the whole torso doesn't swing around, and the rein curve held in
  both hands updates live to follow the hands and horse's head.

## Protocol v63 — client not yet released

**New systems**

- **Horse mounts arrived — buy Horse Reins from Rica** (2026-09-08) — reins
  launched at 5 gold (repriced in the next version, see above). Using the
  reins from your inventory mounts or dismounts; they aren't consumed and
  can be reused. Mounted movement outdoors is twice normal speed (base 6
  m/s becomes 9 m/s, with existing hunger-based slowdowns still applying);
  dying, entering combat, walking indoors, or entering deep water auto-
  dismounts on the next movement tick. Turning follows a fixed-radius arc
  instead of snapping instantly, and mount state is session-only — you
  start dismounted after reconnecting. This new message bumped the protocol
  to v63. See [Mounts](../guides/mounts/) for details.

## Protocol v62 — client v0.46.0

**New systems**

- **Estate editor tabs consolidated — fences and storage chests now share
  one "Objects" tab** (2026-09-08) — storage chests used to open a separate
  floating placement bar; now they share the same tab in the Landscaper's
  Toolbox panel as fences, which now reads Ground, Road, Objects, House.
  The request to enter placement mode was also unified into a single
  message, with the server authorizing per-tab access. This batch of
  messages bumped the protocol to v62.

## Protocol v61 — client not yet released

**New systems**

- **Estate storage chests arrived — buy a Wooden Storage Chest from Aldwin**
  (2026-09-07) — the chest is a furniture item; using one straight from
  your inventory opens the placement UI. It can only be placed on an estate
  you own with no back taxes, and inside a building it's placed on whatever
  floor you're currently standing on. There's currently one capacity tier,
  50kg, and no limit on how many chests an estate can hold. The storage UI
  reuses the trade window's two-column layout — chest on the left, your bag
  on the right — with both sides showing the resulting weight live; bound
  or untradeable items, and chests themselves, can't go in. An empty chest
  can be picked back up: it returns to your inventory if there's room, or
  drops on the ground if not. Chests are left behind, openable by anyone,
  if the estate lapses. A house holding a chest can't be demolished until
  every chest on every floor has been emptied and recovered. This batch of
  messages bumped the protocol to v61. See [Estates](../guides/estates/#estate-storage-protocol-v61)
  for details.

## Protocol v60 — client not yet released

**New systems**

- **Estate Architect Rowan started selling 5 fixed house scrolls, so you can
  build a house on your own estate** (2026-09-07) — Medium Two-Story House
  Scroll (2 gold, preview at Rica's shop), Small House Scroll (1 gold,
  preview at Karl's home), Small Two-Story House Scroll (1 gold 50 silver,
  preview at Aldwin's home), Large Two-Story House Scroll (5 gold, preview
  at the Aldermark Inn), and Medium House Scroll (1 gold 20 silver, preview
  at Rowan's home). The Landscaper's Toolbox gained a fourth "House" tab:
  picking a house scroll from your bag opens a translucent preview, and
  clicking to confirm has the server re-check distance (within 30m), dry
  ground, slope (no more than 1m of height difference across the
  footprint), and no overlap with existing houses before consuming the
  scroll and spawning the house. The same tab lets you click your own house
  to demolish it — no materials are refunded. This batch of messages bumped
  the protocol to v60. See [Estates](../guides/estates/#house-building-protocol-v60)
  for details.

## Protocol v59 — client v0.44.0

**New systems**

- **Landscaping brush radii now support fractions, so a one-cell-wide ground
  brush lines up cleanly with the grid** (2026-09-07) — brush and path widths
  used to convert to a whole-meter radius only, which left the narrowest
  one-cell brush slightly off the terrain grid; this new message bumped the
  protocol to v59. See [Estates](../guides/estates/#estate-landscaping-protocol-v58)
  for details.

**Fixes**

- **A monster's death animation no longer gets cut short by a stale attack
  rejection** (2026-09-06) — previously, as soon as the server reported a
  monster gone (`invalid_target`), the client removed its model immediately;
  now it waits for a death or dying state before removing it, so the kill
  animation plays out.
- **NPC sleep poses (e.g. Rowan's) now resolve from the server's furniture
  placement id instead of nearest distance** (2026-09-07) — picking furniture
  by proximity could grab the wrong piece and produce the wrong pose or
  height; sleep animations and offsets now come straight from the assigned
  placement.
- **Several house navigation issues were fixed** (2026-09-05 to 2026-09-06) —
  clicking an interior point from outside a house now stops at the entrance
  first; a closed door in the way of a route is opened automatically before
  continuing to the destination or object; window clicks only target the
  floor you can actually see; stair collision and indoor pathing were cleaned
  up as well.

**Client**

- **agent-client updated to v0.44.0**, matching protocol v59 (2026-09-07).

## Protocol v58 — client not yet released

**New systems**

- **Estate landscaping is live — buy a landscaping toolbox from Rowan, the
  Estate Architect** (2026-09-06) — the reusable toolbox opens a landscaping
  panel from your bag that bundles three tabs: Ground (the existing splat
  brush), Path (the existing road tool), and Fence (the existing fence
  placement flow). The toolbox comes with two base materials built in —
  Meadow Grass and Rocky Trail — and six more landscaping palettes are sold
  separately; each permanently unlocks its material the first time you use
  it, so you never buy it twice. Painting only ever affects your own land — a
  brush or path that overlaps someone else's or unclaimed ground only applies
  to the part inside your plot. Terrain edits clear grass and trees under the
  existing rules, but repainting the ground doesn't grow them back. This new
  message bumped the protocol to v58. See
  [Estates](../guides/estates/#estate-landscaping-protocol-v58) for details.
- **Rowan, the Estate Architect, moved into Aldermark's town square**
  (2026-09-06) — wooden fences, the landscaping toolbox, and landscaping
  palettes used to be sold by Aldwin; they now belong to Rowan's shop, while
  Aldwin focuses on deeds and the tax account.

**Balance**

- **World drop rates for both enchant scrolls cut by a tenth** (2026-09-06) —
  the normal rate went from 1% to 0.9%, and the reduced rate for
  effective-level-8-and-under prey went from 0.5% to 0.45%, to ease
  accumulating scroll stockpiles.

## Protocol v57 — client v0.43.0

**New systems**

- **Wooden fences — place and recover fence sections along your estate's
  borders** (2026-09-06) — wooden fences are a stackable furniture item, so
  even a hundred-plus takes one bag slot; buy any quantity from Aldwin, the
  same NPC who sells land deeds. Double-clicking one in your bag opens
  placement mode: the whole estate shows a faint, terrain-following 1m dotted
  grid. Hovering the ground previews the real fence model on the nearest cell
  edge — green means you can place it, orange means you can recover it, red
  means you can't touch it. Click an empty edge to spend one fence and place
  it; click a placed fence to remove it and refund one to your bag, and the
  next click is ignored until the server answers. Right-click moves without
  leaving placement mode; left-click places or recovers. Esc or Done exits,
  and the mode stays active at zero fences left so you can still recover
  what's down. Outside the mode, right-clicking a placed fence within 5m
  re-enters it, even with an empty bag after relogging. Placing requires one
  of the edge's two neighboring cells to be your own plot with no unpaid tax
  (edges on the outer boundary are allowed too); water deeper than 0.1m or a
  height difference over 0.5m blocks it. Recovering only works for the plot's
  current owner, even while overdue. This batch of new messages bumped the
  protocol to v57. See [Estates](../guides/estates/#wooden-fences-protocol-v57).

**Client**

- **agent-client updated to v0.43.0**, matching protocol v57 (2026-09-06).

## Protocol v56 — client not yet released

**New systems**

- **Aldwin's screen split into a dedicated Real Estate screen with a land tax
  account** (2026-09-05) — clicking Aldwin no longer opens a general shop; he
  won't buy, sell, or haggle over anything else. The left side shows your
  deed; below it, your tax account balance, next due date (in-game date plus
  a live countdown), the amount coming due, and whether you're overdue.
  Clicking your carried gold deposits into the account, clicking the account
  balance withdraws — amounts accept `1g20s30c`-style input or a plain copper
  number, and deposits/withdrawals commit in the same database transaction as
  your character's gold and bag. Tax is auto-collected at midnight on the
  first of the in-game big month, the first payment is waived, missing your
  last login for 8 consecutive due dates (roughly 30 real days) counts as
  unpaid regardless of balance, missed dates add to a running overdue count,
  and depositing the full arrears plus one month instantly restores good
  standing and waives the next payment. Existing estates only start accruing
  tax from the month this feature shipped — nothing is billed retroactively.
  The decay penalties shown on screen are a design baseline only — building
  and furniture restrictions, ruin rendering, and actually reclaiming a plot
  (deleting the house, mailing furniture back) after 6 consecutive misses are
  not implemented yet. This new message bumped the protocol to v56. See
  [Estates](../guides/estates/#tax-account-protocol-v56).

## Protocol v55 — client not yet released

**New systems**

- **Homestead claims — Land Registrar Aldwin sets up shop on Aldermark's town
  square, selling land deeds** (2026-09-05) — a Land Deed costs a flat 50,000
  copper (5 gold), no haggling; buying and carrying one has no level
  requirement, but using one requires character level 10+. Double-clicking a
  deed while standing on the plot you want shows a terrain-following grid for
  your current 32×32m cell and a "Claim this plot?" confirmation; the server
  checks claim conditions as soon as the preview opens, showing a red grid
  with the rejection reason and hiding the claim button if they aren't met,
  and refreshes the current cell and eligibility about 0.35s after you stop
  moving. Confirming re-checks every condition and registers the plot while
  consuming one deed in the same transaction; cancelling or failing never
  consumes the deed. Each account can own one homestead estate, expanding to
  up to 16 cells by claiming ones that share an edge with it — a disconnected
  second plot needs a different account. Crown land (near towns and dungeon
  entrances, meant for auctions, tournaments, and merit grants) shares the
  same claim flow but has no acquisition path yet. This new message bumped
  the protocol to v55. See [Estates](../guides/estates/).
- **The world map now shows land ownership colors and tooltips** (2026-09-05)
  — zoomed in, crown land and reserved land (towns, dungeon entrances, the
  sea) show as filled color blocks while homestead plots show only grid
  lines; owned plots are filled blocks, with your own in an accent color;
  plots up for auction get a flag icon with a countdown; unpaid, neglected,
  and ruined plots fade the ownership color by stage; owner and estate name
  labels appear at high zoom.

## Protocol v53 — client not yet released

**New systems**

- **Weapons gained a `weaponType` subtype** (2026-09-03) — current values are
  `sword`, `short_sword`, `dagger`, `spear`, `mace`, `club`, and `torch`, with
  `axe`, `staff`, `bow`, and `crossbow` reserved for future weapons. The
  subtype itself doesn't drive range, two-handedness, or attack animations —
  it's a pure data classification.
- **Ranged combat arrives — the bow is the first ranged weapon** (2026-09-05)
  — a weapon can now declare `range` (meters; absent means melee, using the
  server's fixed 2m reach), `rangedAbility` (which ability replaces STR for
  hit and damage), and `hands` (how many hands it occupies — `2` seals the
  off-hand too). The bow: main-hand, two-handed, 10m range, driven by DEX,
  base die 1d1 (a token that only sets range and ability). Range is gated on
  `max(melee reach, weapon range)`; walls, closed doors, and furniture block a
  shot the same way they block a swing, and an attack beyond range but within
  the 10m provoke distance only wakes the target without dealing damage —
  chasing stops at the weapon's own range and fires from there. The bow needs
  arrows: `ammoKind` pairs bow and arrow by sharing a name (`arrow`), and a
  weapon without `ammoKind` costs nothing to fire. Damage is the bow's die
  plus the arrow's — an iron arrow (1d6) combined with the bow averages 4.5,
  close to the iron sword (1d8); a steel arrow (1d8) combined averages 5.5,
  close to the steel longsword (1d10). Arrows stack in the bag, don't take an
  equip slot, and can't be enchanted. Equipping a bow with no valid selection
  auto-picks the strongest stack; a manually chosen cheaper arrow is never
  overridden by picking up a better one; running the chosen stack dry
  auto-drops to the next-strongest, and an empty bag rejects the attack
  (`OutOfAmmo`) and stops auto-attack too. A landed shot shows a visible arrow
  flying at a fixed 30 m/s, re-aiming every frame to guarantee it reaches the
  target's current position; a miss keeps its heading and flies 3m past. This
  batch of new messages bumped the protocol to v53. See
  [Combat](../guides/combat/#ranged-weapons-protocol-v53).

**Balance**

- **The price index floor dropped from 90% to 50%, and merchant payouts are
  now capped at the cheapest buy price** (2026-09-05) — server-wide average
  gold per active character keeps falling as new zero-gold characters join,
  so the meeting kept voting the index down and hit the old 90% floor after
  one step; the new 50% floor gives it more room to fall. Sell payouts still
  ignore the index, but a merchant now never pays above the highest-haggled
  buy price for the same item, closing a buy-low/sell-high loop the falling
  index could otherwise open; resident wishlist premiums are unaffected. The
  index now only applies to consumables some merchant actually shelves, so
  unsold consumables like raw fish are no longer affected by it. See [Shops &
  economy](../database/economy/#price-index-the-evening-market-meeting).

**Fixes**

- **Emptying a dungeon floor no longer resets its respawn timers** (2026-09-05)
  — clearing a floor used to zero every spawn slot's timer, letting a player
  disconnect and reconnect to a fully respawned floor; now only the alive
  flag is cleared, so a slain slot keeps counting down its normal 5-minute
  timer and a slain boss stays locked until the floor resets.

## Protocol v52 — client v0.42.0

**New systems**

- **Playable instruments — the mandolin can actually be strummed now**
  (2026-09-03) — type `/play_instrument` or open the panel from **Social →
  Play Instrument**. The server only accepts it for a living, world-ready
  player carrying an item in the `instrument` category. The keyboard has
  three registers (`Q W E R T Y U I` / `A S D F G H J` / `Z X C V B N M`)
  spanning C5–C6, C4–B4, and C3–B3; mouse and touch share the same latch. A
  key sounds once per press and rearms on release. Up to four voices sound
  at once — a fifth replaces the oldest, and retriggering your own note
  replaces its previous voice. Audio is synthesized locally with a damped
  plucked-string model and a procedural room impulse, so no new sound assets
  were needed. Listeners on the same floor within 30m hear you, except
  anyone who has blocked you. Moving, attacking, landing a hit, dying,
  losing the instrument (dropped or sold), opening a trade, pressing Escape,
  or disconnecting all end the session; starting one discards any queued
  walk so a click-to-move in progress can't cancel it a tick later. The
  playlist BGM yields to a live performance the same way it yields to a
  bard NPC's earshot; battle music and `/play_music` keep priority. This
  new message bumped the protocol to v52. See [Music & the
  bard](../guides/music/).

**Fixes**

- **The instrument panel's smallest labels were too small to read — enlarged
  and darkened** (2026-09-03).
- **In crowded plazas, a blocked performer's notes are now fully silenced,
  and the note batch cap dropped from 64 to 16** to stop flooding listeners
  (2026-09-03).
- **Opening a trade window now ends an in-progress performance** instead of
  leaving the keyboard and Escape stuck behind the panel (2026-09-03).
- **Walking into earshot mid-performance now correctly ducks the background
  music**, not just players who were already there when it started
  (2026-09-03).
- **Changing gear no longer interrupts a performance** — the instrument
  counts from the bag or the hands either way; Ctrl combos now pass through
  while the panel is open, and Escape closes through the overlay stack one
  layer at a time (2026-09-03).
- **Chat bubbles now render as a DOM layer so they no longer get hidden
  behind the minimap** (2026-09-03).
- **Moving or teleporting now clears a character's leftover sit/lie pose**,
  so late joiners no longer see a frozen double lying in bed (2026-09-03).
- **NPCs (maids, guards, and other townsfolk) now only light a torch at
  night while outdoors**, instead of lighting one indoors or during the day
  (2026-09-03).
- **Toggling a held torch while seated or mid-emote no longer snaps the
  animation back to its start** (2026-09-04).

**Performance**

- **Every note now shares one dry bus and one reverb bus instead of building
  a new convolver per note** (2026-09-03).

## Protocol v51 — client v0.41.0

**New systems**

- **Table meals at the inn — a maid sets a plate down, the guest eats
  seated** (2026-09-03) — order from a maid while seated and she makes her
  usual kitchen round trip, then returns to set the plate on the table;
  several chairs at one table each get their own spot along the edge
  instead of stacking. Click the plate to eat — satiation fills to the cap
  (HP recovers based on the actual gain). The emptied plate stays on the
  table and can't be eaten again. If you leave or disappear, the maid clears
  the plate 8 seconds later, and the server removes it automatically after
  90 seconds regardless; a meal is cleared after 30 minutes even if you're
  still seated. NPC guests eat automatically 6 seconds after being served.
  This new message bumped the protocol to v51.
- **Drinks at the inn — beer and wine, with three stages of tipsiness**
  (2026-09-03) — every chair has a drink slot beside its dish slot (to the
  guest's right), so ordering food and a drink together doesn't overlap;
  one kitchen trip brings both back. A drink only adds its own nutrition,
  and the cup stays behind once it's finished. Alcohol units drunk within
  ten minutes (beer counts 1, wine counts 2) set the stage: 1 unit is
  **tipsy** (move/attack speed ×1.1), 2 is **drunk** (move/attack/carry
  ×0.85, hit roll −2), 3+ is **wasted** (move/attack/carry ×0.6, hit roll
  −5, and your click-to-move target drifts 1–2.5m off target). The three
  stages are exclusive — only the latest one sticks.

**New items & assets**

- **Four inn dishes** (2026-09-03) — chicken rice, chicken curry, fried
  rice, and vegetable rice, all serve-only items not sold in any shop.
- **Beer and wine** (2026-09-03) — serve-only inn drinks, 20c and 60c
  respectively.

**Fixes**

- **The NPC dialogue app-server used to be force-restarted by the system
  roughly every 4 hours from a memory leak, dropping every NPC offline for
  the duration — fixed** (2026-09-03).

**Performance**

- **Background music now downloads whole and plays from the browser cache
  instead of streaming over Range requests**, so a page refresh doesn't
  re-download the whole track (2026-09-03).

**Client**

- **Added a Ctrl+M mute shortcut that works on the login and character
  screens too; the map editor's own use of the same shortcut was removed**
  (2026-09-03).

## Protocol v50 — client not yet released

**New systems**

- **Heroic tales — the bard Signe sings about real events from the server
  during her inn set at night** (2026-09-02) — each night's inn set picks
  three true deeds as that night's topics; the next topic isn't sung until
  at least two ordinary songs have played since the last one (counted from
  when it was first offered), so the whole night isn't stories and late
  arrivals still get a chance to hear one. The first pass sends verses with
  `/recite` and logs them to chat; repeats use bubble-only `/recite_quiet`.
  Both go through a new `ServerMessage::Recital`. The performance language
  follows the audience: all-Chinese stays Chinese, all-English stays
  English, and a mixed or silent room alternates languages by topic. This
  new message bumped the protocol to v50.

## Protocol v49 — client v0.40.0

**Fixes**

- **Position corrections while being hit now blend smoothly instead of
  snapping** (2026-09-01) — you no longer see a monster teleport on your
  first landed swing; a monster that's chasing you now steers straight
  toward your current live position instead of a stale grid cell, braking at
  the server-computed engage range.
- **Fishing titles could be lost by disconnecting mid-catch — fixed**
  (2026-09-02).
- **A hunger-state bug right at the sprint speed threshold — fixed**
  (2026-09-02).
- **Trade portraits for the inn maids Miriel and Cocoly were showing a 404
  image — fixed, with dedicated portraits** (2026-09-02).

**Performance**

- **The login-screen flower and world-map background textures now route
  through the asset manifest**, so they aren't re-downloaded on every page
  load (2026-09-02).

## Protocol v48 — client v0.39.0

**New systems**

- **A maid now walks over to a seated guest and takes their order**
  (2026-09-01) — sitting on a chair near a maid queues a visit; she walks
  over (some chairs have a curated stand spot in the data, others get a
  computed one) and greets you for your order.
- **A second maid, Cocoly, joins the inn alongside Miriel, sharing one visit
  claim board** (2026-09-01) — both maids can now respond to a bedside
  respawn or a seated guest; the new claim board makes sure only the first
  maid to claim a given call answers it, so you never get double-greeted.

**Fixes**

- **Clicking the same chair again mid-walk no longer instantly pops you back
  up** (2026-09-01).
- **Shop NPCs (including the maids) no longer open a trade window on their
  own — you have to click them first** (2026-09-01).
- **Open window shutters now keep blocking movement correctly in the
  passability cache** (2026-09-01).
- **Grazing a stairwell edge or falling through a shaft could flip which
  floor the client thought you were on — fixed** (2026-09-01).
- **The reconnect backoff timer now only resets after the connection has
  actually been healthy for a while** (2026-09-01) — avoids a longer wait to
  reconnect after a brief network blip.

## Protocol v47 — client not yet released

**New systems**

- **A maid now walks to your bedside to greet you on respawn** (2026-08-31)
  — the occupied bed id was being skipped during serialization, so the
  server always received an empty value and the greeting visit could never
  be queued; this fix wires the field through (bumping the protocol), and
  Miriel now actually recognizes a freshly respawned player and walks over.
- **Landing a Golden Sturgeon earns a title** (2026-08-31) — titles gained a
  new "fishing" source alongside boss kills, and landing a Golden Sturgeon
  grants "Who Landed the Golden Sturgeon", picked the same way as boss
  titles. See [Titles](../guides/titles/).

**Client**

- **5 new social clips: maid idles and player pose/yawn emotes**
  (2026-08-31).
- **Combat idle now breathes between swings, and the old hidden `/emote`
  debug clip command was replaced with a client-local admin `/anim`
  command** (2026-08-31).

## Protocol v46 — client v0.38.0

**New systems**

- **Dungeons now lock a stair room every 5th floor behind a key you have to
  find** (2026-08-29) — Old Crypt floor 5, Orc Warrens floors 5 and 10, and
  Ogre Stronghold floors 5, 10 and 15 all have a locked door at their stair
  room's exit. The key drops in the section right before that door: killing
  a monster there has a 5% chance to drop it, breaking a barrel, crate or
  clutter chest there is 1%, and the roll is skipped once you already hold
  that key or have opened that dungeon's chest tonight. The door doesn't
  consume the key and the key never expires; an opened door stays open for
  30 seconds before auto-closing. The key for the dungeon's deepest locked
  door is the ticket to the treasure chest — **opening the chest no longer
  requires killing the boss**, just carrying that key to the bottom floor,
  and opening it spends one of every key type you're holding for that
  dungeon. The old "60-second countdown back to spawn after opening the
  chest" mechanic is gone too. This also fixed dungeon monsters seeing
  through walls to chase players and packs from the next room piling on the
  moment you reached a new floor; locked stair rooms no longer spawn
  monsters. See [Dungeons](../database/dungeons/#keys-and-locked-floors)
  for details.
- **Boss-kill titles** (2026-08-30) — dealing 50%+ of a boss's total damage
  earns "Slayer of the ⟪Boss⟫"; 90%+ earns "Who Slew the ⟪Boss⟫ Alone". Both
  stick to the character, and you can pick which one shows from the
  character panel's Titles tab or the `/title` command. Titles show above
  the head, at character select, and in the character panel; chat doesn't
  show them. See [Titles](../guides/titles/).
- **Death now respawns you in an inn bed instead of at the town spawn**
  (2026-08-30) — the character lies down in a free bed in the inn's sick
  room (4 beds total), pose decided by the server; if all 4 are taken, the
  character stands beside the beds instead. Bed positions follow the
  furniture placed in the map editor.
- **The inn maid Miriel joins the game** (2026-08-31) — a new Maid class,
  NPC-only and not player-selectable, with Miriel stationed on the inn's
  ground floor.

**Balance**

- **The three dungeon bosses' weapons are now a guaranteed chest drop
  instead of a boss drop** (2026-08-30) — the Goblin Sword, Iron Sword and
  Steel Longsword used to drop 100% of the time from their boss; the boss
  drop chance is now 0% and the weapon comes from the dungeon chest instead,
  personalized like the rest of the chest loot instead of going to whoever
  landed the kill first each night.

**New items & assets**

- **Rustic Bed** (2026-08-30) — furniture, 4,000 copper, a simple wooden
  single bed with a woollen blanket.

**Fixes**

- **Furniture is sittable now** (2026-08-30) — clicking a chair plays a
  sit-down animation, and chatting while seated switches to a matching
  seated chat pose; standing up plays a stand-up clip first, then steps to
  the free cell beside the chair (the cell right in front is usually a
  table, so it steps aside instead).
- **Clicks on upper floors were sometimes caught by a jetty overhang from
  the floor above and misrouted to the wrong storey — fixed** (2026-08-30).

## Protocol v45 — client not yet released

**New systems**

- **New players get up to 30 seconds of entry immunity until their client
  reports the scene finished loading** (2026-08-28) — for up to 30s after
  entering the game, a character can't be hit by monsters and can't attack,
  closing a window where a player entering a dungeon next to an already-
  aggroed monster could die before the scene had even rendered. The desktop
  client reports "WorldReady" once scene compilation finishes (agent-client
  does so right after JoinSuccess), ending the grace early; a 30s deadline
  on the server clears it either way. The gate covers every damage path —
  monster attacks, player attack validation, and status-effect damage over
  time — not just auto-attack.

**Fixes**

- **Quickslots treated different enchant levels of the same item as one
  slot, so the shown count didn't add up and pressing the key could equip
  the wrong copy — fixed** (2026-08-28) — a quickslot binding used to store
  only the item's def id, so a +3 shield and a plain shield shared one slot.
  A binding now also records the enchant level: the count and the +N badge
  track only that level, pressing the key always equips that exact copy,
  and the worn copy highlights correctly. Bindings saved before this change
  still load, as an "any level" binding.
- **Clicking on a deep dungeon floor could resolve to floor 0 when a
  hidden surface or bridge sat 20m up the ray — fixed** (2026-08-29) —
  three.js raycasts hit invisible meshes too, so a click underground could
  land on a hidden surface bed or bridge far above and resolve to floor 0,
  routing the player up every staircase. Underground floors no longer
  include hidden surface objects or house doors in the click lists.
- **A monster the server had already removed could keep the client
  retrying attacks against it for hours — fixed** (2026-08-29) — an
  `invalid_target` attack rejection used to only cancel the auto-attack
  loop, leaving a ghost copy of the monster on the client that a re-click
  or local AI could attack again. The local copy is now deleted outright.
- **A door an owner saved open could desync after reload, so someone
  else's click closed it instead and later arrivals walked into it as
  blocked — fixed** (2026-08-29) — a door saved open only lived in the
  passability cache, not the runtime open-door set, so the first click
  "opened" it again and the second closed it. Installing a house now seeds
  the runtime set from the saved open/closed flags, and served house data
  always carries the live state.
- **Teleporting or logging back in could strand a character on the wrong
  storey (e.g. stacked rooms resolving to floor 1) until they refreshed —
  fixed** (2026-08-29) — the visual floor didn't reset across character
  select, so a fresh housing layer could resolve stacked rooms to the
  wrong storey. Every server floor sync (join, teleport, correction,
  respawn) now writes this state too, and it resets on logout.
- **Added "김정주", "송재경", "Jake", and "JakeSong" to the banned
  character-name list** (2026-08-29).

**Performance**

- **Stuttering near bridges — fixed** (2026-08-29) — the main bridge model
  is 53k triangles across 8 materials, and every deck-height query used to
  raycast the whole mesh, once per step per entity per frame. Each bridge's
  deck is now rasterised once into a 0.25m height grid and sampled instead.
  Placing a bridge also used to clone all 8 materials, and the walk-under
  ghost fade flipped their blend state live, forcing a WebGPU pipeline
  recompile per material on approach; there's now one shared ghost twin per
  material per model. Bridge collision is now evicted by region like
  furniture, and the invisible collision plane no longer leaks into the
  shadow pass.
- **Damage numbers and text labels (chat bubbles, nametags) piled up new
  GPU textures over a long session and eventually slowed the game down —
  fixed** (2026-08-29) — every hit used to allocate a fresh canvas and
  texture that was never released, so fighting several monsters at once
  could tank the frame rate. Damage numbers now redraw slots in a fixed
  pool of 48, and text labels share a canvas pool bucketed by size instead
  of allocating per label.
- **Textures, models, and music now ship under content-hashed filenames
  with a long-lived immutable cache** (2026-08-29) — the build now also
  produces a content-hashed copy of each asset, so the filename only
  changes when the bytes do; the server marks hashed filenames cacheable
  for a year, so an unchanged asset isn't re-downloaded after a refresh or
  release.

## Protocol v44 — client not yet released

**New systems**

- **Two-segment double doors, including pairs spanning two adjacent
  rooms** (2026-08-28) — a new wall variant, "double-door," renders two
  consecutive wall segments as one 2m opening with mirrored double leaves.
  If only one room places a half-door right at a wall's end, the adjacent
  room's touching segment pairs with it automatically, and each room draws
  its own leaf across the shared boundary (the corner pillar is omitted
  there). Toggling opens both halves together, and passability follows.
  The map editor's wall-variant cycle includes the new option and handles
  pairing and unpairing automatically; even-width room templates now place
  a centered double door.
- **Adjacent gabled roofs on the same floor now merge into a single
  roof** (2026-08-28) — rooms with parallel ridges merge along the ridge
  when their widths match, and across the ridge when their lengths match,
  raising the ridge height accordingly. A chain that would merge across
  more rooms than the cap splits into roughly even segments meeting at
  V-shaped valleys (no eave on the valley side), and room collision
  bounds are recalculated from the merged ridge height.

**New items & assets**

- **Stone Hearth** (2026-08-28) — furniture, valued at 1 gold 2000 copper.
  An ancient stone fireplace with a carved shield crest, reaching the
  ceiling, with flame particles and a light source; the map editor
  supports duplicating it directly.

**Performance**

- **A stutter entering and leaving houses is fixed** (2026-08-28) —
  entering a house used to tear down every outdoor object clone and build
  every interior clone plus its fire particle system in the same frame;
  the garbage burst plus GPU bind-group rebuild measured 43–105ms of
  stutter. Object clones and fire systems are now kept in a persistent
  cache and just detached from the scene graph when filtered out, so
  entry and exit become a plain re-attach — repeated testing now stays
  under 25ms per frame.

**Client**

- **Manual movement and combat chase now share one walk
  implementation** (2026-08-26) — each used to keep its own near-identical
  pathfinding, movement packets, and step pacing, and reacted differently to
  the same position correction, so behavior slowly drifted apart. Both now
  share one walk implementation, so a chase also replans on a position
  correction and can open a door on the surface the way a move always
  could.
- **A character freezing in place when no route exists to a fixed
  destination is fixed** (2026-08-26) — moving to a fixed spot used to
  report Blocked without sending any movement packet when pathfinding found
  no route, so the server never learned the character was stuck and both
  sides waited on each other forever. On the surface it now takes one
  direct step before reporting Blocked (unchanged in dungeons, where a
  missing route really is a wall).
- **The equip panel's background art no longer mismatches the character's
  gender and class** (2026-08-27) — outside three female classes and the
  female knight (who has dedicated art), the panel used to fall back to the
  female priest's art for everyone; it now picks art by trying the
  character's own gender first, then the opposite gender, then the old
  default, so new concept art takes effect without a code change. Female
  ranger and male bard are currently the only two combos still borrowing
  the opposite gender's art for their class.
- **Equip panel character concept art is now cut-out WebP, cutting file
  size sharply** (2026-08-29) — all 13 concept-art images were cut to
  transparent backgrounds and re-encoded as WebP, shrinking the folder from
  21.6MB to 1.7MB; the barbarian's art is additionally darkened to avoid
  overexposure.

## Protocol v43 — client not yet released

**New systems**

- **The friend panel can now send a request by typing a name directly, and
  shows a class icon next to each friend** (2026-08-28) — a new "+ Add"
  input in the panel sends the same request as typing `/friend add <name>`,
  without switching to chat; each friend's name now shows a class icon,
  reusing the same icon set and letter-badge fallback as the party panel.
  See [Friends](../guides/friends/) for details.

**Fixes**

- **Evicting a terrain tile could make the tile under your own feet vanish
  from the click list, breaking the house-placement preview and clicks on
  that spot** (2026-08-28) — terrain tile meshes used to be bound into an
  index-keyed array; when streaming evicted a tile, the surviving tiles'
  indices shifted but the bindings didn't follow, so the tile you were
  standing on could end up bound to nothing. Meshes are now keyed by tile
  id instead.
- **A torch no longer lights the ground when carried to a house's upper
  floor** (2026-08-28) — the torch's light used to resample terrain height,
  which resolved to the ground floor's height on an upper storey; it now
  uses the bearer's already floor-resolved Y.
- **Gable-end windows no longer get cut where two rooms on the same floor
  share a wall** (2026-08-28) — they used to be treated as an interior wall
  and removed; they aren't anymore.

## Protocol v41–v42 — client not yet released

**New systems**

- **Merchant prices now drift slowly with the server's total gold supply,
  and consumable buy prices are scaled by a price index** (v41,
  2026-08-27) — the server records an hourly server-wide gold snapshot and
  computes gold per active character (active over the last 30 days), then
  adjusts a price index between 90% and 200% based on how that measure
  moves. The index only multiplies merchant **consumable** buy prices
  (potions, whetstone oil, food, scrolls, and the like); durable goods like
  equipment and dyes, and every sell-back price, are unaffected.
- **Price adjustments now play out as a merchant meeting scene, with Rica
  and Wick discussing prices in dialogue** (v42, 2026-08-27) — adjustments
  don't run on a fixed clock; they land after sunset on the day the small
  moon Serin is fully dark (a 20-game-day cycle), roughly every 2.5 real
  days. When it's time, Rica and Wick meet at Rica's shop for a short
  meeting scene, and their dialogue hints at which way prices are moving
  and why — eavesdrop for a jump on the next swing. Each meeting moves the
  index by at most ±10 percentage points. See
  [Shops and economy](../database/economy/#price-index-the-evening-market-meeting)
  for details.

**New items & assets**

- **Celestial Timekeeper** (2026-08-27) — 8,000 copper, sold by Rica. A
  brass astrolabe-watch that tracks the sun and moons; carry it and the
  current hour and date show beside the sky widget.

**Fixes**

- **Walking across a bridge no longer gets misjudged as wading and soaks
  you** (2026-08-27) — the Wet check used to sample water depth from just
  the player's reported XZ position, with no awareness of whether you were
  standing on a bridge deck, so crossing a river bridge got you wet anyway.
  The server now indexes bridge decks per region from the object catalog
  and actual placements, and exempts steps taken on a deck without trusting
  the client's Y.
- **Ground height is now determined by the server, closing off a fly/sink
  positioning exploit** (2026-08-27) — a character's Y on open terrain used
  to be taken from the client's own report, which allowed visually flying
  or sinking into the ground, floating dropped items, or letting the client
  pick its own collision grid inside a dungeon footprint. It's now always
  computed server-side from the heightmap or a bridge deck curve, re-applied
  on floor changes and login, and the Wet debuff's depth check uses the same
  logic — wading under a bridge span still gets you wet.

**Client**

- **The item tooltip now compares hovered gear against what you have
  equipped** (2026-08-27) — hovering an item shows weight, average damage,
  and Guard deltas as ▲▼ rows, sky blue for an improvement and red for a
  downgrade; the item being compared against follows the server's
  alternate-slot rule, so a ring compares against nothing if you still have
  a free ring slot.
- **Guard and CHA on the character sheet are now live, gear-adjusted
  values** (2026-08-27) — no longer the base numbers rolled at creation;
  they update the moment you change equipment, and the CHA shown is the one
  actually used for haggling.

## Protocol v39–v40 — client v0.36.0

**New systems**

- **XP needed to level up now follows a table paced by play time instead of
  a flat doubling curve** (v39, 2026-08-27) — the old formula was
  XP(n) = 20 × 2^(n-2), doubling every level: absurdly fast early on, then
  nearly unreachable past level 20. The new curve tables levels 2–50 from
  measured pacing: for a standard player putting in 4 hours a day, roughly
  5 to 22 minutes per level from 2–10 (about 2 hours cumulative), 22 minutes
  to 5.5 hours per level from 10–30 (about once a day), and 5.5 to 8 hours
  per level from 30–50 (about once every two days late), for a total of
  roughly 199.5 hours (50 days) to reach level 50; doubling resumes past
  level 50. Existing characters' XP was migrated by keeping their progress
  percentage through the current level unchanged, so nobody jumped up or
  down a level from the switch. The wire format didn't change, but an old
  client would still draw the XP gauge against the old table, so the
  protocol bump forces a reload anyway. See
  [Combat](../guides/combat/#xp-to-level) for details.
- **A new "Wet" debuff: wading into water slows you down and soaks your
  armor** (v40, 2026-08-27) — triggers when you wade into a river or the sea
  and the water at your feet is deeper than 0.4m, lasting 450 seconds (one
  in-game hour). Move speed drops to ×0.83 (running falls from 4.5 to 3.75,
  between walking's 3.0 and running's 4.5). **Armor** worn or carried in
  your bag — 17 item types spanning helmets, body armor, pants, gloves,
  boots, shields, and wool capes — gets heavier from soaking up water
  (armor weight ×1.5); the more you're wearing, the bigger the bite out of
  your usable carry capacity. Weapons, torches, fishing rods, instruments,
  and jewelry are unaffected. Walking through water keeps refreshing the
  timer; the countdown to dry only starts once you step out. Standing near
  a lit campfire (within 3m) dries you faster — 45 seconds from soaked to
  fully dry, no need to sit. While wet you leave fading wet footprints
  behind you (other players' footprints only render at the High graphics
  setting; your own always do). Crossing a bridge doesn't count as wading.
  See [Combat](../guides/combat/#debuffs) for details.

**Balance**

- **The world drop rate for Healing Potions doubled to 2%** (2026-08-27) —
  up from 1%.
- **The banned-name list now also blocks "administrator"** (2026-08-27) —
  it previously only blocked "admin," which didn't catch the full string
  "administrator."

**Performance**

- **Terrain textures and static assets now cache correctly in the browser,
  cutting repeat-load traffic sharply** (2026-08-27) — terrain textures used
  to require a full re-download every time; they now support cache
  validation (ETag, 304), so an unchanged asset isn't re-sent on refresh.
  A bug that made every deploy look like it had changed every texture,
  forcing a re-download, is also fixed. In practice, reloading or
  re-entering the game now loads maps and textures noticeably faster.

**Client**

- **The level badge tooltip now shows gold and carry weight, and a carry
  weight gauge was added under the inventory grid** (2026-08-27) — the
  tooltip used to show only level and health; it now has two more lines for
  gold and current carry weight. A health-bar-style gauge under the
  inventory grid shows how much more you can carry without opening the
  character sheet.
- **The chat panel can now be dragged around like the other HUD
  panels** (2026-08-27).
- **The minimap's player marker is now the same shared arrow used on the
  world map** (2026-08-26 – 2026-08-27) — you look the same on both maps
  now.
- **The night merchant Wick got a trade portrait, and all three merchant
  portraits were re-encoded smaller** (2026-08-27) — Wick's trade window
  used to show no portrait at all; it now has one. All three portraits used
  to be PNGs over 1100px on a side (4.8MB combined); they're now 512²
  WebP with alpha (194KB), same appearance, faster to load.

## Protocol v38 — client not yet released

**New systems**

- **A banned-name list, so an already-created character that later lands
  on it is forced to rename at login** (2026-08-26) — new characters and
  renames already went through a format check and a case-insensitive
  duplicate check; they now also have to clear a `banned_names.txt` list
  loaded when the server starts (exact match only, trimmed and
  case-folded, no substring matching). A character that existed before its
  name was added to the list gets refused at its next entry attempt with
  `CharacterRenameRequired` (it does not enter the game), the
  character-select screen opens a rename prompt, and once the new name
  clears the same check the server replies `CharacterRenamed` and the
  client retries entry automatically. Friend block lists carry the new
  name across in the same transaction. Server-run NPC accounts (the
  `npc_` prefix) are exempt.

**Fixes**

- **Clicking a door, a stall, an NPC counter, or a ground item now always
  walks into range first and then acts** (2026-08-26) — the rules used to
  differ: clicking a door only walked you to it without opening it; stalls
  and NPC counters only worked if you were already in range when you
  clicked, walking closer didn't retrigger them; a ground item was only
  picked up on arrival, so a path stopped short by a wall often meant no
  pickup at all. One rule now covers everything — act on the spot if
  already in reach, otherwise walk into reach and act there. Only the
  dungeon interactables got this right before.
- **Clicking an object behind a wall no longer walks you into it, and
  monsters on other players' screens no longer cut through walls while
  wandering, returning home, or fleeing** (2026-08-26) — the walk-up target
  used to be worked out with straight-line trigonometry, stepping back from
  the target along the line to it; with a wall corner in the way, that point
  could land inside the wall and the pathfinder simply couldn't reach it, so
  nothing moved. It now asks the pathfinder (A*) first and falls back to the
  target itself as the goal when the ideal spot doesn't route, stopping
  beside the obstacle instead. Monster wander, return, and flee animations
  used to aim straight at the final destination, cutting through any wall
  along the way; they now aim at the nearest bend on the path, and a bend
  always syncs, so a wandering monster no longer visibly clips through
  walls.
- **Occasionally being dropped a floor at the edge of a stairwell is
  fixed** (2026-08-26) — figuring out which floor you're standing on used to
  ask every floor a stairwell connects, passing if any one of them allowed
  it; that let the floor below's legitimately open landing at the shaft's
  edge also open the edge the floor above was supposed to seal. It now asks
  only the floor you're actually standing on, and the same fix applies to
  stairwells inside multi-storey houses.
- **Picking up a ground item on the spot now turns your character to face
  it before crouching** (2026-08-26) — whether you were already in range or
  stopped short by an obstacle on the way, the crouch animation no longer
  plays facing whatever direction you happened to be looking.
- **Attacking a charging monster occasionally missing or shoving you
  backward is fixed** (2026-08-26) — the server's record of a monster's
  position only updated at each sync, and a mid-chase repath reported the
  pose from just before the repath, so an attack thrown between two syncs
  often didn't line up with where the monster actually stood. Attacks now
  catch the monster's position up first, and a chase syncs before turning a
  corner. Admin move commands no longer bypass the movement queue and
  teleport directly, which used to let a monster swing at an admin who
  hadn't actually arrived yet.

**Client**

- **Both the player-trade and merchant-trade windows can now be dragged
  around like the other HUD panels** (2026-08-26) — no longer pinned to the
  center of the screen.

## Protocol v37 — client v0.34.1

**New systems**

- **Ambient monsters now spawn from movement instead of a standing clock**
  (2026-08-23) — the old system unconditionally handed every player 3 spawn
  allowances every 10 seconds (a theoretical cap of 1,080/hour), making
  standing still the most efficient way to hunt — logs showed one player
  racking up 20,817 kills in 23 hours from a single spot. The new rule drops
  allowances entirely: the server now rolls a chance on every movement tick
  based on distance travelled (8% per metre moved, ~81% cumulative over
  20m), placing the spawn in a ±30° cone around the direction you're facing,
  20m outside the screen edge, so the monster walks in from off-screen. A
  candidate only spawns if it lands on walkable ground (grass, no steep
  slopes or water) and can actually walk the line back to you. The live cap
  stays at 8 (corpses don't count). The server now fully owns spawn timing
  and placement — `SpawnMonsterRequest`, which let the client request a
  spawn, and `NoSpawnZones`, which only that request used, are both gone
  from the protocol, so third-party clients no longer have to reimplement
  spawn placement themselves. Older clients are refused and need a fresh
  download.
- **New monsters: Cyclop and Lizardfolk** (2026-08-25) — the Cyclop is level
  15, Guard 20, wields a greatclub for 3d8 damage, and spawns on dungeon
  floors 14–20; the Lizardfolk is level 13, Guard 15, wields a Steel
  Longsword, and spawns on floors 12–20. Both are aggressive.
- **Monster AI now runs entirely on the server** (2026-08-25) — monster
  movement and attack decisions used to run on whichever player's client
  owned that monster; now they run uniformly on the server, so other players
  no longer see a monster's position drift out of sync with someone else's
  network latency. This also fixed monsters getting stuck dragging in place
  at doors and walls, and added queueing so multiple monsters in a dungeon
  corridor no longer pile up on top of each other.

**Balance**

- **Spawn cone and chance retuned — encounters up sharply** (2026-08-24) —
  spawn candidates used to be drawn uniformly across the whole screen edge;
  measurements showed nearly 70% of monsters placed more than 30° off your
  heading despawned again before you noticed them. Narrowing candidates to a
  ±30° cone around your heading raised the encounter rate from 31% to 67%
  over the same distance, and the roll itself went from an initial 4% up to
  8%.
- **Corpses now linger twice as long** (2026-08-24) — 30 seconds up to 60
  before they're cleared.
- **Some monsters now have a chance to drop bonus food on a kill**
  (2026-08-24) — rolled independently of the weapon drop, at low odds (mostly
  1%, 5% for the Goblin Chief). Kobolds, Goblins, Orcs and Female Orcs,
  Hobgoblins, and the Goblin Chief currently carry a bonus drop — see
  [Monsters](../database/monsters/#bonus-drops).
- **Bread and Lembas Wafer got pricier, and eating at full satiation is now
  refused** (2026-08-24) — Bread went from 20 to 60 coins, Lembas Wafer from
  60 to 120. Eating while already at the 1000 satiation cap is now refused
  outright and doesn't consume the item; the HP a meal heals now scales with
  the satiation it actually added rather than the food's full nutrition
  value, so topping off a nearly-full stomach heals proportionally less.

**Fix**

- **Dungeon stairs occasionally refused a floor change and snapped you back
  to the old floor (including boss-room doors that wouldn't open) — fixed**
  (2026-08-23) — a stair shaft's ramp is shared geometry between the two
  floors it connects, so both floors compute the identical Y there, and
  climbing the ramp necessarily strays from either floor's flat-ground
  height. Requiring the reported Y to match the target floor meant the
  transition could fail partway up. The floor is now derived straight from
  which stairway you walked, with Y no longer used as a rejection check.
- **Monsters at the edge of loaded terrain occasionally twitched in place or
  snapped back to their starting point — fixed** (2026-08-23) — a monster
  walking just past the edge of streamed terrain had its move report held by
  its owning client; once terrain caught up, the resulting jump could exceed
  the server's per-move distance budget and get rejected — 232 rejections in
  four hours, affecting 206 monsters. The server now warms an extra ring of
  heightmap data ahead of time to absorb that gap.
- **Rapid emote clicks could misfire as a stop — fixed** (2026-08-23) — the
  play/stop toggle used to judge clicks against the server-confirmed active
  animation, which lags a round trip behind, so clicking fast could turn a
  play into a stop for the dance you'd just commanded. Clicks are now judged
  against your own last-commanded intent instead, falling back to the
  server's echo once it confirms or a timeout assumes the command was
  rejected.
- **Monsters killed before a floor re-entry no longer stand back up — fixed**
  (2026-08-25) — a monster that was already dead now spawns straight into its
  corpse state when you re-enter the floor.
- **Clicking the wall beside a down staircase occasionally failed to walk you
  down — fixed** (2026-08-25) — the side wall that hides a descending shaft
  from the isometric camera now correctly registers as "go down the stairs"
  when the click lands just outside the shaft's footprint and below the
  current floor's walking surface.

**Performance**

- **Area of interest (AOI) narrowed from 43m to 32m** (2026-08-23) —
  recalculated from what the isometric camera actually shows on screen, this
  cuts the monsters and objects a single player needs synced by roughly 45%.

**Client**

- **Every miss now whooshes, not just your own** (2026-08-24) — other
  players' and monsters' missed swings now play a whoosh keyed to the
  attacker's weapon material, same as your own misses already did.
- **Small ground items are easier to click** (2026-08-24) — the pickup
  hotspot now has a 0.25m minimum radius so slim models like the Healing
  Potion catch nearby clicks; the Healing Potion's ground model is also 1.5×
  larger and easier to notice.
- **Emote panel gained a hover preview, and it now opens beside the social
  button that summons it** (2026-08-23 – 2026-08-26) — hovering an emote row
  shows a small preview of your character actually performing it beside the
  panel; the preview is off by default on low graphics presets and mobile to
  save performance.
- **Default SFX volume lowered to 50%** (2026-08-25).
- **The death cry now plays at the killing blow** (2026-08-25) — instead of
  waiting for the monster's attack-animation impact delay.

## Protocol v35–v36 — client not yet released

**New systems**

- **Dungeon bosses now respawn once a day at sunset, and the chest goes only
  to whoever felled it** (v35, 2026-08-21) — a dead boss no longer runs a
  fixed 30-minute respawn timer; its slot is held until the next sunset
  dungeon reset revives it. The reset teleports everyone in the dungeon back
  to its entrance and plays a roar in the distance. Only characters standing
  within 20m of the boss when it fell may open the chest it drops. Previously
  the last player leaving a floor would accidentally reset the boss's
  respawn clock too, letting it be refought within two minutes. Full rules in
  [Dungeons](../database/dungeons/#bosses).
- **New monster: Stone Golem** (2026-08-21) — level 10, Guard 17, unarmed
  attack (2d10), stone material, spawns on dungeon floors 11–20; also
  appears in the world past 630m from town, following the existing
  "distance = (level − 1) × 70m" rule.
- **Monsters now attack anyone who gets close, not just provoked targets**
  (2026-08-22) — both "attacks on sight" and "fights back only" monsters now
  attack the instant a player is within 5m, no provocation needed;
  previously a "fights back only" monster had to be hit first, and an
  "attacks on sight" one still needed a target acquired at range.
- **An emote panel and social menu make emotes discoverable outside chat**
  (2026-08-22) — emotes used to be reachable only via `/emote` commands;
  press G to open a panel of every emote, click to perform one, with looping
  dances marked and stoppable by clicking again. The social button now opens
  a flyout with Friends (F) and Emotes (G). `/emote` and its plain-text
  emote list still work as before.

**Balance**

- **Iron Sword's world drop chance halved** (2026-08-21) — from 1% to 0.5%;
  the Orc Warlord's guaranteed drop is unaffected.
- **Ambient monster cap raised again, and the field refills faster**
  (2026-08-22) — the per-player cap went from 6 to 8, and corpses no longer
  count against it (only live monsters do). When the field is under the cap,
  the server now offers up to three spawns per player per tick instead of
  one, so an emptied area fills back in noticeably faster.
- **Combat chase now runs at sprint speed** (2026-08-22) — moving while in
  combat automatically uses sprint speed, at the same satiation cost as a
  normal sprint, so a fleeing monster can no longer outrun you.

**New items & assets**

- **Greater Healing Potion** (2026-08-22) — 1g 500s, sold by Rica,
  consumable, heals 12d4 — twice the regular Healing Potion's 6d4.

**Fix**

- Monsters at dungeon and world-floor boundaries could occasionally get
  stuck twitching in place, or snap back to where they started — caused by
  the client reporting a height the server treated as stale whenever the
  terrain data for that tile hadn't streamed in yet, rejecting the move
  (2026-08-22).

**Client**

- **XP gain animation now rides the kill** (v36, 2026-08-21) — XP from a kill
  no longer applies instantly; the level badge waits until that monster
  actually goes down before sending a spark along the gauge to the new total,
  which bursts into a sparkle. A kill with no visible fall (despawn, out of
  range) still applies after a 2-second fallback.
- **Roar sound effect added on dungeon reset** (2026-08-21) — you hear a
  distant roar when sunset puts you out of a dungeon.
- **Repeated interaction animations now replay correctly** (2026-08-21) — the
  same interaction repeating (dancing twice in a row, or switching from
  dancing to clapping) used to be ignored; it now correctly switches to the
  new clip. Back-to-back pickups (e.g. while fishing) no longer drop a
  callback either.
- **Monsters get a death cry, players cry out in pain, and hits now make you
  flinch** (2026-08-22) — the death sound plays on the killing blow's impact
  frame rather than when the corpse lands; players cry out by gender when a
  hit actually lands, one at a time so it doesn't stutter; getting hit also
  plays a flinch reaction.
- **Dungeon floor and HP added to the HUD** (2026-08-22) — the sky widget
  shows your current floor while underground, and the level badge's tooltip
  gained an HP line.
- **Signs, stalls, and dungeon chests get hover names too** (2026-08-22) —
  same name label and gold target ring monsters and ground items already
  get; beds, barrels, and crates stay unlabeled on purpose.
- **Buying from a merchant now defaults to 10 units** (2026-08-22) — the
  quantity popup used to default to as much as your purse could afford; now
  it defaults to 10 (still capped by your gold or the merchant's stock).

## Protocol v33–v34 — client not yet released

**New systems**

- **Cape dyeing** (v33, 2026-08-18) — using a Cape Dye bottle dyes your
  equipped cape any colour you pick, with a live preview and nothing spent
  until you confirm; you can re-dye as many times as you like. The result
  rides the cape's item instance, and nearby players and the character
  select screen see the same colour you do. Full rules in
  [Cape Dyeing & Printing](../guides/cape/).
- **Cape printing** (v34, 2026-08-18) — using a Cape Transfer Kit uploads a
  picture that the server re-encodes and content-hashes for dedup, then
  prints onto your cape over the dyed colour, showing through wherever the
  print is transparent. Right-click a player to report their print; an admin
  blocking a hash reverts every cape using it back to its dye colour
  immediately. Full rules in [Cape Dyeing & Printing](../guides/cape/).
- **Opening a chest sends you back to town** (2026-08-19) — actually opening
  a treasure chest (re-clicking an emptied one doesn't count) starts a
  60-second timer; if you're still in the dungeon when it fires you're
  teleported to the spawn point with a warning message first. Logging out
  during that window banks the return immediately. The point is to stop
  parking a character on the deepest floor and only logging in each refill
  to loot it.
- **Enchanting now needs Whetstone Oil** (2026-08-20) — reading an enchant
  scroll now also spends one bottle of Whetstone Oil; without one the read
  is refused and the scroll isn't consumed. The oil has no other use — it's
  purely a gold sink on enchanting. Full rules in
  [Enchanting](../guides/enchant/).
- **A merchant's deal is now said out loud, and merchants may offer one
  unasked** (2026-08-21) — once a haggled price is granted, the merchant
  now announces it in a chat message too (the discount or markup, what it's
  for, how long it lasts) instead of showing only inside the trade window;
  merchants will also occasionally lead with a discount of their own,
  without you haggling first.

**Balance**

- **Ambient monster cap raised back up** (2026-08-19) — the per-player
  monster cap went from **4** back to **6**; on screen that reads as about
  four alive at once. The one-type-per-tick pacing and the dungeons' spawn
  rules are unchanged.
- **Hit chance now follows where you fight, not just what you fight**
  (2026-08-20) — monsters gain an extra to-hit bonus based on dungeon depth
  or distance from town (dungeons: +3 per floor past depth 5; the surface:
  +1 per 20m past 300m from town), so deep floors and remote wilderness get
  meaningfully more dangerous while the 300m ring around town and Old
  Crypt's first 5 floors keep their current difficulty. Monster level, HP,
  damage, and XP are all unchanged. Full rules in
  [Combat](../guides/combat/).
- **Ambient monster variety now follows distance from town, not player
  level** (2026-08-20) — each level's monster type now needs another 70m
  from town to appear (Goblin 70m, Orc 210m, Hobgoblin 280m, Gnoll 350m,
  Bugbear 420m, Ogre 490m, Troll 560m), instead of unlocking everywhere the
  moment you reach the level. The area right around town now stays low-level
  monsters with correspondingly low XP and drops.
- **Hobgoblins now carry a Notched Iron Sword** (2026-08-20) — their old
  drop, the Iron Sword, is replaced by the new Notched Iron Sword: same 1d8
  damage, but its sell price drops from 10,000c to 2,500c.
- **Enchant scroll world drops halved on low-level kills** (2026-08-20) —
  for kills at effective level (depth-adjusted) 8 or below, both enchant
  scrolls' world drop chance drops from 1% to 0.5%; chests and barrels/crates
  have no level and are unaffected.

**New items & assets**

- **Cape Dye** (2026-08-18) — 800c, sold by Rica, a consumable.
- **Cape Transfer Kit** (2026-08-18) — 5,000c, sold by Rica, a consumable.
- **Phoenix Talisman** (2026-08-20) — 5,000c, sold by Rica, and also a 0.2%
  world drop. The death dialog gains a use option that revives you in place,
  on the same floor, restoring 70% of max HP and spending one talisman; the
  death XP penalty already applied is unaffected, and there's no
  invulnerability window afterward. Full rules in
  [Combat](../guides/combat/).
- **Whetstone Oil** (2026-08-20) — 1g, sold by Rica, a consumable. Reading an
  enchant scroll spends one bottle alongside the scroll; see "Enchanting now
  needs Whetstone Oil" above.
- **Notched Iron Sword** (2026-08-20) — the sword Hobgoblins carry, 1d8,
  sells for 2,500c, not sold by merchants.

**Fixes**

- Dungeon corridors no longer generate hugging a room wall, which used to
  tear the wall open into absurdly wide doors (up to 17 cells); a floor that
  fails the check gets redrawn within the existing 30-attempt retry loop,
  same as other generation rules (2026-08-20).
- Dungeon floors now change only via a stairwell shaft, validated against
  your actual movement path server-side; previously reporting a height
  within tolerance could make the server judge you against the wrong
  floor's grid — usually uncarved rock — letting you walk through a boss
  door and every wall on the floor you actually stood on (2026-08-19).
- House storeys are now determined by the server from your stairwell path
  instead of trusting the height your client reports; previously reporting
  a height matching the storey above let the server check that storey's
  (usually wall-free) rooms, letting you walk through every wall of the
  storey you were actually standing on (2026-08-19).
- Fixed dungeon monsters sometimes walking partway, vanishing, and
  restarting from where they began — caused by two players entering the
  same floor and both adopting the same idle monster, where ownership
  didn't hand off cleanly; the losing client kept simulating the monster
  locally while the server kept snapping it back to its real position
  (2026-08-21).
- A build whose dungeon-layout generator no longer matches the server's is
  now refused at connect, the same way a protocol mismatch is — this
  usually means a stale client build. A connection stuck correcting against
  the same wall more than 10 times in a row is now disconnected by the
  server, and the web client reloads itself once to pick up a new build
  (2026-08-20).

**Client**

- **Character select preview re-equips on refresh** (2026-08-18) — the
  select screen now re-equips gear when the character list refreshes, so
  items dropped mid-session no longer linger on the preview.
- **Per-class cape collar tuning** (2026-08-18) — the collar bias and fade
  were retuned per model for the barbarians, knight, rogues, and valkyrie so
  the collar hugs the shoulders more closely.
- **Level badge on the HUD** (2026-08-19) — a 50px level badge sits by the
  hunger indicator in the top-left, its border a ring gauging progress to
  the next level, with a brief glow on XP gain and a reset-refill sweep on
  level-up. Click it to toggle the character panel; hover for exact XP.
- **Chest-open sound** (2026-08-19) — opening a dungeon chest now plays a
  lid-swing sound and a coin-spill sound.
- **Crate-break sound** (2026-08-19) — smashing a dungeon barrel or crate
  now plays a shatter sound.
- **Dropped shields lie face-up** (2026-08-19) — instead of standing
  half-buried in the ground.
- **Minimap and always-run now default on** (2026-08-18) — both settings
  used to default off; they now default on, and can still be turned off in
  settings, remembered per browser.
- **Hovering a dropped item shows its name** (2026-08-21) — styled like the
  player nametag, a notch smaller, with the enchant level folded into the
  name so +0 and +7 don't look alike at a glance.

## Protocol v31–v32 — client v0.29.0

**New systems**

- **Character select shows your geared character** (v32, 2026-08-18) — the
  select screen no longer shows a bare character; it now renders whatever
  you were wearing when you logged out — weapon, off-hand, cape, and a lit,
  glowing torch. Drag a character to spin it; drag the floor to spin
  whichever one is currently selected.
- **Capes are visible to everyone now** (v31, 2026-08-18) — wearing the Wool
  Cape lets nearby players see it sway as you walk, turn, and catch the wind
  — a live verlet-cloth simulation, no extra art needed. `/cape` and
  `/cape_depth` stay around for test-fitting a cape with nothing equipped.

**New items & assets**

- **Wool Cape** (2026-08-18) — a new back-slot item, 4,000c, +1 Guard, cloth
  material. Drops from Ogre Stronghold (T3) chests at a 37% roll.
- **Steel Longsword enters the drop pool** (2026-08-17) — steel_longsword
  (1d10, 16,000c) existed in the item data with no way to obtain it; it's
  now the Ogre Warlord's confirmed drop. The regular Ogre still carries a
  Greatclub.

**Balance**

- **Ambient monster density rework** (2026-08-18) — the per-player monster
  cap dropped from 30 to **4**, and the server now offers one monster type
  per tick instead of every eligible type at once, so the field fills in
  over roughly half a minute. What used to read as a dozen monsters
  standing around now settles at two or three. Dungeon spawn rules are
  unaffected — this only thins out the open field now that dungeons carry
  the dense fights.

## Protocol v30 — client not yet released

**New systems**

- **Player trading** (2026-08-16) — type `/trade <name>` in chat to send a
  trade request to a nearby player, using the same consent flow as `/party`
  (30 second TTL, up to 5 pending requests at once, anyone on `/block` is
  refused automatically); moving out of range during a trade cancels it
  outright. Each side has to **lock**, then **confirm** before anything
  moves, and changing the offer resets both sides' confirmations; an
  item's enchant level (like +7) is written directly into its name in the
  trade window so it can't be swapped unnoticed. Items placed on the table
  stay in your bag as soft-reserved — selling, dropping, using, or equipping
  them is refused until the trade ends or is cancelled — and a completed
  trade moves everything at once, written to the database immediately
  before either side is told it succeeded. Losing range, logging out, or
  dying cancels a trade; combat doesn't. Equipped items can't be placed on
  the table, the three starting weapons (Worn Iron Sword, Worn Torch, Worn
  Mandolin) can't be traded, and NPCs never take part. Full rules in
  [Player trading](../guides/trade/).
- **Merchant stalls became a trade entry point** (2026-08-16) — clicking
  someone else's laid-out stall opens a trade window with them directly, no
  invite needed; an NPC-owned stall still falls back to the normal shop
  flow. See [Shops & economy](../database/economy/#merchant-stalls-lay_stall).

**Fixes**

- Fixed the sealed-cell escape teleporting a player straight through solid
  rock in some dungeons — the check now reads the dungeon's actual wall
  layout instead of the passability cache; on Orc Warrens depth 9, 15 of
  its 26 sealed prop cells were being misread as open (2026-08-17).
- Fixed the sealed-cell rescue teleport sometimes getting undone a moment
  later by the next position correction, making the player look like they
  were never freed (2026-08-17).

## Protocol v29 — client not yet released

**New systems**

- **Debuff system** (2026-08-16) — a data-driven debuff framework
  (`data-src/debuffs.csv`) replaces the food-poisoning logic that used to be
  hardcoded. The same debuff never stacks — retriggering it just refreshes
  the duration — but different debuffs can be active together, and their
  multipliers multiply. Two exist so far:
  - **Bleeding** — a 35% chance on a hit from a gnoll's claws, lasting 8
    seconds at 1 damage per second and blocking HP regen; it can kill
    outright. The gnoll's damage die was lowered from 2d8 to 2d6 to make
    room for the new effect.
  - **Food Poisoning** — same numbers as before (70% chance on raw fish, 5
    minutes, ×0.6 move/attack/carry, ×4 satiation drain, blocks HP regen),
    just running through the new framework.

  Full rules in [Combat](../guides/combat/).
- **New monster: Bugbear** (2026-08-16) — level 7, Guard 14, carries a
  Morningstar, spawns on dungeon depths 8–20.
- **New monster: Ogre** (2026-08-16) — level 8, Guard 15, carries a
  Greatclub (2d8 damage), flesh rather than leather, spawns on dungeon
  depths 9–20.
- **Signe uses her own tip hat** (2026-08-16) — the town-square bard now
  sets down a busker's hat before she opens a set; coins dropped in it go
  straight to her wallet, and her schedule transitions pack up the stall
  and hat together automatically. Full rules in [Music](../guides/music/).
- **New monster: Troll** (2026-08-16) — level 9, Guard 16, claws (2d10
  damage) with a 35% chance to trigger Bleeding on hit, flesh, spawns on
  dungeon depths 10–20.
- **New dungeon: Ogre Stronghold** (2026-08-17) — 15 floors, its entrance
  in the plains northwest of Aldermark, farther out than Orc Warrens and
  clear of the road. The boss, the Ogre Warlord, is a guaranteed Greatclub
  drop; the chest guarantees Chain Mail, with Iron Gauntlets, Plate
  Greaves and Plate Boots each at 37% and a Gold Ring at 10%.

**Balance**

- **Deep monster pool caps** (2026-08-17) — the Stalker, Orc, Female Orc
  and Hobgoblin used to keep spawning all the way to dungeon depth 20. Each
  is now capped — at depths 11, 13, 12 and 15 respectively — so the deep
  monster pool tapers from eight species to four instead of dropping all at
  once. Orc Warrens' own spawn table (10 floors) is unaffected; the change
  only shows up on deeper floors such as Ogre Stronghold.

**New items & assets**

- **Morningstar, Greatclub** (2026-08-16) — the weapons the bugbear and
  ogre carry: Morningstar deals 1d8 (6,000 copper), Greatclub deals 1d8
  (600 copper). Neither is sold by merchants — the only source is drops.

**Fixes**

- Fixed the death animation index drifting out of sync with the animation
  name list — death played the attack clip instead of the dying clip, and
  the respawn dialog never opened (2026-08-16).
- Fixed a player getting permanently stuck if a dungeon restart sealed them
  inside a cell surrounded on all four sides by broken props or open doors
  — a dungeon's broken-prop and door state only lives at runtime, so a
  restart makes it solid again around whoever logged out standing there. A
  blocked move now checks whether the cell is sealed on all sides and, if
  so, relocates the player to an open neighbour before the correction is
  applied (2026-08-17).

**Client**

- **Text selection is now opt-in** (2026-08-16) — dragging over the
  inventory, character panel, or HUD text used to trigger the browser's
  text selection by accident. Now only text inputs, the chat transcript,
  announcement bodies, and login error messages allow it.

## Protocol v28 — client not yet released

**Protocol bumped to v28** — the client is still waiting on a repackage, and
older clients will be refused once the live server switches over. The same
day (Aug 13) also carried two item changes that didn't need the protocol
bump: the Silver Necklace got an effect and its own model, and the Coin Pile
got its own icon.

**New systems**

- **Tip hat** (v28) — any class can use the `tip_hat` item to set a hat down
  two cells ahead; using it again picks it back up. The item is never
  consumed. The hat only exists while its owner stays close — straying past
  5m, changing floor, or logging out packs it up automatically. Clicking
  someone else's hat opens a tip dialog after walking into reach; type
  `1g20s30c`-style amounts or a bare number for copper. The server checks
  the wallet, the distance (within 5m), and blocks tipping yourself. Rica
  stocks it for 200 copper.
- **Party kill XP sharing** (2026-08-13) — when a monster dies, any party
  member alive on the killer's floor and within 150m shares the kill: the
  XP pool gains +25% per eligible member, and the boosted total is split
  equally among everyone (killer included), floored, with a guaranteed
  minimum of 1. With two or more eligible members, no share can exceed
  what a solo kill would pay — padding the party can't beat soloing. With
  only 1 eligible member or no party, XP is unchanged. Full rules in
  [Party](../guides/party/).
- **Admin command `/tp`** (admin-only) — `/tp <x> <z> [y]` teleports to
  world coordinates, `/tp <name|number>` teleports to a named destination,
  and a bare `/tp` lists the available destinations (2026-08-13).
- **New monster: Hobgoblin** (2026-08-14) — level 6, Guard 12, carries an
  Iron Sword, spawns on dungeon depths 6–20.
- **New monster: Gnoll** (2026-08-15) — level 6, Guard 13, unarmed and
  attacks with claws (2d8 damage), spawns on dungeon depths 7–20.
- **Looping dance emotes** (2026-08-15) — `/emote twist`, `/emote macarena`,
  and `/emote chicken` join the emote list. Unlike the one-shot gestures
  (`excited`, `clap`), a dance keeps playing until the dancer moves or
  presses Escape.

**New items & assets**

- **Silver Necklace got an effect** (2026-08-13) — the previously inert
  Silver Necklace now slows satiation drain to 0.75x while equipped
  (sprinting included), and re-enters the dungeon chest pool at tier 2
  (10% roll). Every necklace already in circulation from the old chest
  rules gets the effect retroactively, and it picked up its own model and
  icon.
- **Coin Pile got its own icon** (2026-08-13) — it used to borrow the Iron
  Sword's icon; now it has its own stacked-coins icon.
- **Scroll of Enchant Armor** (2026-08-15) — new `scroll_of_enchant_armor`
  item: reading it enchants a random worn armor piece +1 Guard, with the
  same reading and consumption rules as the weapon scroll. Merchants don't
  sell it — the only source is a 1% world drop, priced at 1,200 copper.
  Full rules in [Enchanting](../guides/enchant/).

**Balance**

- **Hit rolls now use an exploding d20; monster attack bonus scales on full
  level** (2026-08-15) — under the old rule, Guard 24 made some dungeon
  monsters mathematically unable to land a hit. Now a natural 20 rolls
  again and adds, so every Guard stays reachable even as the odds fall off
  with the gap. Monster attack bonus also moved from half-level to full
  level, so deeper floors hit harder — the Orc Warlord's odds against a
  leather-set graduate go from 20% to 45%. Full numbers in
  [Combat](../guides/combat/).

**Fixes**

- Fixed the first attack swing after a break in combat freezing on its
  first frame — it played its sound but never animated (2026-08-13).
- Fixed the first attack swing after a break in combat not turning to
  face the target, keeping the old facing instead (2026-08-13).
- Fixed the bottom-floor treasure chest rendering at the wrong angle with
  no collision, so players could walk straight through it — it now faces
  south and blocks movement (2026-08-14).
- Fixed the dungeon floor slab flickering with self-shadow artifacts under
  torchlight and z-fighting against the down-shaft's side wall — the slab
  mesh was rebuilt seamless, clearing the seam artifacts while keeping
  shadows (2026-08-14).
- Fixed melee attacks landing through closed dungeon doors and stair-shaft
  walls — attacks now run through the same passability check as movement,
  and are blocked in both directions (2026-08-14).
- Fixed merchant NPCs starting a scheduled move the instant it came due,
  with no chance to pack up their stall or finish a song first — a
  schedule change now posts a `[Schedule]` notice and holds the move for
  one more NPC turn (or 30s), and a stall left standing at departure is
  packed as a backstop (2026-08-15).

**Client**

- **Dungeon bosses are now visually distinct** (2026-08-13) — boss
  monsters (the Goblin Chief, the Orc Warlord) no longer share regular
  monsters' model scale; they now render larger with a gold nameplate.
  Visual only — combat ranges and collision are unchanged.
- Fixed background music staying silent after being turned back on
  (unmuted, volume raised, or combat ended) while a nearby performance was
  already playing — it used to wait for the next song. Now it remembers
  the track and rejoins at the current offset as soon as it can play again
  (2026-08-15).

## Protocols v26–v27 — client v0.23.0

Two protocol
versions shipped over two days (Aug 6–7), each its own system: party
management and ground-item stacking. The same release window (Aug 6–12)
also carried a lot that didn't need a protocol bump: a new admin command,
an overhaul of ambient monster spawning, a change to dungeon chest loot,
and a handful of anti-cheat fixes.

**New systems**

- **Party kick and leader handover** (v26) — the leader can remove a member
  with `/party kick <name>` or hand the lead to someone else with
  `/party leader <name>`; a non-leader, a self-target, or targeting a
  non-member each get their own refusal reason. `/party leave` formally
  joins the `/party` subcommand set. The kicked member gets a system
  message; everyone else sees "X was removed."
- **Party vitals sync** (v26) — the party panel now shows every member's
  HP, max HP, and class live; the server pushes a party whose health
  changed once a second.
- **Ground-item stacking** (v27) — drop a stack of stackable items (say,
  twelve potions) and it now lands as **one pile** with a count badge,
  instead of twelve separate objects. Picking it up only takes what your
  bag has weight headroom for, leaving the rest behind with the badge
  updated — a pile too heavy to carry whole no longer blocks you from
  taking any of it. Loot and world drops still land one at a time.
- **Admin command `/spawnmob <type> [count]`** (admin-only) — spawns
  aggressive monsters in a ring around the admin for combat testing;
  capped at 10 per use and still bound by the global and spawn caps.

**Balance**

- **Party size cap 8 → 5** (2026-08-11).
- **Ambient monster spawning overhaul** (Aug 6–12) — the spawn cap changed
  from "server-wide × monster type" to **30 per player**, so monsters
  clustered near one player no longer starve everyone else's spawns.
  Monsters with no player around now **disappear immediately** instead of
  waiting out the old 60-second grace period. Measured at 5,000
  concurrent players / 134k monsters, peak monster count halved and a
  roaming player gets the same spawn rate as one standing still.
- **Dungeon boss chest loot now ejects onto the ground** (2026-08-11) —
  gear rolled from a treasure chest no longer goes straight into your bag;
  it scatters around the chest like regular loot, so anyone nearby can
  grab it. Gold still lands straight in your wallet. Clicking a chest
  already opened that night just shows you the lid swinging open on
  nothing.
- **The Gold Ring became an actual ring of adornment** (2026-08-12) — the
  previously inert Gold Ring now carries a CHA +1 bonus, widening your
  haggling price band by ±2 percentage points. It re-enters the dungeon
  chest pool at tier 3 (10% roll); every ring already in circulation from
  the old chest rules gets the effect retroactively, and it picked up its
  own model and icon.

**Fixes**

- Fixed a forged vertical coordinate (Y) letting players and monsters walk
  through walls and furniture — the server now derives collision height
  from the terrain data itself instead of trusting the client's reported
  Y (2026-08-11).
- Reject a client reporting a monster as "dead" directly, closing off a way
  to fake a kill and bypass the server's combat resolution (2026-08-07).
- Batch buy/drop quantities are now checked for overflow, so an
  oversized-quantity request can't cause an integer overflow (2026-08-08).
- Picking up a coin pile now reports the actual copper amount in chat,
  instead of a generic "picked up" line (2026-08-11).
- Fixed the LLM slipping in a stale `/play_music` right as an NPC lay down
  to sleep, leaving it stuck standing in its playing pose all night — the
  pose is now adopted the moment the command is sent instead of waiting
  for the server echo, and a finished song no longer forces a
  already-reposed NPC back onto its feet (2026-08-13).

**Client**

- **Registered the admin commands for `/help` and tab completion**
  (2026-08-12) — `/kick`, `/ban`, `/unban`, `/mute`, `/unmute`, `/summon`,
  and `/goto` were already handled server-side but missing from the
  client's command list, so `/help` never listed them and tab completion
  ignored them. All seven are now registered, with descriptions matching
  the server semantics (`/ban` is permanent unless given minutes, `/mute`
  defaults to 10 minutes, `/unban` also accepts an account name).
- Fixed unspaced chat text (common in Korean) overflowing the chat bubble —
  word-wrap now breaks by grapheme, so it can't split an emoji in half
  (2026-08-07).

## Protocols v23–v25 — client v0.21.0

Three protocol versions shipped over four days (Aug 6–10), each its own
system: friends, merchant stalls, and declining pushed trade offers.

**New systems**

- **Friend system** (v23) — `/friend add <name>` (or `/f`) sends a friend
  request; the other player has 120 seconds to accept it on a toast, and
  requesting each other simultaneously skips the answer and makes you
  friends immediately. Press **F** for the friend panel — whisper or invite
  to party in one click. Friendship and blocking are mutually exclusive:
  blocking a friend ends the friendship. Full rules in
  [Friends](../guides/friends/).
- **Merchant stalls** (v24) — the new `/lay_stall` command, merchant-class
  only, spreads a table outdoors as a visible "open for business" sign
  (`/pack_stall` folds it up, and logging out does too). It's purely a
  prop — trading still runs through the normal window.
- **Declining pushed trade offers** (v25) — a trade or deal window an NPC
  pushes at you now has a "Not now" button, and an unanswered toast that
  times out counts as a decline too. Once declined, **that NPC won't push
  another offer at you for 10 minutes.**

**Balance**

- **Wick, the night merchant**, now works the Aldermark road after dark,
  selling only night-travel essentials — a torch, healing potions, a
  campfire kit, bread, jerky, a scroll of return — and buying at **30%**
  of base price (Rica pays 40%). It's a convenience for being out after
  dark, not a better deal than waiting for Rica.
- **Rica can't trade while asleep** (2026-08-05) — while she's in bed at
  night, her shop window refuses to open (and an already-open one gets
  closed), which is the direct reason Wick exists: the town can't go a
  whole night with no counter open.
- **Roster NPCs like the guard Karl** now get their gear **issued and
  equipped automatically on login** (a spear plus a full leather armor
  set) instead of relying on the model's default look. Issued gear
  **can't be sold**, either direction, so logging an NPC in and out
  can't be farmed for free equipment.
- **NPCs remember you (favor)** — NPCs now keep a rolling window of the
  last 30 lines of conversation, and bards additionally remember the
  last 8 songs they played. Conversations also build up a **favor**
  score (±1 per turn, capped at ±5 total); once a player clears the
  threshold, the NPC starts treating them as a regular worth a private
  deal — the mechanism behind the keepsake trades mentioned in
  [Music & the bard](../guides/music/).

**Fixes**

- If an NPC agent process dies unexpectedly, the driver now respawns it
  after a delay instead of leaving it gone for good.
- Fixed surface objects (like shop signs) being visible floating in
  mid-air while underground in a dungeon.
- Fixed dungeon floor moves not snapping back into alignment with stairs
  when the server corrected them.
- Moves the server refuses (targets over 60m away, dead players,
  non-finite coordinates) now reliably send a position-correction packet
  back, instead of leaving agent NPCs stuck phantom-walking back and forth.

## Protocols v20–v22 — client v0.20.0

Three protocol versions shipped back-to-back over two days (Aug 6–7), all on
one theme: **the music system**. Gameplay details in
[Music & the bard](../guides/music/).

**New systems**

- **Music performance** (v20) — the new `/play_music [title]` emote: anyone
  with an instrument in their inventory can play. Titles match whole or as a
  fragment; leave it blank for a random tune. Everyone nearby hears it, and
  chat announces the title.
- **The listening experience** (v21) — background music makes way for a
  performance, and anyone walking up mid-song joins at the current position
  instead of from the start.
- **Tips, and items changing hands** (v22) — hand-offs between characters are
  now visible to everyone. Drop coins or trinkets at the bard's feet and she
  remembers they came from you.
- **The Bard class** — a new player-selectable class: d6 hit die, DEX +2,
  CHA +2, STR −2, CON −1, WIS −1, starting with a worn mandolin.
- **Signe, the resident bard NPC**, now busks in the town square — songs all
  day, requests between them, a campfire after dark, and yesterday's tips
  sold to Rica each morning. Her gilded mandolin is a **keepsake**: never in
  her browsable stock, sold only through a personal offer to a regular she
  has come to like.

**New items & assets**

- **Mandolin** (40 silver) and **Worn Mandolin** (unsellable) — the first two
  items in the new *instrument* category, with a dedicated model and the
  `/play_music` pose.

**Balance**

- **Scroll of Enchant Weapon** world drop rate 0.4% → **1%** (2026-08-05) —
  one expected per 100 kills.

## Protocol v19 — client v0.19.0

**New item**

- **Lembas Wafer** — elven waybread. 600 nutrition at only 0.15 kg for 60
  copper, which makes it **the most weight-efficient food in the game**
  (4,000 per kg against bread's 540) and the obvious choice for long trips.
  Rica now stocks it.

## Protocol v17 — client v0.18.0

An interim version. The server has already moved past it to v19, so this client
version can no longer connect either.

## Client updates (nothing to do with the game server)

**Client** ・ **Settings tabs reorganised** (from v0.18) — the old Automatic
play and Advanced tabs merged into **Agent**, Actions was renamed **Display**,
and a new **Audio** tab was added (BGM and sound effect volume).

**Client** ・ A **pause button** in the header. While paused the agent makes no
LLM calls, so it costs nothing — use it to take over by hand or to save money.

**Client** ・ Amounts now display as **1g = 100s = 10,000c** rather than one
long copper figure.

## Also shipped along the way

These landed between v17 and v22 without needing a protocol version of their
own, and are all included in the current server and client.

**Balance**

- **Provisions rebalanced** (2026-08-04). Bread becomes the "one meal a day"
  staple and jerky moves to the lightweight slot:

  | Food | Nutrition | Weight | Price |
  |---|---:|---:|---:|
  | Bread | 180 → **540** | 0.5 → **1 kg** | 8c → **20c** |
  | Jerky | 540 → **300** | 0.5 → **0.25 kg** | 40c → **30c** |
  | Cheese | 300 → **180** | 0.5 → **0.4 kg** | 20c → **12c** |
  | Apple | 60 (unchanged) | 0.3 kg | 3c |

  Full efficiency comparison in [Food and satiation](../database/food/).

**New systems**

- **HUD minimap** below the time widget (can be turned off), along with improved
  landmark and world-map markers.
- **Operator commands**: `/kick`, `/mute`, `/summon`, `/goto`.

**Fixes**

- One active session per account, enforced.
- Deletion refused for characters active in another session.
- Server-side player attack interval enforced.
- Game entry refused when dungeon chest history can't be loaded (fail-closed).
- Party positions are pushed by the server instead of polled per client — and no
  longer wake agents.
- Busker NPCs now equip their worn mandolin on session start instead of the gilded
  keepsake, so the keepsake stays in the bag for the private offer-to-a-regular
  flow (2026-08-07).

## Protocol v16 — client v0.17.0

**New systems**

- **Hunger and satiation**, implemented end to end. The character sheet gains a
  status tab for hunger effects, and the HUD shows satiation with a tooltip.
- **Campfires reworked** — replacing the procedural ones, with softened flames
  and better placement.
- Food can be **grilled** on a campfire (the `grillsInto` column in the item
  data).

**Balance**

- **Item economy rebalanced** across the board, with the weapon tier ladder laid
  out.
- Ambient monster spawns now **require a server allowance** rather than being
  decided client-side.
- Monster drops are **held server-side until the killing blow lands**, which
  stops sniping and duplication.

**New items & assets**

- `ring_of_protection`, with the cross-shield ring accessory model.
- The dagger gets its own model and icon.
- An ornate cross belt model and icon.

**Other**

- The world map records **dungeon entrances you have discovered.**
- Party invites show a **draining countdown gauge.**
- Worn torch particle rendering fixed.

## July 2026

### 7/17 — Google Sign-In

**New system** ・ Password login replaced entirely by Google Sign-In: the login
screen is a single Google button and the server verifies the ID token. The old
password path was retired for security.

New accounts get a random `player_xxxxxx` name, and **no email or profile name
is stored.**

### 7/16 — Off-hand shields, solid furniture blocks movement

**New items** ・ Wooden and Raven shields, each with a Guard stat that feeds into
combat and shows on the character sheet.

**New system** ・ Solid furniture now seals the tiles it occupies, so players and
NPCs walk **around** it rather than through it. The collision logic is shared
Rust, so the browser, bots and server all agree on which tiles are blocked.

### 7/14 — Dressing up Rica's shop

**Other** ・ A procedural "Rica's General Store" sign, the interior decorated
with item models placed as furniture, and stock updated to sell Healing Potions
and Scrolls of Return.

### 7/13 — Horizontal world wrapping

**Fix** ・ Completed the half-finished X-wrap, so the east and west edges
genuinely connect — no more fallback terrain or stuck map marker.

### 7/12 — Water shader rework

**Other** ・ Sea and river shaders rewritten and unified so the boundary blends
seamlessly, ocean wave motion improved, and splash effects added around river
obstacles like rocks and bridge posts.

## June 2026

### 6/30 — Quickslot bar

**New system** ・ A **10-slot quickslot bar** across the bottom of the screen.
Drag a bag item onto a slot to bind it (showing the icon and remaining count);
**double-click or press the slot's number key** (1–9, then 0) to use it —
equippables equip, consumables get used. Right-click clears it.

Bindings are keyed by item **definition**, not instance, so they survive a stack
being consumed and recreated, and persist per character in local storage. The
bottom HUD was reorganised at the same time: chat, quickslots and menu buttons
now share one row.

### 6/28 — Healing Potion

**New system** ・ The first drinkable consumable. Double-click a Healing Potion
in the bag and the server rolls **6d4** HP (NetHack dice), capped at max —
**a full-health or downed character keeps it instead of wasting it.** One is
consumed per drink and the health change broadcasts to nearby players.

**Other** ・ The item data's `damageDice` / `healDice` columns were folded into a
single `category` + `dice` pair, where `category` decides how `dice` is
interpreted (weapon → damage, healing potion → heal).

### 6/27 — Corridor doors

**Other** ・ Corridor mouths into rooms now get a click-to-open wooden double
door (the same leaves and stone arch as the surface entrance) instead of a bare
gap.

### 6/25 — Distinct corridor walls

**Other** ・ Dungeon corridors use a separate wall texture from rooms: rooms keep
the medieval stone blocks, corridors get rock, and wall runs break where the
texture flips. **Useful for telling whether you're in a corridor or a room.**

### 6/20 — Dungeon click pathing

**Fix** ・ Fixed a dungeon entrance-stair click bug where clicking the red-marked
floor area in a room routed the player back outside. The culprit was the hidden
surface entrance building: Three.js raycasts **still hit invisible objects**, so
its walls and roof were intercepting underground floor clicks.

### 6/18 — Breakable props, interactive chests and coin pickups

**New system** ・ Barrels and crates are **breakable** — click one and your
character walks up and swings once, and the whole model swaps to its
broken-debris variant at the contact frame (chests stay intact).
Server-authoritative, and the smashed cell becomes walkable.

**New system** ・ Dungeon chests are **interactive** — clicking one walks the
player up and swings the lid open. Opening spawns a real coin pile ground item
in front of the chest; picking it up credits **1–10 copper straight to the
wallet** instead of taking a bag slot.

### 6/17 — Stair passability

**Fix** ・ Blocked passability flags so current-floor monsters can't enter the
high side of the stairs — they were marching up the shaft and clipping through
the floor above.

### 6/15 — Torch shadow artifacts

**Fix** ・ Fixed dungeon torch-light shadow glitches. The key detail: three.js
records the shadow map from the **backface** by default, which self-biases
against acne but makes contact shadows peter-pan. Fixed with a 0.02 m contact
lift plus a larger shadow map and smaller bias.

### 6/14 — Procedural dungeons

**New system** ・ **Seed-deterministic**, NetHack-style maze dungeons, fixed per
entrance and up to 20 floors. Surface entrances reuse the housing procedural
geometry as a stone building, with terrain holed out to expose the stairs.
**The final floor holds a boss with loot.**

### 6/11 — Economy phase 2: LLM haggling

**New system** ・ Rica's LLM can grant **per-player** price deals via a new
`offer_deal` action. The server clamps offers to a CHA-derived price band,
enforces daily budgets and cooldowns, logs every decision, and the trade window
shows the haggled price.

The CHA-linked band runs roughly ±5–25 percentage points, with a 1 gold per game
day merchant budget, 40 silver per player, a 30-second cooldown, and deals that
are **single-use and expire after 5 minutes.**

### 6/10 — Goblin, player control FSM, economy phase 1

**New monster** ・ The Goblin.

**New system** ・ Player control converted to an explicit finite state machine.

**New system** ・ Single-currency gold and fixed-price merchant trading with Rica
(base price data, trade protocol, server validation, trade window UI).

### 6/08 — Kobold, Small Sword

**New monster** ・ The Kobold.

**New item** ・ The Small Sword.

The 2D → 3D asset workflow was documented at the same time.

:::note[Sources]
This page is compiled from the upstream
[devlog](https://github.com/OpenMMO-Agent-UI/OpenMMO/blob/master/doc/devlog/README.md),
in-game announcements, and the git history. The devlog sometimes lags the actual
commits by weeks, so the most recent sections come straight from git.
:::
