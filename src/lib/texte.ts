/* Petits outils de texte, partagés entre le serveur (build) et le navigateur. */

/** Typographie française : espaces fines avant « ! ? : ; », dans les guillemets et dans les nombres. */
export const fr = (t: string | number): string =>
  String(t)
    .replace(/ ([!?:;»])/g, ' $1')
    .replace(/« /g, '« ')
    .replace(/(\d) (?=\d{3}\b)/g, '$1 ')
    .replace(/(\d) (€|%|min|km|m²|ans)/g, '$1 $2');

const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
/** « 2026-11-27 » devient « 27 nov. », et le 1er du mois « 1er déc. ». */
export const dateCourte = (d: string): string => {
  const [, m, j] = d.split('-');
  return (+j === 1 ? '1er' : String(+j)) + ' ' + MOIS[+m - 1];
};
