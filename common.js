import { firebaseConfig } from './config.js';
const v = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const { initializeApp } = await import(v + 'app.js');
export const A = await import(v + 'auth.js');
export const D = await import(v + 'database.js');
export function init(name) {
  const app = initializeApp(firebaseConfig, name), db = D.getDatabase(app);
  let off = 0;
  D.onValue(D.ref(db, '.info/serverTimeOffset'), s => off = s.val() || 0);
  return { auth: A.getAuth(app), now: () => Date.now() + off,
    r: p => D.ref(db, p) };
}
export const $ = s => document.querySelector(s);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const img = u => u ? `<img src="${esc(u)}" alt="">` : '';
export const table = b => `<table><tr><th>#</th><th>Player</th><th>Correct</th><th>Points</th></tr>${b.map((p, i) =>
  `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td>${p.ok}</td><td>${p.pts}</td></tr>`).join('')}</table>`;
