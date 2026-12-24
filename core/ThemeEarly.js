/* Puts the saved colour theme on the page before anything is drawn, so that it never flashes blue first.
   It is a plain script on purpose: modules run too late for this. Themes are chosen in core/Theme.js. */
try {
    const theme = JSON.parse(localStorage.getItem('sota_theme'));
    if (theme) {
        document.documentElement.style.setProperty('--theme-shift', theme.shift);
        document.documentElement.style.setProperty('--theme-sat', theme.sat);
        document.documentElement.style.setProperty('--theme-spread', theme.spread);
    }
} catch { /* no saved theme */ }
