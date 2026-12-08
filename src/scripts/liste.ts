/* Les listes filtrables (prompts testés, lexique) : recherche, filtres par niveau ou par outil, bouton copier.
   Tout se passe dans le navigateur : rien n'est envoyé, rien n'est gardé. */
import {$, $$, toast} from './commun';

const items = $$('[data-item]');
const etat: Record<string, string> = {niveau: 'tous', outil: 'tous'};
let q = '';
const recherche = $<HTMLInputElement>('#recherche');
const compte = $('#compte');
const vide = $('#vide');
const sansAccents = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function filtrer() {
  let n = 0;
  items.forEach(el => {
    const ok = (etat.niveau === 'tous' || el.dataset.niveau === etat.niveau)
      && (etat.outil === 'tous' || (el.dataset.outils || '').split('|').includes(etat.outil))
      && (!q || sansAccents(el.dataset.texte || el.textContent || '').includes(q));
    el.hidden = !ok; if (ok) n++;
  });
  $$('[data-groupe]').forEach(g => { g.hidden = !$$('[data-item]', g).some(el => !el.hidden); });
  const filtre = q || etat.niveau !== 'tous' || etat.outil !== 'tous';
  if (compte) {
    const [un, plusieurs] = (compte.dataset.mots || 'résultat|résultats').split('|');
    compte.innerHTML = '';
    compte.append(`${n} ${n > 1 ? plusieurs : un}${filtre ? ' sur ' + items.length : ''}`);
    if (filtre) { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'tout afficher'; b.addEventListener('click', raz); compte.append(' · ', b); }
  }
  if (vide) vide.hidden = n > 0;
}

function choisir(groupe: string, valeur: string) {
  etat[groupe] = valeur;
  $$(`[data-filtre="${groupe}"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.valeur === valeur)));
  filtrer();
}
function raz() {
  q = ''; if (recherche) recherche.value = '';
  Object.keys(etat).forEach(g => choisir(g, 'tous'));
}

$$('[data-filtre]').forEach(b => b.addEventListener('click', () => choisir(b.dataset.filtre!, b.dataset.valeur!)));
let t: number | undefined;
recherche?.addEventListener('input', () => { clearTimeout(t); t = window.setTimeout(() => { q = sansAccents(recherche.value.trim()); filtrer(); }, 120); });
$$('[data-raz]').forEach(b => b.addEventListener('click', raz));

/* Copier un prompt */
$$<HTMLButtonElement>('[data-copier]').forEach(b => b.addEventListener('click', async () => {
  const pre = document.getElementById(b.dataset.copier!); if (!pre) return;
  const lib = b.textContent;
  try { await navigator.clipboard.writeText(pre.textContent || ''); b.textContent = 'Copié !'; toast('Prompt copié. Remplace les crochets, et à toi de jouer.'); }
  catch { const r = document.createRange(); r.selectNodeContents(pre); getSelection()!.removeAllRanges(); getSelection()!.addRange(r); toast('Le texte est sélectionné : fais Ctrl + C pour le copier.'); }
  setTimeout(() => { b.textContent = lib; }, 2200);
}));

filtrer();
