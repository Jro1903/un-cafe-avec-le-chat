/* Schémas animés : « voir d'abord ». Chaque schéma est une scène SVG et une suite d'étapes. */
import {el, calme} from './dom';

const NS = 'http://www.w3.org/2000/svg';
export const s = (tag: string, a: Record<string, string | number> = {}, texte = '') => {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(a)) n.setAttribute(k, String(v));
  if (texte) n.textContent = texte;
  return n as SVGElement;
};
export interface Etape { t: string; x: string; montre: (scene: Record<string, SVGElement>, anime: boolean) => void }

/* Le lecteur : étapes à la main, ou lecture automatique. */
export function lecteur(z: HTMLElement, titre: string, scene: SVGSVGElement, noms: Record<string, SVGElement>, etapes: Etape[]) {
  let i = 0, horloge = 0;
  const h = el('p', {className: 'sch-titre'}), x = el('p', {}), compte = el('span', {className: 'sch-compte'});
  const avant = el('button', {type: 'button', onclick: () => { stop(); aller(i - 1); }}, 'Précédent');
  const suite = el('button', {type: 'button', className: 'fort', onclick: () => { stop(); aller(i === etapes.length - 1 ? 0 : i + 1); }}, 'Suivant');
  const lire = el('button', {type: 'button', onclick: () => horloge ? stop() : jouer()}, 'Lecture');
  const stop = () => { clearInterval(horloge); horloge = 0; lire.textContent = 'Lecture'; };
  const jouer = () => {
    if (i === etapes.length - 1) aller(0);
    lire.textContent = 'Pause';
    horloge = window.setInterval(() => { if (!z.offsetParent || i >= etapes.length - 1) return stop(); aller(i + 1); }, 6000);
  };
  const aller = (k: number) => {
    const avance = k === i + 1;
    i = Math.max(0, Math.min(etapes.length - 1, k));
    const e = etapes[i];
    h.textContent = e.t; x.replaceChildren(...el('p', {}, e.x).childNodes);
    compte.textContent = `${i + 1} / ${etapes.length}`;
    avant.disabled = i === 0; suite.textContent = i === etapes.length - 1 ? 'Revoir' : 'Suivant';
    e.montre(noms, avance && !calme);
  };
  z.classList.add('schema');
  z.append(el('h2', {}, titre), el('div', {className: 'sch-corps'}, scene, el('div', {className: 'sch-texte'}, compte, el('div', {'aria-live': 'polite'}, h, x), el('div', {className: 'boutons'}, avant, suite, lire))));
  aller(0);
}

export const SCHEMAS: Record<string, (z: HTMLElement) => void> = {
  web(z) {
    const svg = s('svg', {viewBox: '0 0 440 340', role: 'img', 'aria-label': 'Le trajet d\'une page : ton PC, GitHub, l\'hébergeur, le visiteur'}) as SVGSVGElement;
    const L: Record<string, [number, number, string]> = {pc: [95, 75, 'Ton PC'], gh: [345, 75, 'GitHub'], heb: [345, 255, 'Hébergeur'], vis: [95, 255, 'Visiteur']};
    svg.append(s('path', {d: 'M168 75H272M345 128V202M272 255H168', class: 'sch-route'}));
    const n: Record<string, SVGElement> = {};
    for (const [k, [x, y, t]] of Object.entries(L)) {
      const g = s('g', {class: 'sch-lieu'});
      g.append(s('rect', {x: x - 73, y: y - 50, width: 146, height: 100, rx: 4}), s('text', {x, y: y - 22, 'text-anchor': 'middle'}, t));
      const v = s('text', {x, y: y + 24, 'text-anchor': 'middle', class: 'sch-version'}); g.append(v);
      svg.append(g); n[k] = g; n[k + 'V'] = v;
    }
    const paquet = s('g', {class: 'sch-paquet'}); paquet.append(s('rect', {x: -21, y: -14, width: 42, height: 28, rx: 3}), s('text', {x: 0, y: 6, 'text-anchor': 'middle'}, 'v1'));
    svg.append(paquet);
    const poser = (actif: string[], v: Record<string, string>, trajet?: [string, string, string]) => (_: unknown, anime: boolean) => {
      for (const k of Object.keys(L)) { n[k].classList.toggle('actif', actif.includes(k)); n[k + 'V'].textContent = v[k] || 'vide'; n[k].classList.toggle('vide', !v[k]); }
      paquet.style.opacity = '0';
      paquet.getAnimations().forEach(a => a.cancel());
      if (trajet && anime) {
        const [a, b, t] = trajet, A = L[a], B = L[b];
        paquet.lastElementChild!.textContent = t;
        paquet.animate([{transform: `translate(${A[0]}px,${A[1]}px)`, opacity: 1}, {transform: `translate(${B[0]}px,${B[1]}px)`, opacity: 1, offset: .9}, {transform: `translate(${B[0]}px,${B[1]}px)`, opacity: 0}], {duration: 1700, easing: 'ease-in-out'});
      }
    };
    lecteur(z, 'Regarde d\'abord : le trajet d\'une page', svg, n, [
      {t: 'Tu crées une page', x: 'Elle existe dans un dossier de ton PC. Personne d\'autre ne peut la voir.', montre: poser(['pc'], {pc: 'version 1'})},
      {t: 'Tu envoies une copie sur GitHub', x: 'GitHub garde l\'historique complet du projet. Ce n\'est pas encore un site.', montre: poser(['pc', 'gh'], {pc: 'version 1', gh: 'version 1'}, ['pc', 'gh', 'v1'])},
      {t: 'L\'hébergeur récupère le projet', x: 'Il voit le changement, construit le site, et le garde prêt jour et nuit.', montre: poser(['gh', 'heb'], {pc: 'version 1', gh: 'version 1', heb: 'version 1'}, ['gh', 'heb', 'v1'])},
      {t: 'Quelqu\'un tape ton adresse', x: 'Le DNS, l\'annuaire du web, indique quel serveur appeler. La demande part vers l\'hébergeur, pas vers ton PC.', montre: poser(['vis', 'heb'], {pc: 'version 1', gh: 'version 1', heb: 'version 1', vis: '?'}, ['vis', 'heb', '?'])},
      {t: 'Le navigateur assemble la page', x: 'Il reçoit du HTML (structure), du CSS (apparence) et du JavaScript (actions). La page s\'affiche chez le visiteur.', montre: poser(['heb', 'vis'], {pc: 'version 1', gh: 'version 1', heb: 'version 1', vis: 'version 1'}, ['heb', 'vis', 'v1'])},
      {t: 'Tu corriges une faute', x: 'Sur ton PC, c\'est la version 2. En ligne, toujours la 1. Tant que tu n\'as pas refait le trajet, rien ne change pour le visiteur.', montre: poser(['pc'], {pc: 'version 2', gh: 'version 1', heb: 'version 1', vis: 'version 1'})},
    ]);
  },

  git(z) {
    const svg = s('svg', {viewBox: '0 0 440 300', role: 'img', 'aria-label': 'L\'historique d\'un projet : commits, branche, fusion et annulation'}) as SVGSVGElement;
    const n: Record<string, SVGElement> = {}, M = 200, B = 95;
    const trait = (id: string, d: string, c = '') => { n[id] = s('path', {d, class: 'sch-lien ' + c}); svg.append(n[id]); };
    trait('l2', `M45 ${M}H105`); trait('l3', `M105 ${M}L165 ${B}`, 'b'); trait('l4', `M165 ${B}H225`, 'b');
    trait('l5', `M225 ${B}L285 ${M}`, 'b pointille'); trait('l5m', `M105 ${M}H285`); trait('l6', `M285 ${M}H340`); trait('l7', `M340 ${M}H395`);
    const point = (id: string, x: number, y: number, t: string, c = '') => { const g = s('g', {class: 'sch-commit ' + c}); g.append(s('circle', {cx: x, cy: y, r: 17}), s('text', {x, y: y + 6, 'text-anchor': 'middle'}, t)); n[id] = g; svg.append(g); };
    point('c1', 45, M, '1'); point('c2', 105, M, '2'); point('c3', 165, B, '3', 'b'); point('c4', 225, B, '4', 'b'); point('c5', 285, M, '5'); point('c6', 340, M, '6', 'casse'); point('c7', 395, M, '7');
    const mot = (id: string, x: number, y: number, t: string, c = '') => { n[id] = s('text', {x, y, 'text-anchor': 'middle', class: 'sch-mot ' + c}, t); svg.append(n[id]); };
    mot('mMain', 75, M + 50, 'branche main'); mot('mBr', 195, B - 34, 'branche horaires', 'b'); mot('mPr', 318, B + 28, 'pull request', 'b'); mot('mCasse', 330, M + 50, 'cassé', 'rouge'); mot('mRev', 395, M - 34, 'revert');
    const voir = (...ids: string[]) => () => { for (const [k, g] of Object.entries(n)) g.classList.toggle('vu', ids.includes(k)); };
    const base = ['c1', 'mMain', 'c2', 'l2'], br = [...base, 'c3', 'l3', 'mBr'], br2 = [...br, 'c4', 'l4'], fus = [...br2, 'l5', 'l5m', 'c5'];
    lecteur(z, 'Regarde d\'abord : l\'histoire d\'un projet', svg, n, [
      {t: 'Un commit est une photo', x: 'Tu photographies tout le projet à un instant, avec un message. Tu pourras toujours y revenir.', montre: voir('c1', 'mMain')},
      {t: 'Les photos s\'enchaînent', x: 'Chaque commit connaît le précédent. Cette ligne principale s\'appelle « main » : c\'est celle que voient tes visiteurs.', montre: voir(...base)},
      {t: 'Une branche, pour essayer', x: 'Tu pars sur un chemin à côté. La ligne principale ne bouge pas : ton site reste intact.', montre: voir(...br)},
      {t: 'Tu travailles tranquille', x: 'Autant de commits que tu veux. Si l\'essai est raté, tu abandonnes la branche, sans dégât.', montre: voir(...br2)},
      {t: 'La pull request', x: 'Tu demandes : « Voici mes changements, on relit avant de les intégrer ? » Rien n\'est encore fusionné.', montre: voir(...br2, 'l5', 'mPr')},
      {t: 'La fusion', x: 'Relu et accepté : le travail rejoint la ligne principale. Le site se met à jour.', montre: voir(...fus)},
      {t: 'Aïe. Le commit 6 casse le site', x: 'Ça arrivera, avec ou sans IA. Ne supprime rien, ne panique pas.', montre: voir(...fus, 'c6', 'l6', 'mCasse')},
      {t: 'Revert : tu annules proprement', x: 'Le commit 7 fait l\'inverse du 6. Le site remarche, et l\'histoire reste complète. C\'est ton filet de sécurité.', montre: voir(...fus, 'c6', 'l6', 'mCasse', 'c7', 'l7', 'mRev')},
    ]);
  },
};
