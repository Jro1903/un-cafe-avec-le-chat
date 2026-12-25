/* Entraînement oral : enregistrement dans la page, mesure des silences, grille.
   Le son reste en mémoire dans l'onglet : rien n'est envoyé ni sauvegardé. */
import {MODULES} from './cours';
import {ENTRETIEN} from './annexes';
import {$, el, nombre} from './dom';
import {etat, garder, copier, annoncer} from './etat';

const hasard = <T,>(t: T[]) => t[Math.floor(Math.random() * t.length)];
const SUJETS: [string, number, () => [string, string]][] = [
  ['Me présenter', 90, () => ['Présente-toi en 90 secondes.', 'Ton métier, ta preuve la plus forte, pourquoi ce poste. Pas une chronologie.']],
  ['Question d\'entretien', 120, () => hasard(ENTRETIEN)],
  ['Expliquer un module', 120, () => { const m = hasard(MODULES); return [`Sans relire, explique « ${m.titre} » à quelqu'un qui découvre le sujet.`, 'Une idée, un exemple, une limite. Aucun mot inexpliqué.']; }],
  ['Question hostile', 60, () => hasard<[string, string]>([['« L\'IA va supprimer nos postes, et vous venez l\'installer. »', 'Reconnaître, ne rien promettre à la place de l\'employeur, dire qui peut répondre.'], ['« Vous n\'êtes pas développeur. Pourquoi vous écouter ? »', 'Ton rôle exact, une preuve, ce que tu délègues.'], ['« J\'ai testé, ça raconte n\'importe quoi. »', 'Demander l\'exemple, reconnaître le vrai, proposer un test ensemble.'], ['« Votre formation coûte trop cher. »', 'Le coût du problème, un périmètre plus petit, pas de remise.'], ['« Tout ça, c\'est une mode. »', 'Un fait mesuré, une limite, une tâche précise.']])],
];
const GRILLE: [string, string][] = [['ouverture', 'Mon idée est claire dès la première phrase'], ['exemple', 'J\'ai donné un exemple vécu ou un chiffre'], ['mots', 'Je n\'ai laissé aucun mot sans explication'], ['limite', 'J\'ai assumé une limite, sans me dévaloriser'], ['fin', 'J\'ai fini net, sans « voilà »']];
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function oral() {
  const zone = $('[data-oral]');
  let sujet = 0, question: [string, string] = SUJETS[0][2](), arreter: (() => void) | null = null, url = '', numero = 0;
  const liberer = () => { if (url) URL.revokeObjectURL(url); url = ''; };
  const corps = el('div', {className: 'oral'}), choix = el('div', {className: 'choix', role: 'group', 'aria-label': 'Type d\'exercice'}, ...SUJETS.map(([t], i) => el('button', {type: 'button', 'aria-pressed': String(!i), onclick: () => { sujet = i; [...choix.children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); nouvelle(); }}, t)));

  const bilan = (duree: number, niveaux: number[], avecSon: boolean) => {
    const tri = [...niveaux].sort((a, b) => a - b), voix = tri[Math.floor(tri.length * .9)] ?? 0, muet = voix < .008;
    let pauses = 0, suite = 0, max = 0, silence = 0;
    niveaux.forEach(n => { if (n < voix * .14) { suite++; silence++; if (suite === 15) pauses++; max = Math.max(max, suite); } else suite = 0; });
    const dits: string[] = [], prevu = SUJETS[sujet][1];
    if (avecSon) {
      if (muet) dits.push('Le micro n\'a presque rien capté. Vérifie qu\'il est bien choisi et rapproche-toi.');
      else {
        dits.push(`${Math.round(silence / Math.max(1, niveaux.length) * 100)} % de silence, ${pauses} pause${pauses > 1 ? 's' : ''} de plus d'une seconde et demie, la plus longue de ${nombre(max / 10, 1)} s.`);
        if (duree > 25 && !pauses) dits.push('Aucune vraie pause : tu ne laisses pas le temps de comprendre. Respire après chaque idée.');
        if (max > 40) dits.push('Un blanc de plus de quatre secondes. Dis « je réfléchis un instant » : ça rassure.');
      }
      if (duree < prevu * .4) dits.push('Très court. Il manque sans doute l\'exemple.');
      if (duree >= prevu) dits.push('Tu as été coupé. En entretien, dépasser agace : garde deux idées, pas cinq.');
    }
    const cases = GRILLE.map(([id, t]) => ({c: el('input', {type: 'checkbox', id: 'f-oral-' + id}), t})), dit = el('p', {role: 'status'});
    const enregistrer = el('button', {type: 'button', className: 'fort', onclick: () => {
      const n = cases.filter(x => x.c.checked).length;
      etat.oral.push({t: SUJETS[sujet][0], n, s: Math.round(duree), d: Date.now()}); etat.oral = etat.oral.slice(-60); garder(); enregistrer.disabled = true;
      dit.textContent = `${n} sur 5. ${n < 4 ? 'Refais la même question tout de suite, en corrigeant un seul point.' : 'Solide. Change de question.'}`; histoire();
    }}, 'Enregistrer ma note');
    return el('div', {className: 'papier'}, ...dits.map(t => el('p', {}, t)), el('p', {}, el('strong', {}, 'Ce qu\'on attendait. '), question[1]),
      el('div', {}, ...cases.map(x => el('label', {className: 'choisir'}, x.c, x.t))),
      el('div', {className: 'boutons'}, enregistrer, el('button', {type: 'button', onclick: () => copier(`Tu es un recruteur exigeant qui m'a posé cette question à l'oral : ${question[0]}\nCe qu'on attendait : ${question[1]}\n\nVoici la transcription brute de ma réponse (${mmss(duree)}). Ne corrige pas les hésitations de langage, juge le fond.\n1. Cite la phrase la plus faible et dis pourquoi.\n2. Dis ce que tu n'as pas cru, ou ce que tu ne peux pas vérifier.\n3. Donne une note sur 20, la plus basse si tu hésites.\n4. Pose-moi la question de relance que tu poserais vraiment.\nPas de compliment, et n'écris pas la réponse à ma place.\n\nMA RÉPONSE\n[dicte ou colle ici ta réponse]`)}, 'Copier la demande pour Claude')), dit);
  };
  const passe = el('div', {className: 'passe'});
  const histoire = () => {
    const h = etat.oral.slice(-6).reverse();
    passe.replaceChildren(...(h.length ? [el('h2', {}, 'Tes dernières prises'), el('ol', {}, ...h.map(o => el('li', {}, `${new Date(o.d).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long'})}, ${o.t.toLowerCase()}, ${mmss(o.s)} : ${o.n} sur 5`)))] : []));
  };

  const nouvelle = (memeQuestion = false) => {
    numero++; arreter?.(); arreter = null; liberer();
    if (!memeQuestion) question = SUJETS[sujet][2]();
    const prevu = SUJETS[sujet][1], temps = el('p', {className: 'grand', role: 'timer'}, mmss(prevu)), jauge = el('i', {}), apres = el('div', {role: 'status'});
    const sansMicro = el('button', {type: 'button', onclick: () => { apres.replaceChildren(bilan(prevu, [], false)); }}, 'J\'ai répondu sans micro');
    const go = el('button', {type: 'button', className: 'fort'}, 'Enregistrer');
    go.addEventListener('click', async () => {
      if (arreter) return arreter();
      const mien = numero;
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { apres.replaceChildren(el('p', {}, 'Ce navigateur ne permet pas d\'enregistrer ici. Utilise le dictaphone de ton téléphone, puis note-toi avec « J\'ai répondu sans micro ».')); return; }
      let flux: MediaStream;
      go.disabled = true;
      try { flux = await navigator.mediaDevices.getUserMedia({audio: true}); }
      catch { apres.replaceChildren(el('p', {}, 'Le micro est refusé ou absent. Autorise-le dans la barre d\'adresse de ton navigateur, ou utilise le dictaphone de ton téléphone.')); return; }
      finally { go.disabled = false; }
      if (mien !== numero || !$('#oral').classList.contains('active')) { flux.getTracks().forEach(t => t.stop()); return; }
      liberer(); apres.replaceChildren(); sansMicro.hidden = true;
      const rec = new MediaRecorder(flux), bouts: Blob[] = [], audio = new AudioContext(), ana = audio.createAnalyser(), tampon = new Float32Array(1024), niveaux: number[] = [], debut = performance.now();
      ana.fftSize = 1024; audio.createMediaStreamSource(flux).connect(ana);
      const horloge = window.setInterval(() => {
        ana.getFloatTimeDomainData(tampon);
        const rms = Math.sqrt(tampon.reduce((n, x) => n + x * x, 0) / tampon.length), s = (performance.now() - debut) / 1000;
        niveaux.push(rms); jauge.style.width = Math.min(100, rms * 500) + '%'; temps.textContent = mmss(Math.max(0, prevu - s));
        if (s >= prevu) { annoncer('Temps écoulé.'); arreter?.(); }
      }, 100);
      rec.addEventListener('dataavailable', e => { if (e.data.size) bouts.push(e.data); });
      rec.addEventListener('stop', () => {
        const duree = (performance.now() - debut) / 1000;
        clearInterval(horloge); flux.getTracks().forEach(t => t.stop()); audio.close(); jauge.style.width = '0';
        if (mien !== numero) return;
        url = URL.createObjectURL(new Blob(bouts, {type: rec.mimeType}));
        go.textContent = 'Refaire une prise'; sansMicro.hidden = false;
        apres.replaceChildren(el('p', {}, el('strong', {}, 'Réécoute avant de te noter.')), el('audio', {controls: true, src: url}), el('p', {}, el('a', {href: url, download: 'prise-orale' + (rec.mimeType.includes('mp4') ? '.m4a' : '.webm')}, 'Garder cette prise sur mon appareil')), bilan(duree, niveaux, true));
      });
      arreter = () => { arreter = null; if (rec.state !== 'inactive') rec.stop(); };
      rec.start(); go.textContent = 'J\'ai fini';
    });
    corps.replaceChildren(el('p', {className: 'phrase'}, question[0]), temps, el('div', {className: 'jauge', 'aria-hidden': 'true'}, jauge), el('div', {className: 'boutons'}, go, sansMicro, el('button', {type: 'button', onclick: () => nouvelle()}, 'Autre question')), apres);
  };
  addEventListener('hashchange', () => { if (location.hash !== '#oral' && arreter) nouvelle(true); });
  zone.append(choix, corps, passe); nouvelle(); histoire();
}
