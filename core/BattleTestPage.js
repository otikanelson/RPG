/**
 * BattleTestPage.js - turns screens/battle-test.html into the game page, with core/BattleTest.js added to it.
 * It is a file of its own because Live Server adds code to every page, and would cut a script inside the page in half.
 */
if (!new URLSearchParams(window.location.search).has('tavern')) {
    window.location.replace('battle-test.html?tavern=1');      // test mode: never touch the real save
} else {
    fetch('game.html').then((answer) => answer.text()).then((page) => {
        const end = page.lastIndexOf('</body>');
        document.open();
        document.write(`${page.slice(0, end)}<script type="module" src="../core/BattleTest.js"></script>${page.slice(end)}`);
        document.close();
    });
}
