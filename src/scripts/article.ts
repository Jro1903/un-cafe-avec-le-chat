/* Pages article : message privé d'arrivée, copie du prompt, partage, tasse de lecture, sommaire. */
import {$, $$, stock, toast, tamponner} from './commun';

const D = JSON.parse($('#donnees-article').textContent || '{}') as {id: number; titre: string; prompt: string};

/* Le message privé s'affiche quand on arrive par le lien du DM (?dm ou lien court /t/…). */
const dm = $('.dm');
if (dm && new URLSearchParams(location.search).has('dm')) {
  dm.hidden = false;
  $('button', dm).addEventListener('click', () => dm.remove());
}


/* Copier le prompt */
const copier = $<HTMLButtonElement>('#copier');
if (copier) copier.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(D.prompt); copier.textContent = 'Copié !'; toast('Prompt copié. Remplace les crochets, et à toi de jouer.'); }
  catch { const r = document.createRange(); r.selectNodeContents($('#prompt-texte')); getSelection()!.removeAllRanges(); getSelection()!.addRange(r); toast('Le texte est sélectionné : fais Ctrl + C pour le copier.'); }
  setTimeout(() => { copier.textContent = 'Copier le prompt'; }, 2200);
});

/* Partager */
$('#partager').addEventListener('click', async () => {
  const data = {title: D.titre, url: location.origin + location.pathname};
  try { if (navigator.share) { await navigator.share(data); return; } await navigator.clipboard.writeText(data.url); toast('Lien copié. Envoie-le à quelqu’un qui en a besoin.'); }
  catch (e) { if ((e as Error).name !== 'AbortError') toast('Le lien est dans la barre d’adresse, juste au-dessus.'); }
});

/* La tasse se vide au fil de la lecture. Une tasse finie = un tampon, une fois par article. */
const cafe = $('#cafe'), tasse = $('#tasse'), txt = $('#tasse-txt'), corps = $('#texte');
let finie = false;
function lecture() {
  const r = corps.getBoundingClientRect(), total = r.height - innerHeight * .6;
  const p = Math.max(0, Math.min(1, -r.top / Math.max(1, total)));
  cafe.setAttribute('y', String(13 + p * 21));
  txt.textContent = p < .05 ? 'Tasse pleine' : p < .95 ? 'Encore ' + Math.round((1 - p) * 100) + ' %' : 'Tasse finie';
  if (p >= .95 && !finie) {
    finie = true; tasse.classList.add('finie');
    const lus = stock.lire<number[]>('lus', []);
    if (!lus.includes(D.id)) { lus.push(D.id); stock.ecrire('lus', lus); tamponner(); toast('Tasse finie, article lu jusqu’au bout : un tampon de plus sur ta carte de fidélité.'); }
  }
}
addEventListener('scroll', lecture, {passive: true}); lecture();

/* Sommaire : la section en cours est soulignée. */
const liens = $$('.sommaire a');
const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) liens.forEach(a => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), {rootMargin: '-20% 0px -70% 0px'});
$$('h2.t').forEach(h => obs.observe(h));
