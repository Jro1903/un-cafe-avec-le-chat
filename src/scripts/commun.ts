/* Script commun à toutes les pages : barre, toast, carte de fidélité, griffures et quatrième mur par le navigateur. */
import {fr} from '../lib/texte';

export const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector(s) as T;
export const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => [...c.querySelectorAll(s)] as T[];
export const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
export {fr};

/* Le navigateur ne garde que des préférences locales (aucun cookie, rien n'est envoyé). */
export const stock = {
  lire<T>(k: string, d: T): T { try { const v = localStorage.getItem('cafe.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  ecrire(k: string, v: unknown) { try { localStorage.setItem('cafe.' + k, JSON.stringify(v)); } catch { /* navigation privée */ } }
};
export const vraiJour = new Date().toISOString().slice(0, 10);

/* ---------- Toast ---------- */
let toastT: number | undefined;
export function toast(msg: string, ms = 3800) {
  let el = $('#toast');
  if (!el) { el = document.createElement('p'); el.className = 'toast'; el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = fr(msg); el.classList.add('on'); clearTimeout(toastT); toastT = window.setTimeout(() => el.classList.remove('on'), ms);
}
document.addEventListener('click', e => { const t = (e.target as Element).closest<HTMLElement>('[data-toast]'); if (t) { e.preventDefault(); toast(t.dataset.toast!); } });

/* ---------- Menu mobile ---------- */
const btnMenu = $('.btn-menu'), menuMob = $('#menu-mobile');
export function fermeMenu() { if (!menuMob) return; menuMob.hidden = true; btnMenu.setAttribute('aria-expanded', 'false'); }
if (btnMenu && menuMob) {
  btnMenu.addEventListener('click', () => { const o = menuMob.hidden; menuMob.hidden = !o; btnMenu.setAttribute('aria-expanded', String(o)); });
  menuMob.addEventListener('click', e => { if ((e.target as Element).closest('a')) fermeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menuMob.hidden) { fermeMenu(); btnMenu.focus(); } });
}

/* ---------- Carte de fidélité : un tampon par jour de visite ---------- */
export const fid = stock.lire<{jours: string[]}>('fidelite', {jours: []});
if (!fid.jours.includes(vraiJour)) { fid.jours.push(vraiJour); stock.ecrire('fidelite', fid); }
export function majFidele() { $$('[data-fidele]').forEach(el => { el.textContent = Math.min(fid.jours.length, 10) + '/10'; }); }
export function tamponner() { fid.jours.push('bonus-' + fid.jours.length); stock.ecrire('fidelite', fid); majFidele(); return fid.jours.length; }
majFidele();

/* ---------- Griffures sur l'écran (le chat griffe la vitre du navigateur) ---------- */
export function griffer(x = innerWidth / 2, y = innerHeight / 2) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('class', 'griffures'); s.setAttribute('aria-hidden', 'true');
  s.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
  const l = Math.min(innerWidth, innerHeight) * .42;
  s.innerHTML = [-34, 0, 34].map(dx => `<path d="M${x + dx - l * .35} ${y - l * .5} Q ${x + dx} ${y} ${x + dx + l * .3} ${y + l * .5}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('');
  document.body.appendChild(s);
  $$('path', s).forEach((p, i) => p.animate([{strokeDashoffset: 1}, {strokeDashoffset: 0}], {duration: RM ? 1 : 180, delay: i * 45, fill: 'forwards', easing: 'ease-out'}));
  s.animate([{opacity: 1}, {opacity: 1, offset: .7}, {opacity: 0}], {duration: 2600, fill: 'forwards'}).onfinish = () => s.remove();
}

/* ---------- Le quatrième mur passe par le navigateur ---------- */
const titreOrigine = document.title;
document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Ton café refroidit…' : titreOrigine; });
let sortieDite = false;
document.documentElement.addEventListener('mouseleave', e => {
  if (e.clientY > 8 || sortieDite) return; sortieDite = true;
  toast('Tu cherches la sortie ? C’est la petite croix, en haut. Mais reste, ton café est encore chaud.');
});
document.addEventListener('copy', () => toast('Tu copies ? Pas de souci. Cite le chat, au moins : @uncafeaveclechat.'));
let tailleT: number | undefined, tailleDite = 0;
addEventListener('resize', () => { clearTimeout(tailleT); tailleT = window.setTimeout(() => { if (Date.now() - tailleDite > 20000 && innerWidth > 500) { tailleDite = Date.now(); toast('Tu redimensionnes la fenêtre ? Je suis en pâte, je m’adapte. Mais doucement.'); } }, 600); });

/* Le bandeau « cookies » : il n'y en a pas. Seul le choix de fermeture est retenu dans ce navigateur. */
if (!stock.lire('cookieVu', false)) {
  const c = document.createElement('aside'); c.className = 'cookie'; c.setAttribute('aria-label', 'Information sur les cookies');
  c.innerHTML = `<img src="/images/objets/objet_croquette.webp" alt="" width="52" height="40"><div><p>${fr('Bandeau cookies : il n’y en a pas. Zéro cookie, zéro traceur. Juste des croquettes.')}</p><div><button type="button">Tant mieux</button><button type="button">Dommage</button></div></div>`;
  document.body.appendChild(c);
  setTimeout(() => c.classList.add('on'), 3500);
  $$('button', c).forEach((b, i) => b.addEventListener('click', () => {
    stock.ecrire('cookieVu', true); c.classList.remove('on'); setTimeout(() => c.remove(), 600);
    toast(i ? 'Dommage ? Bon, je te garde une croquette. Mais c’est bien parce que c’est toi.' : 'Voilà. Tu peux naviguer en paix, personne ne te suit. À part moi, du regard.');
  }));
}
