/**
 * main.js - starts the game page. This is the only script game.html loads;
 * everything else is imported from here, in the right order.
 */
import controller from './GameController.js';
import settings from './GameSettings.js';
import textManager from '../ui/TextDesignManager.js';
import characterManager from '../managers/CharacterManager.js';
import statsPanel from '../ui/StatsPanel.js';
import equipmentModal from '../ui/EquipmentModal.js';
import shopModal from '../ui/ShopModal.js';
import battlePreparation from '../systems/BattlePreparation.js';
import battleManager from '../systems/BattleLogic.js';
import mapManager from '../systems/MapManager.js';

textManager.init();
characterManager.init();
statsPanel.init();
equipmentModal.init();
shopModal.init();
battlePreparation.init();
battleManager.init();
mapManager.init({ canTravel: () => controller.canTravel(), travelTo: (id) => controller.travelTo(id) });
settings.bindGame({ controller, mapManager });
controller.init();

// After a mouse click, let go of the button. Otherwise SPACE would press it again
// (and, for example, reopen the map) instead of continuing the story.
document.addEventListener('click', (e) => {
    if (e.detail > 0) e.target.closest('button')?.blur();
});

// start.html sends ?new=1 for a new game. Refreshing the page afterwards continues it.
const fresh = new URLSearchParams(window.location.search).has('new');
if (fresh) window.history.replaceState(null, '', window.location.pathname);
if (fresh || !controller.loadGame('latest')) controller.newGame();
