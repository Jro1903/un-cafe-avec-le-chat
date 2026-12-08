/* Le niveau en petites tasses (1 débutant, 2 avancé, 3 expert), en SVG, pour les pages construites. */
const TASSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#C4561C" d="M3 8h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V8Zm14 1h1.5a3 3 0 0 1 0 6H17v-2h1.5a1 1 0 0 0 0-2H17V9Z"/></svg>';
export const tasses = (n: number) => `<span class="tasses" aria-label="Niveau ${n} tasse${n > 1 ? 's' : ''} sur 3">${[1, 2, 3].map(i => TASSE.replace('<svg', `<svg class="${i > n ? 'vide' : ''}"`)).join('')}</span>`;

/* Le nom court d'un outil testé : « ChatGPT (gratuit) » devient « ChatGPT ». */
export const nomOutil = (o: string) => o.replace(/\s*\(.*\)\s*$/, '').trim();

/* Un prompt affiché sans risque, avec les passages [à remplacer] surlignés. */
export const promptHTML = (p: string) => p.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]!)).replace(/\[([^\]]+)\]/g, '<mark>[$1]</mark>');
