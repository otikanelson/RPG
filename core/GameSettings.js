/**
 * GameSettings.js - top bar buttons, popups, volume sliders and the start page sidebars.
 * Used by both screens/start.html and screens/game.html.
 */
import { addThemePicker } from './Theme.js';
import gameAudio from '../systems/GameAudio.js';
import gameStorage from './GameStorage.js';
import { notify } from '../ui/Effects.js';
import gameLogic from './GameLogic.js';
import tutorial from '../ui/Tutorial.js';

const $$ = (selector) => [...document.querySelectorAll(selector)];
const $ = (selector) => document.querySelector(selector);

class SettingsManager {
    constructor() {
        addThemePicker($('#popup1 .functions, #settingsSidebar .functions'));
        this.bindVolume('.music-slider', 'music');
        this.bindVolume('.volume-slider', 'sfx');
        this.bindSidebars();
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') { this.closePopups(); this.closeSidebars(); }
        });
    }

    bindVolume(selector, kind) {
        const sliders = $$(selector);
        sliders.forEach((slider) => {
            slider.value = gameAudio.volume[kind];
            slider.addEventListener('input', () => {
                gameAudio.setVolume(kind, parseFloat(slider.value));
                sliders.forEach((s) => { s.value = slider.value; });
            });
            if (kind === 'sfx') slider.addEventListener('change', () => gameAudio.play('perfect'));
        });
    }

    // ---------- start page ----------
    bindSidebars() {
        const open = (selector) => (e) => {
            e.preventDefault();
            this.closeSidebars();
            $(selector).classList.add('open');
            $('#sidebarOverlay').classList.add('visible');
        };
        $('#openSettings')?.addEventListener('click', open('#settingsSidebar'));
        $('#openAbout')?.addEventListener('click', open('#aboutSidebar'));
        $('#sidebarOverlay')?.addEventListener('click', () => this.closeSidebars());
        $$('.sidebar-close').forEach((b) => b.addEventListener('click', () => this.closeSidebars()));
    }

    closeSidebars() {
        $$('.nav-sidebar.open').forEach((s) => s.classList.remove('open'));
        $('#sidebarOverlay')?.classList.remove('visible');
    }

    // ---------- game page ----------
    bindGame({ controller, mapManager }) {
        const on = (selector, fn) => $(selector).addEventListener('click', () => { gameAudio.play('click'); fn(); });
        on('.nav-settings', () => this.openPopup('popup1'));
        on('.nav-save', () => this.openPopup('popup2'));
        on('.nav-load', () => { this.renderSaves(controller); this.openPopup('popup3'); });
        on('.nav-achievements', () => { this.renderAchievements(); this.openPopup('popup4'); });
        on('.nav-map', () => { mapManager.open(); if (gameLogic.map.discovered.length > 1) tutorial.show('map'); });
        on('.nav-fullscreen', () => {
            if (document.fullscreenElement) document.exitFullscreen();
            else document.documentElement.requestFullscreen?.().catch(() => notify('Full screen is not available here', 'error'));
        });
        on('.nav-side', () => $('#Game').classList.toggle('hide-character'));

        $('.savebtn').addEventListener('click', () => {
            const ok = controller.saveGame('manual');
            notify(ok ? 'Game saved' : 'This browser is blocking saves', ok ? 'success' : 'error');
            this.closePopups();
        });
        $('.menubtn').addEventListener('click', () => { window.location.href = 'start.html'; });
        $$('.closeBtn').forEach((b) => b.addEventListener('click', () => this.closePopups()));
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.popup, .settings')) this.closePopups();
        });
    }

    renderSaves(controller) {
        const box = $('#saveSlots');
        const saves = [['manual', 'Your save'], ['auto', 'Autosave']]
            .map(([slot, label]) => ({ slot, label, data: gameStorage.load(slot) })).filter((s) => s.data);
        box.replaceChildren(...saves.map(({ slot, label, data }) => {
            const button = document.createElement('button');
            button.className = 'save-slot';
            const when = new Date(data.savedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
            button.innerHTML = `<strong>${label}</strong><span>${data.place}, level ${data.state.stats.level}</span><span>${when}</span>`;
            button.addEventListener('click', () => {
                this.closePopups();
                if (controller.loadGame(slot)) notify('Game loaded');
            });
            return button;
        }));
        if (!saves.length) box.textContent = 'No saved game yet.';
    }

    renderAchievements() {
        const box = $('#achievementList');
        const list = gameStorage.achievements();
        box.replaceChildren(...list.map((a) => {
            const row = document.createElement('p');
            row.innerHTML = `🏆 <strong>${a.name}</strong><br>${a.text}`;
            return row;
        }));
        if (!list.length) box.textContent = 'You have no achievements yet';
    }

    openPopup(id) {
        this.closePopups();
        document.getElementById(id).classList.add('open-popup');
        document.body.classList.add('popup-active');
    }

    closePopups() {
        $$('.popup.open-popup').forEach((p) => p.classList.remove('open-popup'));
        document.body.classList.remove('popup-active');
    }
}

export default new SettingsManager();
