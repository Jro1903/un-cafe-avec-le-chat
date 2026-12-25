/* Ateliers des modules 6 (images), 7 (données) et 16 (IA locale). */
import {el, nombre} from './dom';
import {champ, etiquette, copier} from './etat';
import {s} from './schemas';

/* Une rangée de boutons à choix unique. */
function choix<T extends string>(titre: string, options: readonly T[], depart: T, change: (v: T) => void) {
  const bs: HTMLButtonElement[] = options.map(o => el('button', {type: 'button', 'aria-pressed': String(o === depart), onclick: (e: Event) => { bs.forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); change(o); }}, o));
  return el('div', {role: 'group', 'aria-label': titre, className: 'reglage'}, el('strong', {}, titre), el('div', {className: 'boutons'}, ...bs));
}

export function cadrage(z: HTMLElement) {
  const PLANS = {'Plan large': [300, 150], 'Plan moyen': [208, 148], 'Gros plan': [92, 92]} as const;
  const ANGLES = {'À hauteur d\'yeux': [1, 1, 206], 'Plongée': [1.06, .74, 128], 'Contre-plongée': [.96, 1.2, 262]} as const;
  const LUMIERES = {'Matin doux': ['#f6e3c5', '#c99f6b', '#fff3d6', 0], 'Contre-jour': ['#ffc46b', '#7a4a24', '#fff6c9', .06], 'Néon froid': ['#5a7fb0', '#27334f', '#c9f1ff', .22]} as const;
  const FORMATS = {'Bannière 16:9': 16 / 9, 'Publication 4:5': 4 / 5, 'Story 9:16': 9 / 16} as const;
  const VIDES = {'Aucun': 0, 'À gauche': -1, 'À droite': 1} as const;
  let plan: keyof typeof PLANS = 'Plan moyen', angle: keyof typeof ANGLES = 'À hauteur d\'yeux', lumiere: keyof typeof LUMIERES = 'Matin doux', format: keyof typeof FORMATS = 'Bannière 16:9', vide: keyof typeof VIDES = 'Aucun';
  const svg = s('svg', {role: 'img', class: 'photo'}), sortie = el('pre', {}), avis = el('p', {});
  const mur = s('rect', {x: -500, y: -500, width: 1400, height: 1400}), sol = s('rect', {x: -500, width: 1400, height: 900}), fenetre = s('g'), perso = s('g'), ombre = s('rect', {x: -500, y: -500, width: 1400, height: 1400, fill: '#1a0f08'});
  fenetre.append(s('rect', {x: 262, y: 40, width: 92, height: 92, class: 'jour'}), s('path', {d: 'M308 40V132M262 86H354', stroke: '#6b4a2f', 'stroke-width': 5}), s('rect', {x: 262, y: 40, width: 92, height: 92, fill: 'none', stroke: '#6b4a2f', 'stroke-width': 7}));
  const etagere = s('g'); [62, 108].forEach(y => { etagere.append(s('rect', {x: 34, y, width: 100, height: 6, fill: '#6b4a2f'})); [44, 74, 104].forEach(x => etagere.append(s('rect', {x, y: y - 16, width: 24, height: 16, rx: 8, fill: '#b9742f'}))); });
  perso.append(s('path', {d: 'M152 262C150 176 164 146 200 146S250 176 248 262Z', fill: '#efe9dc'}), s('path', {d: 'M176 166H224V262H176Z', fill: '#DF2E17'}), s('rect', {x: 190, y: 124, width: 20, height: 30, fill: '#a9693f'}), s('ellipse', {cx: 200, cy: 100, rx: 28, ry: 33, fill: '#bd7a4c'}), s('path', {d: 'M170 98C166 58 234 56 230 98C222 80 204 76 194 78C182 80 174 86 170 98Z', fill: '#2b1a12'}), s('circle', {cx: 200, cy: 58, r: 13, fill: '#2b1a12'}),
    s('circle', {cx: 190, cy: 101, r: 3, fill: '#1c120c'}), s('circle', {cx: 211, cy: 101, r: 3, fill: '#1c120c'}), s('path', {d: 'M190 115Q200 124 211 115', fill: 'none', stroke: '#1c120c', 'stroke-width': 3, 'stroke-linecap': 'round'}), s('path', {d: 'M156 190Q138 224 176 232M244 190Q262 224 224 232', fill: 'none', stroke: '#efe9dc', 'stroke-width': 17, 'stroke-linecap': 'round'}), s('ellipse', {cx: 200, cy: 232, rx: 36, ry: 13, fill: '#c98338'}), s('path', {d: 'M180 230l8-7M196 228l8-7M212 230l8-7', stroke: '#8a5220', 'stroke-width': 3}));
  const comptoir = s('rect', {x: 90, y: 244, width: 220, height: 200, fill: '#8a5a34'});
  const decor = s('g'); decor.append(perso, comptoir); svg.append(mur, sol, etagere, fenetre, decor, ombre);
  const maj = () => {
    const [h, cy] = PLANS[plan], [ex, ey, horizon] = ANGLES[angle], [cm, cs, jour, nuit] = LUMIERES[lumiere], r = FORMATS[format], w = Math.max(h * r, h * .72), hh = w / r;
    const cible = angle === 'Contre-plongée' && plan !== 'Plan large' ? cy - 18 : angle === 'Plongée' && plan !== 'Plan large' ? cy + 24 : cy, cx = 200 + VIDES[vide] * w * .23;
    svg.setAttribute('viewBox', `${cx - w / 2} ${cible - hh / 2} ${w} ${hh}`);
    svg.setAttribute('aria-label', `Boulangère, ${plan}, ${angle}, ${lumiere}`);
    mur.setAttribute('fill', cm); sol.setAttribute('fill', cs); sol.setAttribute('y', String(horizon)); ombre.setAttribute('opacity', String(nuit)); (fenetre.firstElementChild as SVGElement).setAttribute('fill', jour);
    decor.setAttribute('transform', `translate(200 240) scale(${ex} ${ey}) translate(-200 -240)`);
    /* Contre-jour : la fenêtre passe derrière elle, son corps devient sombre. */
    fenetre.setAttribute('transform', lumiere === 'Contre-jour' ? 'translate(-262 -62) scale(1.5)' : '');
    decor.style.filter = lumiere === 'Contre-jour' ? 'brightness(.36)' : ''; svg.style.setProperty('--r', String(r));
    sortie.textContent = `Photo d'une boulangère derrière son comptoir, un pain dans les mains.\nCadrage : ${plan.toLowerCase()}, ${angle.toLowerCase()}.\nLumière : ${{'Matin doux': 'matin doux, venant de la fenêtre à droite', 'Contre-jour': 'contre-jour chaud, silhouette sombre, fenêtre très claire derrière elle', 'Néon froid': 'néon froid, ombres bleutées'}[lumiere]}.\nPalette : crème, brun, une seule touche de rouge sur le tablier.\n${vide === 'Aucun' ? '' : `Composition : espace vide ${vide.toLowerCase()} pour un titre.\n`}Format : ${format.split(' ').pop()}. Aucun texte dans l'image.`;
    avis.textContent = angle === 'Contre-plongée' ? 'La contre-plongée grandit le personnage : force, fierté. Attention, elle peut aussi intimider.' : angle === 'Plongée' ? 'La plongée écrase le personnage et montre le contexte. Peu flatteuse pour un portrait de recrutement.' : plan === 'Gros plan' ? 'Le gros plan crée l\'émotion, mais le métier disparaît du cadre.' : lumiere === 'Contre-jour' ? 'Le contre-jour raconte une ambiance. On perd le visage : à éviter si l\'on doit reconnaître quelqu\'un.' : format === 'Story 9:16' ? 'En vertical, tout ce qui est sur les côtés disparaît. On ne recadre pas une bannière, on la repense.' : vide !== 'Aucun' ? 'L\'espace vide se demande avant. Après, il faut l\'inventer.' : 'Cadrage neutre et lisible. Bon point de départ pour une série.';
  };
  z.append(el('h3', {}, 'Atelier : dirige la photo'), el('p', {}, 'Un seul réglage à la fois. Regarde l\'image, puis la phrase qui la commande.'),
    el('div', {className: 'studio'}, el('div', {className: 'cadre-photo'}, svg as unknown as HTMLElement), el('div', {className: 'reglages'},
      choix('Cadrage', Object.keys(PLANS) as (keyof typeof PLANS)[], plan, v => { plan = v; maj(); }), choix('Angle', Object.keys(ANGLES) as (keyof typeof ANGLES)[], angle, v => { angle = v; maj(); }), choix('Lumière', Object.keys(LUMIERES) as (keyof typeof LUMIERES)[], lumiere, v => { lumiere = v; maj(); }),
      choix('Espace pour un titre', Object.keys(VIDES) as (keyof typeof VIDES)[], vide, v => { vide = v; maj(); }), choix('Format', Object.keys(FORMATS) as (keyof typeof FORMATS)[], format, v => { format = v; maj(); }))),
    el('div', {className: 'papier', role: 'status'}, avis, sortie), el('button', {type: 'button', className: 'fort', onclick: () => copier(sortie.textContent!)}, 'Copier la demande'));
  maj();
}

export function nettoyage(z: HTMLElement) {
  type L = {n: number; ia: boolean; brut: string; v: number; m: number; pb?: 'heure' | 'double' | 'vide' | 'bloque'};
  const l = (n: number, ia: boolean, v: number): L => ({n, ia, brut: v + ' min', v, m: v});
  const lignes: L[] = [l(1, false, 28), l(2, false, 32), l(3, false, 25), l(4, false, 30), {n: 5, ia: false, brut: '0,5 h', v: .5, m: 30, pb: 'heure'}, l(6, false, 35), l(7, false, 27), l(8, false, 31),
    l(9, true, 14), l(10, true, 16), l(11, true, 12), l(12, true, 18), l(13, true, 15), {n: 13, ia: true, brut: '15 min', v: 15, m: 15, pb: 'double'}, {n: 15, ia: true, brut: 'vide', v: 0, m: 0, pb: 'vide'}, {n: 16, ia: true, brut: '95 min', v: 95, m: 95, pb: 'bloque'}];
  const actions = {heure: 'Convertir « 0,5 h » en 30 minutes', double: 'Retirer la relance 13, saisie deux fois', vide: 'Écarter la case vide, comptée comme zéro', bloque: 'Mettre de côté le dossier bloqué, et l\'écrire'} as const;
  const c = Object.fromEntries(Object.keys(actions).map(k => [k, el('input', {type: 'checkbox', id: 'f-net-' + k})])) as Record<keyof typeof actions, HTMLInputElement>;
  const points = el('div', {className: 'colonnes'}), bilan = el('div', {role: 'status'});
  const moy = (t: number[]) => t.reduce((a, b) => a + b, 0) / t.length, med = (t: number[]) => { const o = [...t].sort((a, b) => a - b), k = o.length >> 1; return o.length % 2 ? o[k] : (o[k - 1] + o[k]) / 2; };
  const maj = () => {
    const garde = (x: L) => !x.pb || x.pb === 'heure' || !c[x.pb].checked, val = (x: L) => x.pb === 'heure' && c.heure.checked ? x.m : x.v;
    points.replaceChildren(...[false, true].map(ia => el('div', {}, el('strong', {}, ia ? 'Avec IA, vérification comprise' : 'Sans IA'), el('ol', {}, ...lignes.filter(x => x.ia === ia).map(x => {
      const regle = x.pb && c[x.pb].checked;
      return el('li', {className: (garde(x) ? '' : 'retire') + (x.pb && !regle ? ' louche' : '')}, el('span', {}, 'n° ' + x.n), el('i', {style: `width:${Math.max(1, val(x) / 95 * 100)}%`}), el('b', {}, x.pb === 'heure' && regle ? '30 min' : x.brut));
    })))));
    const a = lignes.filter(x => !x.ia && garde(x)).map(val), b = lignes.filter(x => x.ia && garde(x)).map(val), gm = (1 - moy(b) / moy(a)) * 100, gd = (1 - med(b) / med(a)) * 100, faits = Object.values(c).filter(x => x.checked).length;
    bilan.replaceChildren(el('div', {className: 'chiffres'}, el('p', {}, el('span', {className: 'grand'}, nombre(gm) + ' %'), el('br'), 'de gain, selon la moyenne'), el('p', {}, el('span', {className: 'grand'}, nombre(gd) + ' %'), el('br'), 'de gain, selon la médiane'), el('p', {}, el('span', {className: 'grand'}, `${a.length} et ${b.length}`), el('br'), 'cas comptés')),
      el('div', {className: 'papier', style: 'margin-top:14px'}, el('p', {}, faits === 0 ? 'Voilà ce que tu obtiens en demandant « analyse ce fichier ». Quatre lignes sont suspectes. Trouve pourquoi avant de cocher.' : faits < 4 ? 'Le chiffre a bougé, pas la réalité. Tant qu\'il reste une ligne suspecte, tu ne peux rien annoncer.' : 'Tu peux écrire : « Temps médian divisé par deux sur 13 cas. Un dossier bloqué, 95 minutes, est traité à part. » Sans la seconde phrase, tu mens par omission.'),
        el('p', {}, `Moyennes : ${nombre(moy(a), 1)} puis ${nombre(moy(b), 1)} min. Médianes : ${nombre(med(a), 1)} puis ${nombre(med(b), 1)} min. ${c.bloque.checked ? '' : 'Remarque comme la médiane résiste mieux au cas extrême que la moyenne.'}`)));
  };
  Object.values(c).forEach(x => x.addEventListener('change', maj));
  z.append(el('h3', {}, 'Atelier : le gain qui change tout seul'), points, el('div', {}, ...(Object.keys(actions) as (keyof typeof actions)[]).map(k => el('label', {className: 'choisir'}, c[k], actions[k]))), bilan); maj();
}

export function memoire(z: HTMLElement) {
  const liste = (id: string, t: string, o: [string, string][], v: string, aide = '') => { const n = el('select', {id: 'f-mem-' + id}, ...o.map(([k, x]) => el('option', {value: k}, x))); n.value = v; n.addEventListener('change', maj); return {n, l: etiquette(t, n, aide)}; };
  const taille = champ('mem-b', '8', {type: 'range', min: '1', max: '70', step: '1'}), dit = el('span', {}), jauge = el('div', {className: 'tient'}), bilan = el('div', {role: 'status'});
  function maj() {
    const b = +taille.value, bits = +pr.n.value, r = +ram.n.value, v = +gpu.n.value, poids = b * bits / 8 * 1.12, total = poids + 1, dispo = Math.max(1, r - 5), surGpu = v > 0 && total <= v, tient = surGpu || total <= dispo;
    const vitesse = (surGpu ? 280 : 45) / poids, place = surGpu ? v : r, occupe = surGpu ? 0 : 5;
    dit.textContent = `Taille du modèle : ${b} milliards de paramètres`;
    jauge.replaceChildren(occupe ? el('i', {className: 'w', style: `width:${occupe / Math.max(place, total + occupe) * 100}%`}, 'Windows') : '', el('i', {className: tient ? 'm' : 'm trop', style: `width:${total / Math.max(place, total + occupe) * 100}%`}, `${nombre(total, 1)} Go`));
    bilan.replaceChildren(el('p', {}, el('span', {className: 'grand'}, !tient ? 'Ça ne tient pas' : vitesse < 5 ? 'Ça tient, mais lentement' : 'Ça tient')),
      el('p', {}, tient ? `Environ ${nombre(total, 1)} Go occupés dans ${surGpu ? 'la carte graphique' : 'la mémoire du PC'}. Vitesse probable : ${vitesse >= 40 ? 'plus vite que tu ne lis' : vitesse >= 12 ? 'à peu près ta vitesse de lecture ou mieux' : vitesse >= 5 ? 'un peu lent, mais utilisable' : 'pénible pour une conversation'}.` : `Il faudrait ${nombre(total, 1)} Go. Tu disposes d'environ ${nombre(Math.max(dispo, v), 0)} Go. Prends un modèle plus petit${bits > 4 ? ', ou passe à 4 bits' : ''}.`),
      el('p', {}, bits === 4 ? 'À 4 bits, le modèle perd un peu en finesse. Pour essayer, c\'est le bon choix.' : bits === 8 ? 'À 8 bits, la perte est faible, le poids double par rapport à 4 bits.' : 'À 16 bits, tu paies surtout de la mémoire. Rarement utile sur un PC.'));
  }
  const pr = liste('p', 'Précision', [['4', '4 bits, compressé'], ['8', '8 bits'], ['16', '16 bits, d\'origine']], '4'), ram = liste('r', 'Mémoire du PC', ['8', '16', '32', '64'].map(x => [x, x + ' Go'] as [string, string]), '16'), gpu = liste('g', 'Mémoire de la carte graphique', [['0', 'aucune carte dédiée'], ...['6', '8', '12', '16', '24'].map(x => [x, x + ' Go'] as [string, string])], '0');
  taille.addEventListener('input', maj);
  z.append(el('h3', {}, 'Atelier : est-ce que ça tient ?'), el('label', {htmlFor: taille.id}, dit, taille), el('div', {className: 'champs'}, pr.l, ram.l, gpu.l), jauge, bilan, el('p', {}, 'Ordre de grandeur, pas une promesse : la vitesse dépend de ta machine, de l\'architecture du modèle et de la longueur du texte. Le calcul réserve 5 Go à Windows et 1 Go au contexte.')); maj();
}
