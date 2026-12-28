# Shadow of the Arcane

A horror role-playing game in the browser. No build step: open it with any small web server
(for example `python3 -m http.server`, or Live Server in VS Code) and go to `index.html`.

## Where to find things

| I want to change... | Look in |
| --- | --- |
| what people say, choices, what happens | `data/story/part1/`, one file for each place |
| a side mission | `data/story/part1/missions/`, one file for each mission |
| **the tavern:** its rooms, doors and what you can do in them | `data/story/tavern/rooms.js` |
| what people in the tavern are doing | `data/story/tavern/acts/`, one file for each room |
| the people in the tavern and their stories | `data/story/tavern/people/`, one file for each person |
| two people in the tavern talking to each other | `data/story/tavern/talks.js`, `talks-more.js` |
| the big moments with the whole room | `data/story/tavern/crowd.js`, `moments.js` |
| food, drinks, sleeping, and every price | `data/story/tavern/bar.js`, `money.js` |
| Darts and Long Face: the words, and who plays well | `data/story/tavern/darts.js`, `long-face.js` |
| Darts and Long Face: how they are played | `ui/DartsGame.js`, `ui/LongFaceGame.js` |
| Ragnor, Eliza and Corin in the tavern | `data/story/tavern/visitors.js`, `acts/visitors.js` |
| the last drink before the East Gate | `data/story/tavern/last-drink.js` |
| **the pictures of the tavern** | `data/story/tavern/pictures.js` (see below) |
| a quest or a secret that also happens in the tavern | one file in `data/story/part1/missions/`, and its name in the list in `data/story/tavern/extras.js` |
| what people in the tavern say about news | `data/story/tavern/news.js` |
| which two notes in the journal belong together | `data/story/tavern/notes.js` |
| what the player notices on the road | `data/story/road.js` |
| the notes in the journal | `data/journal.js` |
| the small help cards | `data/tutorials.js` |
| a monster: its words, health and moves | `data/monsters/` |
| which monster can find you on the road | `data/encounters.js` |
| weapons, armor, potions and prices | `data/ItemRegistry.js` |
| places on the map | `data/MapData.js` |
| sounds and music | `data/sounds.js` (background sounds: `systems/Ambience.js`), and see below |
| **the credits** | `data/credits.js` (how they look: `ui/Credits.js`, `styles/credits.css`) |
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

1. Make a new file in `data/story/part1/missions/`. Copy a short one, such as `hounds.js`, to start.
2. Add it to the two lists in `data/story/part1/index.js`. If something of it also happens in the tavern, add it to the list in
   `data/story/tavern/extras.js` instead. `right-time.js` is a good example.
3. Run the first check below.

## Putting in a picture for the tavern

Every picture that has not arrived yet is a dark drawing with its file name on it. When a picture is ready:

1. Save it as `Assets/Images/Tavern/<name>.webp`, for example `hesta-bucket.webp`. People need a transparent background.
2. Open `data/story/tavern/pictures.js`, and add the name to the list `READY` at the top.

## Putting in a sound

The browser makes most of the sounds itself. A real recording takes the place of one of them when it has the same name:

1. Save it as `Assets/Audio/<name>.mp3`, for example `rain.mp3`.
2. Open `data/sounds.js`, and add a line: `rain: 'Assets/Audio/rain.mp3'`. Short sounds go in `SFX_FILES`, sounds that go on in the
   background go in `AMBIENCE_FILES`, and music goes in `MUSIC`. There are already empty places for four more pieces of music.

## A place that you can walk through

The tavern is made of rooms, with people in them, doors between them, and a candle for the time. `systems/House.js` does all of
that, and it knows nothing about the tavern itself, so another place can be built in the same way. How an act and a room are
written is explained at the top of that file. The tavern's own files are listed at the top of `data/story/tavern/index.js`.

## Testing the tavern alone

Open `tavern-test.html`. It starts at your very first visit. It has its own save, so your real one is safe.
What you start with is in `core/TestStart.js`.

The round arrow in the top bar is the **rewind**: a list of the conversations that you have had. Click on one, and you are back
there, with everything as it was. The key B goes back one conversation. In the test it can also jump to any evening, any person
and step, anything that somebody is doing, any talk between two people, the visitors, the four side quests, Imdall, and the last drink. In the real game you can turn the rewind on in Settings.

Open `battle-test.html` to fight any monster alone.

## Checks (they need Node.js)

- `node tools/check-story.mjs` finds links that go nowhere and scenes nobody can reach, and estimates the playing time.
  It also lists what is still missing in the credits.
- `node tools/check-story.mjs tavern` does the same with the new tavern, and spends many evenings in it.
- `node tools/simulate-battles.mjs hard` plays every battle many times. Also `veryHard` and `brutal`.
- `node tools/export-script.mjs` writes the whole story into one file, for proofreading.
- `node tools/export-tavern.mjs` does the same for the tavern. `node tools/export-tavern.mjs Pell Dunstan` writes only those two.
- `python3 tools/draw-map.py Assets/Images/UI/MapBeggerit.webp` draws the paper map again. Places, streets and Tobin's notes are lists inside it.
- `python3 tools/draw-paper.py Assets/Images/UI` draws what the windows are made of: the page, the slate and the leather.
