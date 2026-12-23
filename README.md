# Shadow of the Arcane (S.O.T.A)

A story-driven RPG in plain JavaScript. Part 1, *The Shattered Bazaar*, is playable from start to finish.

## Run it

The game uses JavaScript modules, so it has to be opened through a small web server (double-clicking `index.html` will not work):

- VS Code: install "Live Server", right-click `index.html`, choose *Open with Live Server*, or
- Terminal: `npx serve .` (or `python -m http.server`), then open the address it prints.

On Vercel it runs as it is.

## Where things live

| Folder | What it does |
| --- | --- |
| `screens/` | The pages: splash, start menu, game |
| `data/story/part1.js` | **The whole Part 1 script.** Scenes, choices and consequences |
| `data/MapData.js` | Places on the map |
| `data/ItemRegistry.js` | Every item, its price and its numbers |
| `data/shadowBeast.js` etc. | One file per monster: stats, moves, battle text |
| `core/GameController.js` | Decides what happens next: scene, battle or travel |
| `core/GameLogic.js` | The player: health, gold, inventory, story choices |
| `core/GameStorage.js` | Saving, loading, achievements |
| `systems/DialogueEngine.js` | Plays story scenes |
| `systems/BattleCalculations.js` | **All combat numbers.** Change the balance here |
| `systems/BattleActions.js` | The rules of a round |
| `systems/BattleLogic.js` | Shows the battle on screen |
| `systems/MapManager.js` | The World Map window |
| `styles/game-page.css` | **The screen layout:** picture, story panel, player bar |
| `ui/`, `managers/` | Text box, windows, picture panel, player bar |
| `tools/` | Two checkers you run with Node (below) |

## After you change something

```
node tools/check-story.mjs        # dead links, unreachable scenes, estimated play time
node tools/simulate-battles.mjs   # win rates over thousands of fights
```

## Adding to the game

**A scene** (in `data/story/part1.js`):

```js
MyScene: {
    at: 'TOWN_SQUARE',
    show: 'Eliza',
    texts: ['First line.', 'Second line with a [[highlight]].'],
    choices: [
        { text: 'Help her', next: 'NextScene', do: { gold: 10, light: 1, flags: { helped: true } } },
        { text: 'Fight', battle: { monster: 'Shadow Beast', win: 'NextScene' } }
    ]
}
```

**A monster:** copy `data/hellHounds.js`, change it, and add it to the list in `systems/BattleDialogue.js`.

## Screenshots

<img width="1360" height="683" alt="Screenshot 2025-10-31 193337" src="https://github.com/user-attachments/assets/d7f6cc5f-5e30-4507-9079-46e54d294a45" />
<img width="1360" height="679" alt="Screenshot 2025-10-31 150939" src="https://github.com/user-attachments/assets/51d14ff4-fc92-4e69-8626-29ad0029f451" />
<img width="1357" height="677" alt="Screenshot 2025-10-31 150956" src="https://github.com/user-attachments/assets/451450d4-7c12-4c72-8d25-7c8ea5c2c90e" />
<img width="1358" height="673" alt="Screenshot 2025-10-31 151032" src="https://github.com/user-attachments/assets/08547aeb-e957-4512-95bc-aaed71a493fd" />
<img width="1365" height="681" alt="Screenshot 2025-10-31 151012" src="https://github.com/user-attachments/assets/96e635bd-5779-4902-8e0f-945be968c365" />
