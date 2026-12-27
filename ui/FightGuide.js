/**
 * FightGuide.js - the "How to fight" window. One thing on each page, in the order you need it.
 * It opens by itself before the first fight of the game, and from the button in the preparation window,
 * and from the button above the moves during a fight.
 * To change what it says, change PAGES. Every number and rule comes from systems/BattleCalculations.js.
 */
import gameLogic from '../core/GameLogic.js';
import { STANCES, RIFT_STRIKES, MAX_FOCUS } from '../systems/BattleCalculations.js';

const row = (name, about, answer = '') => `<div class="guide-row"><b>${name}</b><span>${about}</span>${answer ? `<i>${answer}</i>` : ''}</div>`;

/** Changing stance costs more on the harder settings (Fight.stanceTakesTurn). */
const dear = () => (gameLogic.flag('difficulty') || 'hard') !== 'hard' || gameLogic.nudge > 0;

const PAGES = [
    {
        title: 'Read first',
        body: () => `
            <p>The text tells you what the enemy is doing. Read it, and then choose <strong>one</strong> move. Take your time.</p>
            ${row('It attacks', 'Something is coming at you.')}
            ${row('It guards', 'It is protecting itself.')}
            ${row('It uses magic', 'It is busy with something.')}
            ${row('It stands open', 'It is not doing anything to stop you.')}`
    },
    {
        title: 'Whose turn is it?',
        body: () => `
            <p>You and the enemy take turns. The turn is always written above your moves.</p>
            ${row('Your turn', 'The enemy guards itself or stands open, so it is a good time to strike. Sometimes it attacks at the same moment. The text will say so.')}
            ${row('Enemy\'s turn', 'The enemy moves, and you choose how to answer it.')}
            <p>You choose one move in both of them.</p>`
    },
    {
        title: 'When it attacks',
        body: () => `
            <p>There are three kinds of attack. Each one has a move that stops it completely.</p>
            ${row('Heavy', 'Slow, with a lot of weight. It often comes from above.', 'Block')}
            ${row('Precise', 'One thin thing, aimed at one small place.', 'Parry')}
            ${row('Sweeping', 'Wide. It comes from the side, or from every side.', 'Dodge')}`
    },
    {
        title: 'Try it: an attack',
        body: () => '',
        quiz: { text: 'A giant lifts a tree over its head and lets it fall on you.', options: ['Block', 'Parry', 'Dodge'], right: 'Block', why: 'Yes. It is slow and very heavy, so it is a Heavy attack.' }
    },
    {
        title: 'When it guards',
        body: () => `
            <p>There are three kinds of guard. The right strike breaks through. The wrong one does very little.</p>
            ${row('Hardened', 'It goes hard, and nothing gives way.', 'Heavy Slash')}
            ${row('Angled', 'Everything slides off, but there is a small gap.', 'Deep Thrust')}
            ${row('Shifting', 'It keeps moving. It is never where you aim.', 'Quick Slice')}`
    },
    {
        title: 'Try it: a guard',
        body: () => '',
        quiz: { text: 'A knight hides behind a sloping shield. There is a thin gap at the top.', options: ['Heavy Slash', 'Deep Thrust', 'Quick Slice'], right: 'Deep Thrust', why: 'Yes. A thrust goes through a small gap.' }
    },
    {
        title: 'When it does neither',
        body: () => `
            ${row('It uses magic', 'Hit it before it finishes. A hit can stop the magic, and Quick Slice is the best at it.', 'Any strike')}
            ${row('It stands open', 'This is your chance. Don\'t waste it on defending.', 'Any strike')}
            <p>These strikes can still miss, even when you choose well. Heavy Slash misses the most, and Quick Slice and Light Slash the least.</p>`
    },
    {
        title: 'Your three stances',
        body: () => `
            <p>A stance is a way of standing. It decides <strong>which three moves you have</strong>. No stance has all of them.</p>
            ${Object.values(STANCES).map((s) => row(s.name, s.actions.join(', '))).join('')}
            <p>If you don't have the move that you need, press <strong>Change Stance</strong>. ${dear() ? 'It takes your whole turn, so choose a quiet moment.' : 'On your turn it is free, once. On the enemy\'s turn it costs 1 Focus.'}</p>`
    },
    {
        title: 'Two special moves',
        body: () => `
            ${row('Light Slash', 'A plain strike that breaks no guard. When it hits an enemy that is not guarding, you get 1 Focus.')}
            ${row('Counter', 'It works against every attack, but only about half of the time. If it works, you hit back. If it doesn\'t, you get hurt.')}
            <p>Both of them are in the Balanced stance.</p>`
    },
    {
        title: 'Focus',
        body: () => {
            const strike = RIFT_STRIKES[gameLogic.flag('brand')] || RIFT_STRIKES.light;
            return `
            <p>The small diamonds are your Focus. You get one each time that you answer an attack or a guard with the right move.</p>
            <p>When you have ${MAX_FOCUS}, you can use the <strong>${strike.name}</strong>. It is your strongest attack, and it never misses.</p>`;
        }
    },
    {
        title: 'When you are hurt',
        body: () => `
            <p>Press <strong>Use Item</strong> to drink a potion.</p>
            <p>Drinking takes your turn. If an attack is already coming, it will hit you, so drink when nothing is coming at you.</p>
            <p>That is everything. You can read this again at any time: press <strong>How to fight</strong>.</p>`
    }
];

class FightGuide {
    build() {
        this.modal = document.createElement('div');
        this.modal.className = 'fight-guide';
        this.modal.innerHTML = `
            <div class="guide-box" role="dialog" aria-modal="true" aria-label="How to fight">
                <div class="guide-count"></div>
                <div class="guide-page" aria-live="polite"></div>
                <div class="guide-foot">
                    <button type="button" class="guide-skip">Close</button>
                    <button type="button" class="guide-back">Back</button>
                    <button type="button" class="guide-next">Next</button>
                </div>
            </div>`;
        document.body.appendChild(this.modal);
        const $ = (q) => this.modal.querySelector(q);
        this.view = $('.guide-page');
        this.next = $('.guide-next');
        this.back = $('.guide-back');
        this.next.addEventListener('click', () => (this.page < PAGES.length - 1 ? this.show(this.page + 1) : this.close()));
        this.back.addEventListener('click', () => this.show(this.page - 1));
        $('.guide-skip').addEventListener('click', () => this.close());
        this.view.addEventListener('click', (e) => { if (e.target.dataset.option) this.answer(e.target); });
        // The keys must not reach the fight underneath.
        this.modal.addEventListener('keydown', (e) => {
            e.stopPropagation();
            if (e.key === 'Escape') this.close();
            if (e.key === 'ArrowRight' && this.page < PAGES.length - 1) this.show(this.page + 1);
            if (e.key === 'ArrowLeft' && this.page > 0) this.show(this.page - 1);
        });
    }

    open() {
        if (!this.modal) this.build();
        this.before = document.activeElement;
        this.modal.classList.add('open');
        this.show(0);
    }

    close() {
        this.modal.classList.remove('open');
        this.before?.focus?.();
    }

    show(number) {
        this.page = number;
        const { title, body, quiz } = PAGES[number];
        this.modal.querySelector('.guide-count').textContent = `How to fight: ${number + 1} of ${PAGES.length}`;
        this.view.innerHTML = `<h2>${title}</h2>${body()}${quiz ? `
            <div class="guide-try"><p>${quiz.text}</p><p>What do you do?</p>
            <div>${quiz.options.map((o) => `<button type="button" data-option="${o}">${o}</button>`).join('')}</div>
            <p class="guide-answer"></p></div>` : ''}`;
        this.view.scrollTop = 0;
        this.back.disabled = number === 0;
        this.next.textContent = number < PAGES.length - 1 ? 'Next' : 'I\'m ready';
        this.next.focus();
    }

    answer(button) {
        const { quiz } = PAGES[this.page];
        const right = button.dataset.option === quiz.right;
        button.classList.add(right ? 'right' : 'wrong');
        const said = this.view.querySelector('.guide-answer');
        said.textContent = right ? quiz.why : 'Not that one. Look at how it moves, and try again.';
        said.scrollIntoView({ block: 'nearest' });
    }
}

export default new FightGuide();
