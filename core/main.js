/**
 * main.js - starts the game page. This is the only script game.html loads;
 * everything else is imported from here, in the right order.
 */
import { TESTING } from './Switches.js';
import { startTavernTest } from './TestStart.js';
import controller from './GameController.js';
import storage from './GameStorage.js';
import settings from './GameSettings.js';
import textManager from '../ui/TextDesignManager.js';
import characterManager from '../managers/CharacterManager.js';
import roomView from '../ui/RoomView.js';
import statsPanel from '../ui/StatsPanel.js';
import equipmentModal from '../ui/EquipmentModal.js';
import shopModal from '../ui/ShopModal.js';
import journal from '../ui/Journal.js';
import rewind from '../ui/Rewind.js';
import tutorial from '../ui/Tutorial.js';
import battlePreparation from '../systems/BattlePreparation.js';
import battleManager from '../systems/BattleLogic.js';
import mapManager from '../systems/MapManager.js';
import { readAhead } from '../systems/PictureLoader.js';
import { STORY, FIRST_SCENE } from '../data/story/part1/index.js';
import { CHARACTERS } from '../managers/CharacterManager.js';

textManager.init();
characterManager.init();
roomView.init();
statsPanel.init();
equipmentModal.init();
shopModal.init();
battlePreparation.init();
battleManager.init();
mapManager.init({ canTravel: () => controller.canTravel(), travelTo: (id) => controller.travelTo(id) });
settings.bindGame({ controller, mapManager });
tutorial.init();
journal.init((id) => settings.openPopup(id));
controller.init();
rewind.init({ controller, openPopup: (id) => settings.openPopup(id), closePopups: () => settings.closePopups() });

// After a mouse click, let go of the button. Otherwise SPACE would press it again
// (and, for example, reopen the map) instead of continuing the story.
document.addEventListener('click', (e) => {
    if (e.detail > 0) e.target.closest('button')?.blur();
});

/** Begin a new game, or carry on from the last save. Refreshing the page afterwards continues it. */
function begin(fresh) {
    window.history.replaceState(null, '', window.location.pathname);
    if (fresh || !controller.loadGame('latest')) controller.newGame();
}

const splash = document.getElementById('splashScreen');
if (splash) {
    // The first screen: Start goes full screen and the game begins underneath it.
    const page = document.getElementById('gamePage');
    page.inert = true;
    readAhead(FIRST_SCENE, STORY, CHARACTERS);      // the first pictures arrive while this screen is being read
    const leave = (fresh) => {
        if (splash.classList.contains('hidden')) return;
        // Some phones have no full screen. The game starts all the same.
        document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
        splash.classList.add('hidden');
        page.inert = false;
        begin(fresh);
        setTimeout(() => splash.remove(), 1000);
    };
    document.getElementById('splashStart').addEventListener('click', () => leave(true));
    const resume = document.getElementById('splashContinue');
    resume.hidden = !storage.latest();
    resume.addEventListener('click', () => leave(false));
} else {
    // start.html (the main menu) sends ?new=1 for a new game. tavern-test.html sends ?tavern=1.
    if (TESTING) startTavernTest(controller);
    else begin(new URLSearchParams(window.location.search).has('new'));
}
