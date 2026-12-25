/* Progression de l'apprenant : tout reste dans le navigateur (localStorage, « cafe.formation »). */
import {$, el} from './dom';

export interface Etat {
  lu: Record<string, boolean>; cas: Record<string, boolean>; notesCas: Record<string, number>;
  quiz: Record<string, number>; quizLe: Record<string, number>;
  interro: Record<string, {n: number; d: number}>; rates: Record<string, boolean>;
  cartes: Record<string, {n: number; d: number}>; champs: Record<string, string>; notes: number[];
  oral: {t: string; n: number; s: number; d: number}[]; dernier?: string;
}
const CLE = 'cafe.formation';
const vide = (): Etat => ({lu: {}, cas: {}, notesCas: {}, quiz: {}, quizLe: {}, interro: {}, rates: {}, cartes: {}, champs: {}, notes: [], oral: []});
export const etat: Etat = vide();
try { Object.assign(etat, JSON.parse(localStorage.getItem(CLE) || '{}')); } catch { /* stockage indisponible */ }
export const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* idem */ } };
export function remplacer(recu: Partial<Etat>) { delete etat.dernier; Object.assign(etat, vide(), recu); garder(); }

let minuterie = 0;
export function annoncer(t: string) { const a = $('.annonce'); a.textContent = t; a.classList.add('vu'); clearTimeout(minuterie); minuterie = window.setTimeout(() => a.classList.remove('vu'), 2600); }
export async function copier(t: string) {
  try { await navigator.clipboard.writeText(t); annoncer('Copié.'); }
  catch { annoncer('Copie refusée par le navigateur : sélectionne le texte à la main.'); }
}
/* Un champ dont la valeur est gardée d'une visite à l'autre. */
export function champ(id: string, defaut: string, props: Record<string, any> = {}, tag: 'input' | 'textarea' = 'input') {
  const n = el(tag, {id: 'f-' + id, ...props}) as HTMLInputElement;
  n.value = etat.champs[id] ?? defaut;
  n.addEventListener('input', () => { etat.champs[id] = n.value; garder(); });
  return n;
}
export const etiquette = (t: string, n: HTMLElement, aide = '') => el('label', {htmlFor: n.id}, t, aide && el('small', {}, aide), n);
