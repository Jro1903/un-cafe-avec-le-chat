/* Une console d'entraînement : saisie, historique (flèches), missions. Rien n'est exécuté pour de vrai. */
import {el, insec} from './dom';

export interface Mission { t: string; aide: string; ok: () => boolean }
export function console_(z: HTMLElement, o: {invite: () => string; lancer: (ligne: string) => string; missions: Mission[]; fin: string; apres?: () => void}) {
  const sortie = el('div', {className: 'cons-sortie', role: 'log', tabIndex: 0, 'aria-label': 'Résultat des commandes'}), invite = el('span', {});
  const saisie = el('input', {id: 'cons-' + z.dataset.labo, autocomplete: 'off', spellcheck: false, 'aria-label': 'Commande', autocapitalize: 'off'});
  const passe: string[] = []; let k = 0;
  const faites = new Set<number>(), liste = el('ol', {className: 'missions'}), dit = el('p', {role: 'status'});
  const ecrire = (t: string, c = '') => { if (t) { sortie.append(el('pre', {className: c}, t)); sortie.scrollTop = sortie.scrollHeight; } };
  const verifier = () => {
    o.missions.forEach((m, i) => { if (!faites.has(i) && [...Array(i).keys()].every(j => faites.has(j)) && m.ok()) faites.add(i); });
    const courant = o.missions.findIndex((_, i) => !faites.has(i));
    liste.replaceChildren(...o.missions.map((m, i) => el('li', {className: faites.has(i) ? 'faite' : i === courant ? 'courante' : ''}, m.t, i === courant && el('details', {}, el('summary', {}, 'Un indice'), el('code', {}, m.aide)))));
    dit.textContent = courant < 0 ? insec(o.fin) : `${faites.size} sur ${o.missions.length} missions.`;
    invite.textContent = o.invite(); o.apres?.();
  };
  const formulaire = el('form', {className: 'cons-ligne', onsubmit: (e: Event) => {
    e.preventDefault(); const l = saisie.value.trim(); if (!l) return;
    passe.push(l); k = passe.length; ecrire(`${o.invite()} ${l}`, 'cmd');
    if (/^(cls|clear)$/.test(l)) sortie.replaceChildren(); else ecrire(o.lancer(l));
    saisie.value = ''; verifier();
  }}, invite, saisie, el('button', {type: 'submit'}, 'Lancer'));
  saisie.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); k = Math.max(0, Math.min(passe.length, k + (e.key === 'ArrowUp' ? -1 : 1))); saisie.value = passe[k] ?? ''; }
  });
  verifier();
  return {console: el('div', {className: 'cons'}, sortie, formulaire), missions: el('div', {}, dit, liste), ecrire, verifier};
}
