// @ts-nocheck
/* Accueil : le chat (poses, caresse, griffe, bouderie, croquette), le café à l'heure réelle, l'ardoise,
   les filtres et la pagination des articles, la carte de fidélité. */
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {$, $$, fr, RM, stock, toast, griffer, tamponner, fid, fermeMenu} from './commun';
import {SERIES, POSTS} from '../data/calendrier';
gsap.registerPlugin(ScrollTrigger);

(() => {
'use strict';
const G = true;
const JOUR = $('#accueil').dataset.jour;
const MOBILE = matchMedia('(max-width: 767px)');
const dust = (x, y, n) => window.__dust && window.__dust.emit(x, y, n);
const V = '/images/';

/* ---------- Les expressions du chat (une image entière par expression) ---------- */
/* Le chat expert IA en sweat cC : toutes les images partagent le même cadrage (préparées par « Un café avec/site/chat_ia_site.cjs »).
   w = largeur relative, x = décalage, au besoin. */
const POSES = Object.fromEntries(['repos','yeux','joie','surprise','clin','taquin','reflexion','somnolence','vexe','amour','caresse',
  'croquette','montre','tasse','ventre','griffe','boude','esquive','craie','dort','tape_d','tape_g','pousse','aguets'].map(n => [n, {f:n}]));
const src = f => V + 'chat_ia/' + f + '.webp';
Object.values(POSES).forEach(p => { const i = new Image(); i.src = src(p.f); });
const img = $('#chat-img'), zone = $('#chat-zone'), bulleTxt = $('.bulle-texte'), chatBtn = $('#chat');
let pose = 'repos', base = 'repos', lockUntil = 0, pendT = null;
function setPose(nom, {force = false, miroir = false} = {}){
  const now = performance.now(); clearTimeout(pendT);
  if (!force && now < lockUntil){ pendT = setTimeout(() => setPose(nom, {miroir}), lockUntil - now + 10); return; }
  const p = POSES[nom]; if (!p) return;
  pose = nom; img.src = src(p.f);
  img.style.width = ((p.w || 1) * 100) + '%';
  img.style.marginLeft = ((p.x || 0) * 100) + '%';
  img.classList.toggle('miroir', miroir);
  lockUntil = now + 480;
}
function say(t){
  t = fr(t); if (bulleTxt.textContent === t) return;
  bulleTxt.textContent = t;
  if (G && !RM) gsap.fromTo('.bulle', {scale:.9, rotate:-2}, {scale:1, rotate:0, duration:.45, ease:'back.out(3)'});
}
/* le clignement remplace toute l'image : seulement sur les expressions qui ont le même corps que « yeux » (le repos) */
const YEUX = ['repos','surprise','joie','taquin'];
(function cligne(){
  setTimeout(() => {
    if (YEUX.includes(pose) && performance.now() > lockUntil && !document.hidden && etat === 'calme'){
      const garde = pose; img.src = src('yeux');
      setTimeout(() => { if (pose === garde) img.src = src(POSES[garde].f); }, 140);
    }
    cligne();
  }, 2600 + Math.random() * 3400);
})();

/* ---------- Le café à l'heure réelle ---------- */
const MOMENTS = {
  matin:{txt:'Premier café servi', sur:'Bonjour · premier café servi', base:'tasse', dit:'Bonjour ! Je finis mon café et je suis à toi. Enfin, presque.'},
  jour:{txt:'Terrasse ouverte', sur:'Terrasse ouverte · service continu', base:'repos', dit:'Survole la carte, je te dis ce que j’en pense. Je suis objectif. Presque.'},
  soir:{txt:'Lampions allumés', sur:'Les lampions sont allumés', base:'repos', dit:'Bonsoir ! Dernier café de la journée ? Je ne juge pas. Un peu.'},
  nuit:{txt:'Café fermé', sur:'Café fermé · le site reste ouvert', base:'dort', dit:'Zzz… (Le café est fermé. Le site, lui, ne dort jamais. Moi si.)'}
};
const ORDRE = ['matin','jour','soir','nuit'];
const momentDe = h => h >= 6 && h < 11 ? 'matin' : h >= 11 && h < 18 ? 'jour' : h >= 18 && h < 23 ? 'soir' : 'nuit';
let moment = new URLSearchParams(location.search).get('moment') || momentDe(new Date().getHours());
function decorSrc(m){ return MOBILE.matches ? (m === 'jour' ? V + 'decor/terrasse_jour_portrait_provisoire.webp' : V + 'decor/terrasse_' + m + '_portrait.webp') : V + 'decor/terrasse_' + m + '_paysage.webp'; }
function appliqueMoment(m, parler){
  moment = m; const M = MOMENTS[m];
  $('#accueil').dataset.moment = m; $('#decor').src = decorSrc(m);
  $('#surtitre').textContent = M.sur; $('#moment-txt').textContent = M.txt;
  base = M.base; if (etat === 'calme'){ setPose(base, {force:true}); if (parler) say(M.dit); }
}
function heure(){ const d = new Date(); $('#heure').textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
heure(); setInterval(heure, 20000);
MOBILE.addEventListener('change', () => { $('#decor').src = decorSrc(moment); });
$('#horloge').addEventListener('click', () => { appliqueMoment(ORDRE[(ORDRE.indexOf(moment) + 1) % 4], true); toast('Démo : on passe au ' + (moment === 'jour' ? 'plein jour' : moment) + '. Le vrai site suit l’heure de ton téléphone.'); });

/* ---------- Caresse, ventre, griffe, bouderie, croquette ---------- */
let etat = 'calme', caresse = 0, dernierX = null, dernierY = null, ventreT = null, esquiveT = 0;
const dormir = () => etat === 'calme' && pose === 'dort';
function versCalme(texte){ etat = 'calme'; caresse = 0; setPose(base === 'dort' ? 'repos' : base, {force:true}); if (texte) say(texte); }
function caresser(n){
  if (etat === 'laser') return;
  if (etat === 'boude'){ esquiver(); return; }
  if (etat === 'ventre'){ coupDeGriffe(); return; }
  if (dormir()){ base = 'repos'; setPose('surprise', {force:true}); say('Hein ? Je ne dormais pas. Je reposais mes moustaches.'); return; }
  caresse += n;
  if (caresse > 60 && pose !== 'caresse'){ setPose('caresse'); say('Rrrrr… Continue, c’est autorisé.'); }
  if (caresse > 900){
    etat = 'ventre'; setPose('ventre', {force:true}); say('Bon. Je te fais confiance. Le ventre, vas-y.');
    clearTimeout(ventreT); ventreT = setTimeout(() => { if (etat === 'ventre') versCalme('Tu n’as pas touché le ventre ? Malin. Tu as compris le piège.'); }, 5200);
  }
}
function coupDeGriffe(){
  clearTimeout(ventreT); etat = 'griffe'; setPose('griffe', {force:true}); say('PIÈGE ! Le ventre, c’est un test. Tu l’as raté.');
  const r = chatBtn.getBoundingClientRect(); griffer(r.left + r.width / 2 - (MOBILE.matches ? 90 : 160), r.top + r.height * .3);
  if (G && !RM) gsap.fromTo('.chat-cadre', {x:-8}, {x:8, duration:.06, repeat:5, yoyo:true, clearProps:'x'});
  setTimeout(bouder, 1100);
}
function bouder(){
  etat = 'boude'; stock.ecrire('boude', true); $('#ardoise').classList.add('boude');
  setPose('boude', {force:true}); say('Je boude. Pas touche. J’accepte les excuses, en croquettes.');
}
function esquiver(){
  const t = performance.now(); if (t - esquiveT < 900) return; esquiveT = t;
  const versGauche = !zone.classList.contains('gauche');
  setPose('esquive', {force:true, miroir:versGauche}); zone.classList.toggle('gauche');
  say(['Raté. Je suis en pâte, pas en plomb.', 'Même pas en rêve.', 'Une croquette, et on en reparle.', 'Je te vois venir, avec ta souris.'][Math.floor(Math.random() * 4)]);
  setTimeout(() => { if (etat === 'boude') setPose('boude', {force:true}); }, 700);
}
function croquette(e){
  if (etat !== 'boude') return;
  const b = e.currentTarget.getBoundingClientRect(), c = chatBtn.getBoundingClientRect();
  const vol = document.createElement('img'); vol.src = V + 'objets/objet_croquette.webp'; vol.className = 'croq-vol'; vol.alt = ''; document.body.appendChild(vol);
  const fin = () => {
    vol.remove(); etat = 'mange'; stock.ecrire('boude', false); $('#ardoise').classList.remove('boude');
    setPose('croquette', {force:true}); say('Crounch. … Excuses acceptées.');
    setTimeout(() => { setPose('amour', {force:true}); say('Tu peux me caresser à nouveau. Le ventre, on verra.'); etat = 'calme'; caresse = 0; }, 1700);
    setTimeout(() => { if (etat === 'calme' && pose === 'amour') setPose(base === 'dort' ? 'repos' : base); }, 5200);
  };
  if (G && !RM){
    gsap.set(vol, {x:b.left, y:b.top});
    gsap.to(vol, {x:c.left + c.width * .42, y:c.top + c.height * .35, duration:.7, ease:'power1.inOut', onComplete:fin});
    gsap.to(vol, {rotate:540, duration:.7});
  } else fin();
}
$$('.croquette-btn').forEach(b => b.addEventListener('click', croquette));

/* ---------- Le jeu du laser : un point rouge que le chat essaie d'attraper ----------
   La souris (ou le doigt, ou les flèches du clavier) promène le point. Le chat le guette, tend la patte du bon côté,
   et griffe quand le point reste sur lui. Rien n'est gardé ni envoyé. */
const laserBtn = $('#laser-btn'), point = document.createElement('div');
point.className = 'laser-point'; point.setAttribute('aria-hidden', 'true'); document.body.appendChild(point);
let laser = false, lx = 0, ly = 0, lBouge = 0, lSur = 0, lPrises = 0, lFrame = 0, lT = 0, lPause = 0, lPoseT = 0, lImmobileDit = false, lPresqueDit = false;
const PRISES = ['Attrapé ! … Ah non. Il est revenu.', 'Je l’ai eu ! Enfin, je l’ai touché. Ça compte.', 'Encore ! Il est rapide, ce petit.', 'Ha ! Personne n’échappe au chat expert IA.', 'Il triche. Les points rouges trichent tous.'];
const hasard = l => l[Math.floor(Math.random() * l.length)];
function placePoint(x, y){
  lx = Math.max(6, Math.min(innerWidth - 6, x)); ly = Math.max(6, Math.min(innerHeight - 6, y));
  lBouge = performance.now(); lImmobileDit = false; point.style.transform = `translate(${lx}px, ${ly}px)`;
}
function laserOn(){
  if (etat === 'boude'){ esquiver(); say('Je boude. Même un laser ne me fera pas changer d’avis. Enfin… une croquette, peut-être.'); return; }
  if (etat !== 'calme') return;
  laser = true; etat = 'laser'; lPrises = 0; lSur = 0; lPause = 0; lPresqueDit = false;
  document.documentElement.classList.add('laser-on'); laserBtn.setAttribute('aria-pressed', 'true');
  const r = chatBtn.getBoundingClientRect(); placePoint(r.left - Math.min(160, r.width), r.top + r.height * .45);
  setPose('aguets', {force:true});
  say(matchMedia('(pointer: coarse)').matches ? 'Un point rouge ?! Glisse ton doigt, je ne le lâche pas des yeux. (Retouche le laser pour arrêter.)' : 'Un point rouge ? Pff. Ça ne m’intéresse pas. Du tout. … Bouge-le, pour voir.');
  cancelAnimationFrame(lFrame); lFrame = requestAnimationFrame(boucleLaser);
}
function laserOff(texte){
  if (!laser) return;
  laser = false; cancelAnimationFrame(lFrame);
  document.documentElement.classList.remove('laser-on'); laserBtn.setAttribute('aria-pressed', 'false'); zone.style.removeProperty('--penche');
  const s = lPrises > 1 ? 's' : '';
  versCalme(texte || (lPrises ? `${lPrises} point${s} rouge${s} attrapé${s}. Je suis épuisé. Mais fier.` : 'Tu ranges déjà le laser ? Je ne voulais pas jouer, de toute façon.'));
}
function poseLaser(nom, now){ if (pose !== nom && now > lPoseT){ setPose(nom, {force:true}); lPoseT = now + 260; } }
function boucleLaser(t){
  lFrame = requestAnimationFrame(boucleLaser);
  if (t - lT < 90) return; const dt = Math.min(200, t - lT); lT = t;
  const r = chatBtn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * .55;
  const dx = lx - cx, dy = ly - cy, d = Math.hypot(dx, dy), R = r.width * .5;
  zone.style.setProperty('--penche', Math.max(-1, Math.min(1, dx / (R * 5))).toFixed(2));
  if (t < lPause) return;
  if (d < R * .8){
    lSur += dt;
    if (lSur > 380){
      lSur = 0; lPrises++; lPause = t + 1200; setPose('griffe', {force:true}); say(hasard(PRISES)); dust(lx, ly, 14);
      if (!RM) gsap.fromTo('#chat-cadre', {y:0}, {y:-22, duration:.14, yoyo:true, repeat:1, ease:'power2.out'});
    } else poseLaser(dx > 0 ? 'tape_d' : 'tape_g', t);
    return;
  }
  lSur = 0;
  if (d < R * 2.4){
    poseLaser(dy > R * .5 ? 'pousse' : dx > 0 ? 'tape_d' : 'tape_g', t);
    if (!lPresqueDit){ lPresqueDit = true; say('Je l’ai presque… Ne bouge plus. Surtout, ne bouge plus.'); }
    return;
  }
  if (t - lBouge > 3500){
    poseLaser('taquin', t);
    if (!lImmobileDit){ lImmobileDit = true; say('Il ne bouge plus. C’est un piège, je le sais. Je ne tomberai pas dedans.'); }
  } else poseLaser(t - lBouge > 1200 ? 'surprise' : 'aguets', t);
}
laserBtn.addEventListener('click', () => (laser ? laserOff() : laserOn()));
addEventListener('pointermove', e => { if (laser && (e.pointerType !== 'touch' || e.buttons)) placePoint(e.clientX, e.clientY); }, {passive:true});
addEventListener('pointerdown', e => { if (laser && !e.target.closest?.('#laser-btn')) placePoint(e.clientX, e.clientY); }, {passive:true});
/* pendant le jeu, l'ardoise est un terrain de jeu : toucher un plat ne quitte pas la page */
document.addEventListener('click', e => { if (laser && e.target.closest?.('#accueil') && !e.target.closest('#laser-btn')){ e.preventDefault(); e.stopPropagation(); } }, true);
addEventListener('keydown', e => {
  if (!laser) return;
  if (e.key === 'Escape'){ laserOff(); laserBtn.focus(); return; }
  const pas = e.shiftKey ? 60 : 24, D = {ArrowLeft:[-pas, 0], ArrowRight:[pas, 0], ArrowUp:[0, -pas], ArrowDown:[0, pas]}[e.key];
  if (D){ e.preventDefault(); placePoint(lx + D[0], ly + D[1]); }
});
new IntersectionObserver(([e]) => { if (!e.isIntersecting) laserOff('Tu t’en vas ? Je garde un œil sur le point rouge. Au cas où.'); }, {threshold:.15}).observe($('#accueil'));
chatBtn.addEventListener('click', () => caresser(260));
chatBtn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ /* le clic suit */ } });
chatBtn.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' || e.buttons || e.pointerType === 'touch'){
    if (dernierX !== null) caresser(Math.min(80, Math.abs(e.clientX - dernierX) + Math.abs(e.clientY - dernierY)) * .9);
    dernierX = e.clientX; dernierY = e.clientY;
  }
});
chatBtn.addEventListener('pointerleave', () => { dernierX = null; if (etat === 'calme' && pose === 'caresse') setTimeout(() => { if (etat === 'calme' && pose === 'caresse'){ setPose(base === 'dort' ? 'repos' : base); say('Déjà fini ? Bon.'); caresse = Math.max(0, caresse - 300); } }, 900); });
chatBtn.addEventListener('pointerdown', e => { if (e.pointerType === 'touch'){ chatBtn.setPointerCapture(e.pointerId); dernierX = e.clientX; dernierY = e.clientY; } });
/* En bouderie, il fuit le curseur (ou le doigt) dès qu'il approche. */
addEventListener('pointermove', e => {
  if (etat !== 'boude') return;
  const r = chatBtn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  if (Math.hypot(e.clientX - cx, e.clientY - cy) < Math.max(130, r.width * .7)) esquiver();
}, {passive:true});
addEventListener('pointerdown', e => {
  if (etat !== 'boude' || e.target.closest('.croquette-btn')) return;
  const r = chatBtn.getBoundingClientRect(); if (Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < r.width) esquiver();
}, {passive:true});

/* ---------- Les plats de l'ardoise ---------- */
let revertT;
$$('.plat').forEach(a => {
  const on = () => { if (etat !== 'calme') return; clearTimeout(revertT); setPose(a.dataset.pose); say(a.dataset.bulle); };
  const off = () => { if (etat !== 'calme') return; clearTimeout(revertT); revertT = setTimeout(() => { if (etat === 'calme'){ setPose(base === 'dort' ? 'repos' : base); say(MOMENTS[moment].dit); } }, 3200); };
  a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
  a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
  a.insertAdjacentHTML('beforeend', '<svg class="plat-trait" viewBox="0 0 500 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8 C 80 2 160 12 250 6 S 420 3 498 8"/></svg><svg class="plat-coche" viewBox="0 0 24 22" aria-hidden="true"><path d="M2 12 L9 19 L22 3"/></svg>');
  a.addEventListener('click', e => {
    e.preventDefault(); a.classList.add('choisi'); setTimeout(() => a.classList.remove('choisi'), 1800);
    const r = a.getBoundingClientRect(); dust(r.left + 20, r.top + r.height / 2, 16);
    const href = a.getAttribute('href');
    if (href.startsWith('/')) setTimeout(() => { location.href = href; }, RM ? 0 : 380); else goTo(href, RM ? 0 : 380);
  });
});

/* ---------- Articles : recherche et filtre par niveau (1, 2, 3 tasses, News) ---------- */
const filtre = {niveau:'tous', q:''};
const grille = $('#grille-art');
const CARTES = new Map($$('.art', grille).map(el => [+el.dataset.id, el]));
const ordreArticles = [...CARTES.keys()].map(id => POSTS.find(p => p.id === id)).filter(Boolean);
const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const NOM_FILTRE = {1:'Débutant · 1 tasse', 2:'Avancé · 2 tasses', 3:'Expert · 3 tasses', news:'News'};
function correspond(p){
  const news = p.type === 'News';
  if (filtre.niveau === 'news' && !news) return false;
  if (!['tous', 'news'].includes(filtre.niveau) && (news || String(p.niveau) !== filtre.niveau)) return false;
  if (filtre.q){ const h = norm([p.titre, p.mot, p.type, NOM_FILTRE[p.niveau] || '', SERIES[p.s].long].join(' ')); return norm(filtre.q).split(/\s+/).every(m => h.includes(m)); }
  return true;
}
const PHRASES_VIDE = ['Rien sur la carte avec ça. Essaie un autre outil ou un autre niveau.', 'Même en cherchant sous le comptoir, je ne trouve rien.'];
/* Pagination : 8 articles par page sur grand écran (4 × 2), 4 ailleurs (2 × 2). Flèches, clavier et glissé du doigt. */
let page = 0;
const parPage = () => innerWidth >= 1024 ? 8 : 4;
function rendArticles(anime, sens = 0){
  if (anime === true) page = 0;
  const tout = ordreArticles.filter(correspond), n0 = parPage(), nbPages = Math.max(1, Math.ceil(tout.length / n0));
  page = Math.min(page, nbPages - 1);
  const liste = tout.slice(page * n0, page * n0 + n0);
  $('#pager').hidden = nbPages < 2; $('#page-txt').textContent = (page + 1) + ' / ' + nbPages;
  $('#prec').disabled = page === 0; $('#suiv').disabled = page >= nbPages - 1;
  const vide = $('.aucun', grille); if (vide) grille.removeChild(vide);
  CARTES.forEach(el => { el.hidden = true; });
  liste.forEach(p => { const el = CARTES.get(p.id); el.hidden = false; grille.appendChild(el); });
  if (!liste.length) grille.insertAdjacentHTML('beforeend', `<p class="aucun"><img src="${src('reflexion')}" alt="">${fr(PHRASES_VIDE[Math.floor(Math.random() * 2)])}</p>`);
  const n = tout.length, actifs = (filtre.niveau !== 'tous' ? 1 : 0) + (filtre.q ? 1 : 0);
  $('#compte').innerHTML = fr(`${n} article${n > 1 ? 's' : ''}${filtre.niveau !== 'tous' ? ' · ' + NOM_FILTRE[filtre.niveau] : ''}`) + (actifs ? ' · <button type="button" id="raz">tout effacer</button>' : '');
  if (anime && G && !RM) gsap.fromTo($$('.art:not([hidden])', grille), {x:sens * 40, opacity:0}, {x:0, opacity:1, duration:.4, stagger:.04, ease:'power2.out', clearProps:'transform'});
}
function tourne(d){
  const nb = Math.ceil(ordreArticles.filter(correspond).length / parPage());
  if (page + d < 0 || page + d >= nb) return;
  page += d; rendArticles('page', d);
}
$('#prec').addEventListener('click', () => tourne(-1));
$('#suiv').addEventListener('click', () => tourne(1));
$('#grille-art').addEventListener('keydown', e => { if (e.key === 'ArrowRight') tourne(1); if (e.key === 'ArrowLeft') tourne(-1); });
let glisse = null;
$('#grille-art').addEventListener('pointerdown', e => { if (e.pointerType === 'touch') glisse = {x:e.clientX, y:e.clientY}; });
$('#grille-art').addEventListener('pointerup', e => {
  if (!glisse) return; const dx = e.clientX - glisse.x, dy = e.clientY - glisse.y; glisse = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) tourne(dx < 0 ? 1 : -1);
});
let colonnes = parPage(); addEventListener('resize', () => { if (parPage() !== colonnes){ colonnes = parPage(); page = 0; rendArticles(false); } });
document.addEventListener('click', e => {
  const presse = v => $$('[data-niveau]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niveau === v)));
  const s = e.target.closest('[data-niveau]');
  if (s){ filtre.niveau = s.dataset.niveau; presse(filtre.niveau); rendArticles(true); return; }
  if (e.target.id === 'raz'){ filtre.niveau = 'tous'; filtre.q = ''; $('#q').value = ''; presse('tous'); rendArticles(true); }
});
let qT; $('#q').addEventListener('input', e => { clearTimeout(qT); qT = setTimeout(() => { filtre.q = e.target.value.trim(); page = 0; rendArticles(false); }, 160); });
rendArticles(false);

/* ---------- Carte de fidélité ---------- */
/* Positions des 10 cercles sur l'image de la carte (en %). */
const CASES = [];
for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) CASES.push([16.2 + c * 16.9, 55.6 + r * 17.4]);
function rendCarte(){
  const n = Math.min(fid.jours.length, 10), carte = $('#carte-fid');
  $$('.tampon', carte).forEach(t => t.remove());
  CASES.slice(0, n).forEach(([x, y], i) => carte.insertAdjacentHTML('beforeend', `<img class="tampon" src="${V}objets/objet_tampon.webp" alt="" style="left:${x}%;top:${y}%;--r:${(i * 37 % 30) - 15}deg">`));
  $('#fid-texte').textContent = fr(n >= 10 ? 'Carte pleine ! Ton badge d’habitué t’attend au Comptoir Forum.' : `${n} tampon${n > 1 ? 's' : ''} sur 10. Reviens demain pour le suivant.`);
}
rendCarte();
$('#tamponner').addEventListener('click', () => {
  const n = tamponner(); rendCarte();
  const t = $$('.tampon').pop(); if (t && G && !RM) gsap.from(t, {scale:2.2, opacity:0, duration:.35, ease:'back.out(2)'});
  if (n === 10) toast('Dix tampons ! Avec un compte, ton badge d’habitué apparaîtra au Comptoir Forum.');
});

/* ---------- La newsletter du chat ---------- */
$('#form-news').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#email').value.trim(), out = $('#retour');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){ out.className = 'retour non'; out.textContent = fr('Ça, ce n’est pas un e-mail, c’est une rature. Réessaie ?'); $('#email').focus(); return; }
  out.className = 'retour ok'; out.textContent = fr('Noté ! Enfin, pour de faux : c’est une maquette, ton e-mail n’est parti nulle part.'); e.target.reset();
});

/* ---------- Défilement ---------- */
let lenis = null;
if (!RM){ lenis = new Lenis({lerp:.1}); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
function goTo(hash, delay = 0){
  const t = $(hash); if (!t) return;
  setTimeout(() => {
    if (lenis) lenis.scrollTo(t, {offset: hash === '#accueil' ? 0 : -60, duration:1.6}); else t.scrollIntoView({behavior: RM ? 'auto' : 'smooth'});
    history.replaceState(null, '', hash);
    const h = t.querySelector('h2'); if (h) setTimeout(() => h.focus({preventScroll:true}), RM ? 30 : 1700);
  }, delay);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || a.classList.contains('plat') || a.hasAttribute('data-toast')) return;
  const h = a.getAttribute('href'); if (h.length < 2 || !$(h)) return;
  e.preventDefault(); fermeMenu(); goTo(h);
});
/* Le chat commente ton défilement (une fois) */
let vitesseDite = false, finDite = false, dernierScroll = scrollY, dernierT = performance.now();
addEventListener('scroll', () => {
  const t = performance.now(), v = Math.abs(scrollY - dernierScroll) / Math.max(16, t - dernierT); dernierScroll = scrollY; dernierT = t;
  if (!vitesseDite && v > 6 && scrollY > innerHeight){ vitesseDite = true; toast('Doucement ! Tu vas renverser mon café.'); }
  if (!finDite && innerHeight + scrollY > document.body.scrollHeight - 40){ finDite = true; toast('Tu as tout lu, jusqu’aux mentions légales. Respect.'); }
}, {passive:true});

/* ---------- Barre ---------- */
const barre = $('#barre'), IDS = ['articles','videos','comptoir','habitues'];
if (G){
  ScrollTrigger.create({trigger:'#articles', start:'top 75%', refreshPriority:-1, onEnter:() => barre.classList.remove('cachee'), onLeaveBack:() => { barre.classList.add('cachee'); fermeMenu(); }});
  IDS.forEach(id => ScrollTrigger.create({trigger:'#' + id, start:'top 50%', end:'bottom 50%', refreshPriority:-1, onToggle:s => { if (!s.isActive) return;
    $$('.barre a[href^="#"]').forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }}));
} else barre.classList.remove('cachee');

/* ---------- Démarrage : moment de la journée et bouderie mémorisée ---------- */
appliqueMoment(moment, false);
if (stock.lire('boude', false)){ etat = 'boude'; $('#ardoise').classList.add('boude'); setPose('boude', {force:true}); say('Toujours fâché. Tu n’as pas oublié la croquette, j’espère ?'); }
else say(MOMENTS[moment].dit);

/* Somnolence après 25 s sans rien faire */
let lastAct = performance.now(), heroVisible = true;
['pointermove','keydown','scroll','touchstart','wheel'].forEach(ev => addEventListener(ev, () => { lastAct = performance.now(); if (etat === 'calme' && pose === 'somnolence'){ setPose('surprise', {force:true}); say('Hein ? Je ne dormais pas. Je reposais mes moustaches.'); } }, {passive:true}));
setInterval(() => { if (etat === 'calme' && heroVisible && base !== 'dort' && pose !== 'somnolence' && performance.now() - lastAct > 25000){ setPose('somnolence'); say('…'); } }, 2000);
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe($('#accueil'));

/* ---------- Écriture à la craie (titre lettre par lettre) ---------- */
const SVGNS = 'http://www.w3.org/2000/svg';
$$('#titre-craie text').forEach(t => { const s = t.textContent; t.textContent = ''; [...s].forEach(ch => { const ts = document.createElementNS(SVGNS, 'tspan'); ts.textContent = ch; t.appendChild(ts); }); });

if (!G || RM) return;

const baton = $('.baton');
function writeLine(tl, el, at){
  tl.fromTo(el, {clipPath:'inset(-30% 100% -30% -10%)'}, {clipPath:'inset(-30% 0% -30% -10%)', duration:.5, ease:'none',
    onStart(){ gsap.set(baton, {opacity:1}); },
    onUpdate(){ const r = el.getBoundingClientRect(), p = this.progress(), x = r.left + r.width * p, y = r.top + r.height * .62;
      gsap.set(baton, {x, y:y - 4, rotate:-38 + Math.sin(p * 30) * 6}); if (Math.random() < .55) dust(x, y, 2); }}, at);
}
function intro(){
  const lettres = $$('#titre-craie tspan').filter(t => t.textContent.trim());
  gsap.set(lettres, {attr:{'stroke-dasharray':700, 'stroke-dashoffset':700, 'fill-opacity':0, 'stroke-opacity':1}});
  gsap.set('.plat', {clipPath:'inset(-30% 100% -30% -10%)'});
  const enColere = etat === 'boude';
  const tl = gsap.timeline({defaults:{ease:'power3.out'}});
  tl.from('.hero-bg img', {scale:1.22, filter:'blur(16px) saturate(1.05) brightness(.4)', duration:2.4, ease:'power2.out'}, 0)
    .from('.ardoise-intro', {y:100, rotateX:26, autoAlpha:0, duration:1.1}, .15)
    .from('.surtitre', {autoAlpha:0, duration:.5}, .8)
    .from('.chat-zone', {y:80, autoAlpha:0, duration:.7, ease:'back.out(1.8)', onStart:() => { if (!enColere && etat === 'calme' && base !== 'dort'){ setPose('craie', {force:true}); say('Chut, j’écris la carte. Une seule craie, zéro rature.'); } }}, .75);
  lettres.forEach((t, i) => tl.to(t, {attr:{'stroke-dashoffset':0}, duration:.5, ease:'power1.inOut', onStart:() => { const r = t.getBoundingClientRect(); dust(r.left + r.width / 2, r.top + r.height * .6, 5); }}, 1 + i * .07));
  const tEnd = 1 + lettres.length * .07 + .35;
  tl.to(lettres, {attr:{'fill-opacity':1, 'stroke-opacity':.55}, duration:.6, stagger:.015}, tEnd - .25);
  const t0 = tEnd + .2, plats = $$('.plat');
  plats.forEach((a, i) => writeLine(tl, a, t0 + i * .5));
  const t1 = t0 + plats.length * .5;
  tl.to(baton, {autoAlpha:0, y:'+=40', duration:.3}, t1)
    .set('.plat', {clearProps:'clipPath'}, t1)
    .add(() => { if (etat === 'calme' && pose === 'craie'){ setPose(base, {force:true}); say(MOMENTS[moment].dit); } }, t1)
    .from(['.rebord', '.horloge'], {autoAlpha:0, y:8, duration:.5, stagger:.1}, t1 + .2);
  const accel = () => { if (tl.progress() < 1) tl.timeScale(4); ['pointerdown','keydown','wheel','touchstart'].forEach(ev => removeEventListener(ev, accel)); };
  ['pointerdown','keydown','wheel','touchstart'].forEach(ev => addEventListener(ev, accel, {passive:true}));
}

/* Parallaxe douce et respiration */
gsap.to('.hero-bg img', {xPercent:-1.6, yPercent:1.2, duration:10, ease:'sine.inOut', yoyo:true, repeat:-1});
gsap.to('.chat-cadre', {scaleY:1.014, scaleX:1.006, duration:1.9, ease:'sine.inOut', yoyo:true, repeat:-1});
const px = {bg:gsap.quickTo('.hero-bg', 'x', {duration:1.2, ease:'power3'}), by:gsap.quickTo('.hero-bg', 'y', {duration:1.2, ease:'power3'}),
  ry:gsap.quickTo('.ardoise-intro', 'rotationY', {duration:1.4, ease:'power3'}), rx:gsap.quickTo('.ardoise-intro', 'rotationX', {duration:1.4, ease:'power3'})};
addEventListener('pointermove', e => { if (!heroVisible) return; const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; px.bg(nx * -18); px.by(ny * -12); px.ry(nx * 3); px.rx(ny * -2); }, {passive:true});

/* Panneaux de section qui basculent */
$$('.panneau').forEach(p => gsap.from(p, {rotateX:-100, transformPerspective:900, duration:1.4, ease:'elastic.out(1,.45)', scrollTrigger:{trigger:p, start:'top 88%', toggleActions:'play none none reverse'}}));

Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(() => { intro(); ScrollTrigger.refresh(); });
addEventListener('load', () => ScrollTrigger.refresh());
})();
