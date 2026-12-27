/**
 * MapManager.js - where the player is, what they have found, and the map that Eliza gives you (Tobin wrote on it).
 * The paper itself is one picture. This puts the names, the places to press and the red lines on top of it.
 */
import gameLogic from '../core/GameLogic.js';
import { MAP_LOCATIONS, MAP_SIZE, ROADS } from '../data/MapData.js';
import { VISUAL_ASSETS } from './VisualAssets.js';
import { changeLook } from './PlaceLooks.js';
import { notify } from '../ui/Effects.js';

const SVG = 'http://www.w3.org/2000/svg';
const $ = (id) => document.getElementById(id);

class MapManager {
    /** @param {{canTravel: () => boolean, travelTo: (id: string) => void}} hooks */
    init(hooks) {
        this.hooks = hooks;
        this.modal = $('mapModal');
        this.selected = null;
        this.build();
        this.modal.querySelector('.map-modal-close').addEventListener('click', () => this.close());
        this.modal.addEventListener('click', (e) => { if (e.target === this.modal) this.close(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.close(); });
        $('mapTravelBtn').addEventListener('click', () => this.travel());
        gameLogic.onChange(() => this.render());
    }

    // ---------- state (kept in gameLogic.map, so it is saved with everything else) ----------
    isDiscovered(id) { return gameLogic.map.discovered.includes(id); }

    discover(ids) {
        const fresh = ids.filter((id) => !this.isDiscovered(id));
        if (!fresh.length) return;
        gameLogic.map.discovered.push(...fresh);
        gameLogic.changed();
        notify(fresh.length === 1 ? `Map updated: ${MAP_LOCATIONS[fresh[0]].name}` : `Map updated: ${fresh.length} new places`, 'gold');
    }

    arrive(id) {
        const map = gameLogic.map;
        if (map.current !== id) changeLook(gameLogic, id);
        map.current = id;
        if (!map.discovered.includes(id)) map.discovered.push(id);
        if (!map.visited.includes(id)) map.visited.push(id);
        gameLogic.changed();
    }

    setObjective(text) {
        gameLogic.map.objective = text;
        gameLogic.changed();
    }

    // ---------- window ----------
    build() {
        $('mapPicture').src = VISUAL_ASSETS.UI.MAP;
        this.paper = this.modal.querySelector('.map-paper');
        const across = (n) => `${(n / MAP_SIZE.width) * 100}%`, down = (n) => `${(n / MAP_SIZE.height) * 100}%`;
        for (const [from, to, line] of ROADS) {
            const path = document.createElementNS(SVG, 'path');
            path.setAttribute('d', line);
            path.setAttribute('class', 'map-road');
            path.dataset.ends = `${from} ${to}`;
            $('mapRoads').appendChild(path);
        }
        for (const [id, { spot: [middle, foot, width, height], shift = 0 }] of Object.entries(MAP_LOCATIONS)) {
            const node = document.createElement('button');
            node.type = 'button';
            node.className = 'map-node';
            node.dataset.id = id;
            Object.assign(node.style, { left: across(middle - width / 2), top: down(foot - height), width: across(width), height: down(height) });
            node.innerHTML = '<span class="map-node-label"></span>';
            node.firstChild.style.left = `${50 + (shift / width) * 100}%`;
            node.addEventListener('click', () => { this.selected = id; this.render(); });
            node.addEventListener('dblclick', () => { this.selected = id; this.travel(); });
            $('mapNodesContainer').appendChild(node);
        }
    }

    /** Opens the map. Before Eliza has given it to you there is nothing to open. */
    open() {
        if (!gameLogic.flag('hasMap') && !this.hooks.canTravel()) { notify("You don't have a map yet"); return false; }
        this.selected = gameLogic.map.current;
        this.render();
        this.modal.classList.add('open');
        // On a phone the paper is wider than the screen: begin where you are.
        const here = MAP_LOCATIONS[gameLogic.map.current];
        if (here) this.paper.parentElement.scrollLeft = (here.spot[0] / MAP_SIZE.width) * this.paper.offsetWidth - this.paper.parentElement.clientWidth / 2;
        return true;
    }

    close() { this.modal.classList.remove('open'); }

    travel() {
        const id = this.selected;
        if (!id || !this.isDiscovered(id) || id === gameLogic.map.current || !this.hooks.canTravel()) return;
        this.close();
        this.hooks.travelTo(id);
    }

    render() {
        const { current, visited, objective } = gameLogic.map;
        for (const node of this.modal.querySelectorAll('.map-node')) {
            const id = node.dataset.id;
            const { name, landmark } = MAP_LOCATIONS[id];
            const found = this.isDiscovered(id);
            node.disabled = !found;
            node.classList.toggle('discovered', found);
            node.classList.toggle('visited', visited.includes(id));
            node.classList.toggle('active', id === current);
            node.classList.toggle('selected', id === this.selected && id !== current);
            node.querySelector('.map-node-label').textContent = found || landmark ? name : '';
        }
        for (const road of this.modal.querySelectorAll('.map-road')) {
            road.classList.toggle('walked', road.dataset.ends.split(' ').every((id) => visited.includes(id)));
        }

        $('mapObjective').textContent = objective ? `Goal: ${objective}` : '';
        $('storyGoal').textContent = $('mapObjective').textContent;

        const place = MAP_LOCATIONS[this.selected];
        const here = this.selected === current;
        const button = $('mapTravelBtn');
        $('mapPlaceName').textContent = place ? place.name : 'Choose a place';
        $('mapPlaceAbout').textContent = place ? place.about : 'If a place is marked, you can walk to it.';
        $('mapHere').hidden = !place || !here;
        button.hidden = !place || here;
        button.disabled = !this.hooks.canTravel();
        button.textContent = button.disabled ? 'Finish this scene first' : 'Travel here';
    }
}

export default new MapManager();
