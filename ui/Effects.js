/** Effects.js - floating numbers and corner notices. */
export function floatText(host, text, kind) {
    if (!host) return;
    const el = document.createElement('span');
    el.className = `float-text float-text--${kind}`;
    el.textContent = text;
    el.style.left = `${35 + Math.random() * 30}%`;
    host.appendChild(el);
    setTimeout(() => el.remove(), 1400);
}

let stack;
export function notify(message, kind = 'success') {
    if (!stack) {
        stack = document.createElement('div');
        stack.className = 'notification-stack';
        stack.setAttribute('role', 'status');
        document.body.appendChild(stack);
    }
    const el = document.createElement('div');
    el.className = `notification ${kind}`;
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3600);
}
