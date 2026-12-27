# Shadow of the Arcane

A horror role-playing game in the browser. No build step: open it with any small web server
(for example `python3 -m http.server`, or Live Server in VS Code) and go to `index.html`.

## Where to find things

| I want to change... | Look in |
| --- | --- |
| what people say, choices, what happens | `data/story/part1/`, one file for each place |
| a side mission | `data/story/part1/missions/`, one file for each mission |
| the people in the tavern | `data/story/tavern/people/`, one file for each person |
| two people in the tavern talking to each other | `data/story/tavern/talks.js` |
| what people in the tavern say about news | `data/story/tavern/news.js` |
| which two notes in the journal belong together | `data/story/tavern/notes.js` |
| the old guests in the tavern (until the new ones are turned on) | `data/story/tavern.js` |
| turning the new tavern on in the real game | `core/Switches.js` |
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

Never write "you say" or "you think". Write `<<"Hello?">>` when the player says something, and `((That was quick.))` when the
player thinks something. The game gives them their own color.

## Adding a mission

1. Make a new file in `data/story/part1/missions/`. Copy a short one, such as `troll.js`, to start.
2. Add it to the two lists in `data/story/part1/index.js`.
3. Run the first check below.

## Testing the tavern alone

Open `tavern-test.html`. It starts in a full tavern, with everybody in it. It has its own save, so your real one is safe.
What you start with is in `core/TestStart.js`.

The round arrow in the top bar is the **rewind**: a list of the conversations that you have had. Click on one, and you are back
there, with everything as it was. The key B goes back one conversation. In the test it can also jump to any person, any step,
any mood, any talk between two people, and to Imdall at the end of Part 1. In the real game you can turn the rewind on in Settings.

## Checks (they need Node.js)

- `node tools/check-story.mjs` finds links that go nowhere and scenes nobody can reach, and estimates the playing time.
- `node tools/check-story.mjs tavern` does the same with the new tavern, and spends many evenings in it.
- `node tools/simulate-battles.mjs hard` plays every battle many times. Also `veryHard` and `brutal`.
- `node tools/export-script.mjs` writes the whole story into one file, for proofreading.
- `node tools/export-tavern.mjs` does the same for the tavern. `node tools/export-tavern.mjs Pell Dunstan` writes only those two.
