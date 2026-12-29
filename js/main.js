import { TIENDA, CARTAS, CASAS } from './tienda.js';
import { TEXTOS } from './textos.js';
import { PAPEL } from './papel.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const byId = Object.fromEntries(CARTAS.map((c, i) => [c.id, { ...c, n: i + 1 }]));
const PLACE = 'ChIJD_8o2koTAIkRRQlhfey0DSk', FTID = '0x8900134ada28ff0f:0x290db4ec7d610945';
const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const load = (k) => { try { return localStorage.getItem(k); } catch { return null; } };

// ---------- language ----------
const asked = new URLSearchParams(location.search).get('lang') || load('lupita-idioma') || (navigator.language || '').slice(0, 2);
let lang = asked === 'es' ? 'es' : 'en', T = TEXTOS[lang];

function speak(to) {
  lang = to; T = TEXTOS[to];
  document.documentElement.lang = to; document.title = T.title;
  $('meta[name=description]').content = T.desc;
  $$('[data-t]').forEach((e) => { e.textContent = T[e.dataset.t]; });
  $$('[data-t-label]').forEach((e) => e.setAttribute('aria-label', T[e.dataset.tLabel]));
  $$('.idioma button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === to));
  $$('[data-name]').forEach((e) => { e.textContent = byId[e.dataset.name][to]; e.lang = to; });
  hours(); mapa(); paintGame();
}
$$('.idioma button').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.lang === lang) return;
  save('lupita-idioma', b.dataset.lang);
  const go = () => speak(b.dataset.lang);
  if (document.startViewTransition && !calm.matches) document.startViewTransition(go); else go();
}));

// ---------- shop details ----------
$$('[data-phone]').forEach((e) => { e.textContent = TIENDA.phone; });
$$('[data-tel]').forEach((e) => { e.href = 'tel:+1' + TIENDA.phone.replace(/\D/g, ''); });
$$('[data-address]').forEach((e) => { e.textContent = TIENDA.address[e.dataset.address]; });
const out = (e, href) => { e.href = href; e.target = '_blank'; e.rel = 'noopener'; };
$$('[data-dir]').forEach((e) => out(e, `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Tienda Mexicana Mí Lupita, ' + TIENDA.address.join(', '))}&destination_place_id=${PLACE}`));
$$('[data-reviews]').forEach((e) => out(e, `https://search.google.com/local/reviews?placeid=${PLACE}`));

const clock = (h) => `${Math.floor(h) % 12 || 12}${h % 1 ? ':' + String(Math.round((h % 1) * 60)).padStart(2, '0') : ''} ${h % 24 < 12 ? 'AM' : 'PM'}`;
// What day and time it is in Conway, wherever the visitor is.
function conway(add = 0) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  const d = new Date(Date.UTC(+p.year, p.month - 1, +p.day + add)), key = d.toISOString().slice(0, 10), day = d.getUTCDay();
  return { key, day, now: +p.hour + p.minute / 60, span: key in TIENDA.special ? TIENDA.special[key] : TIENDA.hours[day], odd: key in TIENDA.special };
}
function hours() {
  const t = conway(), a = $('#abierto');
  const open = t.span && t.now >= t.span[0] && t.now < t.span[1];
  let say;
  if (open) say = fill(T.openUntil, { t: clock(t.span[1]) });
  else if (t.span && t.now < t.span[0]) say = fill(T.opensAt, { t: clock(t.span[0]) });
  else for (let i = 1; i < 8 && !say; i++) { const n = conway(i); if (n.span) say = fill(T.opensNext, { d: T.days[n.day], t: clock(n.span[0]) }); }
  a.textContent = say; a.classList.toggle('si', !!open);
  const line = (s) => (s ? `${clock(s[0])} ${T.to} ${clock(s[1])}` : T.closed);
  const rows = [[T.weekdays, line(TIENDA.hours[1]), !t.odd && t.day > 0 && t.day < 6], [T.weekend, line(TIENDA.hours[0]), !t.odd && t.day % 6 === 0]];
  for (let i = 0; i < 7; i++) { const n = conway(i); if (n.odd) rows.push([new Intl.DateTimeFormat(lang, { month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(n.key)), line(n.span), i === 0]); }
  $('#horario').innerHTML = rows.map(([d, h, on]) => `<div${on ? ' class="hoy"' : ''}><dt>${d}</dt><dd>${h}</dd></div>`).join('');
  $('#google').textContent = fill(T.reviews, { s: TIENDA.rating.score, n: TIENDA.rating.count });
}
setInterval(hours, 60000);

function mapa() {
  const f = $('#mapa iframe'); f.title = T.mapTitle;
  const u = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3300!2d-79.0201489!3d33.7711201!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s${encodeURIComponent(FTID)}!2sTienda%20Mexicana%20M%C3%AD%20Lupita!5e0!3m2!1s${lang}!2sus!4v1767000000000!5m2!1s${lang}!2sus`;
  if (f.src !== u) f.src = u;
}
addEventListener('securitypolicyviolation', (e) => { if (/google/.test(e.blockedURI)) $('#mapa').classList.add('sin'); });

// ---------- cards ----------
const cara = (c) => `<span class="num" aria-hidden="true">${c.n}</span><span class="cuadro" style="--a:${c.bg[0]};--b:${c.bg[1]}"><img src="images/cartas/${c.id}.svg" alt="" width="400" height="400" draggable="false"></span><span class="nombre" lang="es">${c.es}</span>`;
$('#mano').innerHTML = ['concha', 'elote', 'pinata', 'chile', 'jarrito'].map((k, i) => `<span class="carta" style="--i:${i - 2}">${cara(byId[k])}</span>`).join('');
$('#calle').innerHTML = CASAS.map((c, i) => `<article class="casa c${i}"><i class="techo" aria-hidden="true"></i><h3 data-t="${c.t}"></h3><div class="ventana"><i class="toldo" aria-hidden="true"></i><ul>${c.items.map((k) => `<li><img src="images/cartas/${k}.svg" alt="" width="400" height="400" loading="lazy"><span data-name="${k}"></span></li>`).join('')}</ul></div></article>`).join('') + '<i class="maceta m1" aria-hidden="true"></i><i class="maceta m2" aria-hidden="true"></i>';

// ---------- lotería ----------
const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const LINES = [0, 1, 2, 3].flatMap((i) => [[0, 1, 2, 3].map((j) => i * 4 + j), [0, 1, 2, 3].map((j) => j * 4 + i)]).concat([[0, 5, 10, 15], [3, 6, 9, 12]]);
let G;
function newGame() {
  G = { deck: mix(Object.keys(byId)), board: mix(Object.keys(byId)), out: [], beans: new Set(), won: null, note: ['ready'] };
  $('#tabla').classList.remove('gano');
  $('#tabla').innerHTML = G.board.map((k) => `<button type="button" class="carta" data-c="${k}">${cara(byId[k])}<i class="frijol" aria-hidden="true"></i></button>`).join('');
  $('#mazo').innerHTML = '<span class="dorso"></span><span class="dorso"></span><span class="dorso"></span>';
  paintGame();
}
function draw() {
  if (G.won || !G.deck.length) return newGame();
  const k = G.deck.pop(); G.out.push(k); G.note = ['find'];
  const c = document.createElement('span'); c.className = 'carta sale'; c.innerHTML = cara(byId[k]);
  $$('.carta', $('#mazo')).slice(0, -1).forEach((e) => e.remove());
  $('#mazo').append(c); paintGame();
}
function tap(b) {
  const k = b.dataset.c;
  if (G.won || G.beans.has(k)) return;
  if (!G.out.includes(k)) { G.note = ['notYet', k]; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return paintGame(); }
  G.beans.add(k); G.note = ['marked', k];
  const l = LINES.find((x) => x.every((i) => G.beans.has(G.board[i])));
  if (l) { G.won = l; G.note = ['win']; $('#tabla').classList.add('gano'); fiesta(); }
  else if (!G.deck.length) G.note = ['all'];
  paintGame();
}
function paintGame() {
  if (!G) return;
  const cur = byId[G.out.at(-1)], [m, k] = G.note;
  $('#tabla').setAttribute('aria-label', T.board);
  $$('#tabla .carta').forEach((b, i) => {
    const c = b.dataset.c, on = G.beans.has(c);
    b.classList.toggle('puesta', on); b.classList.toggle('linea', !!G.won?.includes(i));
    b.classList.toggle('falta', !on && !G.won && G.out.slice(0, -1).includes(c));
    b.setAttribute('aria-label', `${byId[c].es}${lang === 'en' ? `, ${byId[c].en}` : ''}${on ? `, ${T.bean}` : ''}`);
  });
  $('#dicho').innerHTML = cur ? `<strong lang="es">${cur.es}</strong><span>${cur.di[lang === 'es' ? 0 : 1]}</span>` : '';
  $('#saca').textContent = G.won || (!G.deck.length && G.beans.size === 16) ? T.again : G.out.length ? T.next : T.draw;
  $('#saca').hidden = !G.won && !G.deck.length;
  $('#aviso').textContent = fill(T[m], { c: k ? byId[k].es : '' });
}
$('#saca').addEventListener('click', draw);
// Turn over the first card once the deck is in view, so the table never sits empty.
new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); setTimeout(() => { if (!G.out.length) draw(); }, calm.matches ? 0 : 450); } }, { threshold: 0.6 }).observe($('#mazo'));
$('#tabla').addEventListener('click', (e) => { const b = e.target.closest('.carta'); if (b) tap(b); });

// Cut-paper confetti when someone wins.
function fiesta() {
  if (calm.matches) return;
  const box = $('#tabla').getBoundingClientRect(), col = ['#ffc22e', '#d4006e', '#12a5a0', '#ff7a1a', '#fff4e0', '#3fa35c'];
  for (let i = 0; i < 46; i++) {
    const p = document.createElement('i'); p.className = 'papelito'; p.style.background = col[i % 6];
    p.style.left = box.left + scrollX + box.width / 2 + 'px'; p.style.top = box.top + scrollY + box.height / 2 + 'px'; document.body.append(p);
    const a = Math.random() * 6.283, r = 120 + Math.random() * box.width * 0.62, x = Math.cos(a) * r, y = Math.sin(a) * r * 0.8;
    p.animate([{ transform: 'translate(-50%,-50%) scale(.3)' }, { transform: `translate(${x}px,${y - 60}px) rotate(${Math.random() * 500}deg)`, offset: 0.35, easing: 'cubic-bezier(.3,0,.7,1)' }, { transform: `translate(${x * 1.15}px,${y + 260}px) rotate(${Math.random() * 1100}deg)`, opacity: 0 }],
      { duration: 1900 + Math.random() * 900, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => p.remove();
  }
}

// ---------- papel picado ----------
const COL = ['#ffc22e', '#12a5a0', '#fff4e0', '#ff7a1a', '#7ccf5f', '#2f6fe0'];
const flags = []; let drawn = 0;
function hang() {
  if (innerWidth === drawn) return; drawn = innerWidth; flags.length = 0;
  $$('.cuerda').forEach((el, s) => {
    const W = el.clientWidth, n = Math.max(4, Math.round(Math.max(Math.min(+el.dataset.n, W / 128), W / (innerHeight * 0.17)))), sag = el.dataset.sag * Math.min(1, W / 1000 + 0.25, innerHeight / 850);
    const y = (u) => sag * 4 * u * (1 - u), w = (W / n) * 0.9;
    let h = `<svg class="hilo" viewBox="0 0 ${W} ${sag + 8}" width="${W}" height="${sag + 8}"><path d="M0 2Q${W / 2} ${sag * 2 + 2} ${W} 2" /></svg>`;
    const own = Array.from({ length: n }, (_, i) => ({ s, u: (i + 0.5) / n, tilt: Math.atan((sag * 4 * (1 - 2 * (i + 0.5) / n)) / W), a: 0, v: 0, p: ((i + 0.5) / n) * 5 + s }));
    own.forEach((f, i) => { h += `<svg class="papel" viewBox="0 0 200 230" style="width:${w}px;left:${f.u * W - w / 2}px;top:${y(f.u)}px;color:${COL[(i + s * 2) % 6]};transform:rotate(${f.tilt}rad)"><path fill-rule="evenodd" d="${PAPEL[(i + s) % 4]}"/></svg>`; });
    el.innerHTML = h; el.style.height = sag + w * 1.15 + 'px';
    el.parentElement.style.setProperty('--picado', sag + w * 1.12 + 'px'); // text starts below the banners
    $$('.papel', el).forEach((e, i) => { own[i].el = e; }); flags.push(...own);
  });
}
let lastY = scrollY, seen = new Set();
new ResizeObserver(hang).observe(document.body);
const io = new IntersectionObserver((es) => es.forEach((e) => { const i = $$('.cuerda').indexOf(e.target); e.isIntersecting ? seen.add(i) : seen.delete(i); }));
$$('.cuerda').forEach((c) => io.observe(c));
function sway(t) {
  requestAnimationFrame(sway);
  const dy = scrollY - lastY; lastY = scrollY;
  if (calm.matches || !seen.size) return;
  for (const f of flags) {
    if (!seen.has(f.s)) continue;
    f.v += -f.a * 0.045 - f.v * 0.05 + Math.max(-60, Math.min(60, dy)) * 0.00022 * (1 + Math.sin(f.p * 3) * 0.4) + Math.sin(t / 900 + f.p) * 0.0007;
    f.a += f.v; f.el.style.transform = `rotate(${(f.tilt + f.a).toFixed(4)}rad) skewX(${(f.a * -18).toFixed(2)}deg)`;
  }
}
requestAnimationFrame(sway);

// ---------- which section the menu points to ----------
const links = $$('#nav nav a');
const spy = new IntersectionObserver((es) => es.forEach((e) => { const l = links.find((a) => a.hash === '#' + e.target.id); if (l) e.isIntersecting ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'); }), { rootMargin: '-45% 0px -54% 0px' });
$$('main section').forEach((s) => spy.observe(s));

newGame(); speak(lang); hang();
document.body.classList.add('lista');
