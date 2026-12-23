/**
 * MapManager.js - where the player is, what they have found, and the World Map window.
 */
import gameLogic from '../core/GameLogic.js';
import { MAP_LOCATIONS } from '../data/MapData.js';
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
        const lines = $('mapConnections');
        const nodes = $('mapNodesContainer');
        for (const [id, place] of Object.entries(MAP_LOCATIONS)) {
            for (const other of place.connections) {
                const end = MAP_LOCATIONS[other];
                const line = document.createElementNS(SVG, 'line');
                // Percentages keep roads attached to their places at any window size.
                line.setAttribute('x1', `${place.x}%`);
                line.setAttribute('y1', `${place.y}%`);
                line.setAttribute('x2', `${end.x}%`);
                line.setAttribute('y2', `${end.y}%`);
                line.setAttribute('class', 'map-connection-line');
                line.dataset.ends = `${id} ${other}`;
                lines.appendChild(line);
            }
            const node = document.createElement('button');
            node.type = 'button';
            node.className = `map-node${place.labelAbove ? ' label-above' : ''}`;
            node.dataset.id = id;
            node.style.left = `${place.x}%`;
            node.style.top = `${place.y}%`;
            node.innerHTML = `<span class="map-node-icon" aria-hidden="true">${place.icon}</span><span class="map-node-label"></span>`;
            node.addEventListener('click', () => { this.selected = id; this.render(); });
            node.addEventListener('dblclick', () => { this.selected = id; this.travel(); });
            nodes.appendChild(node);
        }
    }

    open() {
        this.selected = gameLogic.map.current;
        this.render();
        this.modal.classList.add('open');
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
            const found = this.isDiscovered(id);
            node.disabled = !found;
            node.classList.toggle('discovered', found);
            node.classList.toggle('visited', visited.includes(id));
            node.classList.toggle('active', id === current);
            node.classList.toggle('selected', id === this.selected);
            node.querySelector('.map-node-label').textContent = found ? MAP_LOCATIONS[id].name : '???';
        }
        for (const line of this.modal.querySelectorAll('.map-connection-line')) {
            const ends = line.dataset.ends.split(' ');
            line.classList.toggle('discovered', ends.every((id) => this.isDiscovered(id)));
            line.classList.toggle('visited', ends.every((id) => visited.includes(id)));
        }

        $('location-title-display').textContent = `Current Location: ${MAP_LOCATIONS[current]?.name || 'Unknown'}`;
        $('mapObjective').textContent = objective ? `Goal: ${objective}` : '';

        $('storyGoal').textContent = $('mapObjective').textContent;

        const place = MAP_LOCATIONS[this.selected];
        const here = this.selected === current;
        const button = $('mapTravelBtn');
        $('mapPlaceName').textContent = place ? place.name : 'Choose a place';
        $('mapPlaceAbout').textContent = place ? place.about : 'Click any place you have discovered.';
        button.hidden = !place || here;
        button.disabled = !this.hooks.canTravel();
        button.textContent = button.disabled ? 'Finish this scene first' : 'Travel here';
    }
}

export default new MapManager();
