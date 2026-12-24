# Shadow of the Arcane

A horror role-playing game in the browser. No build step: open it with any small web server
(for example `python3 -m http.server`, or Live Server in VS Code) and go to `index.html`.

## Where to find things

| I want to change... | Look in |
| --- | --- |
| what people say, choices, what happens | `data/story/part1/`, one file for each place |
| a side mission | `data/story/part1/missions/`, one file for each mission |
| the guests in the tavern | `data/story/tavern.js` |
| what the player notices on the road | `data/story/road.js` |
| the notes in the journal | `data/journal.js` |
| a monster: its words, health and moves | `data/monsters/` |
| which monster can find you on the road | `data/encounters.js` |
| weapons, armor, potions and prices | `data/ItemRegistry.js` |
| places on the map | `data/MapData.js` |
| sounds and music | `data/sounds.js` (background sounds: `systems/Ambience.js`) |
| which picture belongs to which name | `systems/VisualAssets.js` |
| every number in a battle | `systems/BattleCalculations.js` |
| what happens in a battle round | `systems/BattleActions.js` |
| what a battle looks like on screen | `systems/BattleLogic.js`, `styles/battle.css` |
| level, gold, dying, grudges | `core/GameLogic.js` |
| windows and buttons | `ui/` and `styles/` (`style.css` lists every style file) |

How a scene is written is explained at the top of `systems/DialogueEngine.js`.

## Adding a mission

1. Make a new file in `data/story/part1/missions/`. Copy a short one, such as `troll.js`, to start.
2. Add it to the two lists in `data/story/part1/index.js`.
3. Run the first check below.

## Checks (they need Node.js)

- `node tools/check-story.mjs` finds links that go nowhere and scenes nobody can reach, and estimates the playing time.
- `node tools/simulate-battles.mjs hard` plays every battle many times. Also `veryHard` and `brutal`.
- `node tools/export-script.mjs` writes the whole story into one file, for proofreading.
