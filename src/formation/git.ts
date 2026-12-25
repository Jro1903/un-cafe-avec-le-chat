/* Atelier du module 10 : un petit Git complet sur un seul fichier (commits, branches, fusion, conflit, revert). */
import {el} from './dom';
import {console_} from './console';

interface Commit { id: string; msg: string; parents: string[]; texte: string; voie: number }
const FICHIER = 'accueil.txt', DEPART = 'Cabinet Arvenne\nHoraires : 9 h à 18 h\nTéléphone : 01 99 00 00 00';
const NS = 'http://www.w3.org/2000/svg';

/* Fusion ligne à ligne. Renvoie le texte, et si un conflit reste à trancher. */
export function fusion3(base: string, nous: string, eux: string, nom: string): {texte: string; conflit: boolean} {
  if (nous === eux || eux === base) return {texte: nous, conflit: false};
  if (nous === base) return {texte: eux, conflit: false};
  const [b, n, e] = [base, nous, eux].map(t => t.split('\n'));
  const marque = (x: string, y: string) => `<<<<<<< HEAD\n${x}\n=======\n${y}\n>>>>>>> ${nom}`;
  if (n.length !== b.length || e.length !== b.length) return {texte: marque(nous, eux), conflit: true};
  let conflit = false;
  const l = b.map((x, i) => { if (n[i] === e[i] || e[i] === x) return n[i]; if (n[i] === x) return e[i]; conflit = true; return marque(n[i], e[i]); });
  return {texte: l.join('\n'), conflit};
}

export function git(z: HTMLElement) {
  const C: Record<string, Commit> = {}, ordre: string[] = [], branches: Record<string, string> = {main: ''}, voies: Record<string, number> = {main: 0};
  let tete = 'main', index = DEPART, enFusion = '', pousse = '', compteur = 0; const vu = new Set<string>();
  const hex = () => ((0x3f2a7c1 + ++compteur * 0x9e3779b1) >>> 0).toString(16).padStart(8, '0').slice(0, 7);
  const actuel = () => C[branches[tete]];
  const creer = (msg: string, texte: string, parents: string[]) => { const id = hex(); C[id] = {id, msg, parents, texte, voie: voies[tete]}; ordre.push(id); branches[tete] = id; index = texte; return id; };
  creer('Première version de la page', DEPART, []);
  const editeur = el('textarea', {id: 'git-editeur', rows: 4, spellcheck: false}); editeur.value = DEPART;
  const ancetres = (id: string): string[] => id ? [id, ...C[id].parents.flatMap(ancetres)] : [];
  const propre = () => editeur.value === actuel().texte && index === actuel().texte;
  const repere = (t: string) => /^(<{7}|={7}|>{7})/m.test(t);
  const chercher = (r: string) => r === 'HEAD' ? actuel().id : r?.length >= 4 ? ordre.find(x => x.startsWith(r)) : undefined;
  const diff = (a: string, b: string) => { const x = a.split('\n'), y = b.split('\n'); return [...x.filter(l => !y.includes(l)).map(l => '- ' + l), ...y.filter(l => !x.includes(l)).map(l => '+ ' + l)].join('\n'); };
  const lancer = (l: string): string => {
    const m = (l.match(/"[^"]*"|\S+/g) || []).map(x => x.replace(/^"|"$/g, '')), [g, c, ...a] = m;
    if (g === 'help') return 'git status   git diff   git add .   git commit -m "message"   git log\ngit switch -c nom   git switch nom   git branch   git merge nom\ngit revert numéro   git restore accueil.txt   git push';
    if (g !== 'git') return 'Ici, chaque commande commence par git. Tape help pour la liste.';
    const t = editeur.value;
    switch (c) {
      case 'status': vu.add('status'); return `Sur la branche ${tete}\n` + (enFusion ? 'Fusion en cours, à terminer par un commit.\n' : '') + (propre() ? 'Rien à enregistrer, tout est propre.' : (index !== actuel().texte ? `Prêt pour le commit : ${FICHIER}\n` : '') + (t !== index ? `Modifié, pas encore ajouté : ${FICHIER}` : ''));
      case 'diff': vu.add('diff'); return t === index ? 'Aucune différence avec ce qui est déjà ajouté.' : diff(index, t);
      case 'add': if (!a[0]) return 'Que veux-tu ajouter ? git add . prend tout.'; if (a[0] !== '.' && a[0] !== FICHIER) return `« ${a[0]} » n'existe pas dans ce dépôt.`; if (repere(t)) return 'Il reste des repères de conflit (<<<<<<<, =======, >>>>>>>).\nLe vrai Git accepterait. Moi, je t\'évite de publier ça : nettoie le fichier.'; index = t; return `${FICHIER} est prêt pour la photo.`;
      case 'commit': {
        const i = a.findIndex(x => /^-a?m$/.test(x)), msg = i >= 0 ? a[i + 1] : '';
        if (!msg) return 'Il manque le message. Exemple : git commit -m "Corrige les horaires"';
        if (a[i] === '-am' && !repere(t)) index = t;
        if (index === actuel().texte && !enFusion) return t !== index ? 'Rien n\'est prêt. Fais d\'abord git add .' : 'Rien n\'a changé depuis la dernière photo.';
        if (enFusion && repere(t)) return 'Règle d\'abord le conflit dans le fichier, puis git add .';
        const p = [actuel().id]; if (enFusion) { p.push(enFusion); vu.add('fusion'); enFusion = ''; }
        const id = creer(msg, index, p); if (tete !== 'main') vu.add('surBranche');
        return `[${tete} ${id}] ${msg}`;
      }
      case 'log': { vu.add('log'); const s = new Set(ancetres(actuel().id)); return [...ordre].reverse().filter(x => s.has(x)).map(x => `${x}  ${C[x].msg}`).join('\n'); }
      case 'branch': if (!a[0]) return Object.keys(branches).map(b => (b === tete ? '* ' : '  ') + b).join('\n'); return `Pour créer et y aller d'un coup : git switch -c ${a[0]}`;
      case 'checkout': case 'switch': {
        const neuf = a[0] === '-c' || a[0] === '-b', b = neuf ? a[1] : a[0];
        if (!b) return 'Il manque le nom de la branche. Exemple : git switch -c horaires';
        if (enFusion) return 'Termine d\'abord la fusion en cours.';
        if (neuf) { if (branches[b]) return `La branche ${b} existe déjà.`; if (!/^[\w./-]+$/.test(b)) return 'Un nom de branche : lettres, chiffres et tirets, sans espace.'; branches[b] = actuel().id; voies[b] = Object.keys(voies).length; tete = b; vu.add('branche'); return `Nouvelle branche ${b}, et tu es dessus.`; }
        if (!branches[b]) return `La branche ${b} n'existe pas. Pour la créer : git switch -c ${b}`;
        if (!propre()) return 'Tes modifications ne sont pas enregistrées. Fais un commit avant de changer de branche.';
        tete = b; index = editeur.value = actuel().texte; return `Tu es sur ${b}. Regarde le fichier : il a changé avec toi.`;
      }
      case 'merge': {
        const b = a[0]; if (!b || !branches[b]) return b ? `La branche ${b} n'existe pas.` : 'Quelle branche ramener ? Exemple : git merge horaires';
        if (enFusion) return 'Une fusion est déjà en cours.'; if (!propre()) return 'Fais d\'abord un commit de tes modifications.';
        const eux = branches[b], A = ancetres(actuel().id); if (A.includes(eux)) return 'Déjà à jour, rien à ramener.';
        const E = ancetres(eux);
        if (E.includes(actuel().id)) { branches[tete] = eux; index = editeur.value = actuel().texte; vu.add('fusion'); return `Fusion directe : ${tete} avance jusqu'au dernier commit de ${b}.`; }
        const base = [...ordre].reverse().find(x => A.includes(x) && E.includes(x))!, r = fusion3(C[base].texte, actuel().texte, C[eux].texte, b);
        if (r.conflit) { enFusion = eux; editeur.value = r.texte; return `CONFLIT dans ${FICHIER}\nLes deux branches ont changé la même chose. Choisis dans le fichier, retire les repères, puis git add . et git commit.`; }
        const p = actuel().id; editeur.value = r.texte; creer(`Fusionne la branche ${b}`, r.texte, [p, eux]); vu.add('fusion'); return `Branche ${b} fusionnée dans ${tete}.`;
      }
      case 'revert': {
        const id = chercher(a.find(x => !x.startsWith('-')) ?? ''); if (!id) return 'Quel commit annuler ? Copie son numéro depuis git log, ou écris HEAD pour le dernier.';
        if (!propre() || enFusion) return 'Fais d\'abord un commit de tes modifications.';
        const v = C[id]; if (!v.parents.length) return 'C\'est le tout premier commit : l\'annuler viderait le dépôt. Refusé ici.';
        if (v.parents.length > 1) return 'Annuler une fusion demande une option de plus. Annule plutôt le commit fautif.';
        if (!ancetres(actuel().id).includes(id)) return 'Ce commit n\'est pas dans l\'histoire de cette branche.';
        const r = fusion3(v.texte, actuel().texte, C[v.parents[0]].texte, 'annulation');
        if (r.conflit) return 'Des commits plus récents ont modifié les mêmes lignes : l\'annulation demande un choix à la main. Annule d\'abord le plus récent.';
        if (r.texte === actuel().texte) return 'Ce commit est déjà annulé, rien à faire.';
        editeur.value = r.texte; const n = creer(`Annule « ${v.msg} »`, r.texte, [actuel().id]); vu.add('revert'); return `[${tete} ${n}] Annule « ${v.msg} »\nLe commit fautif est toujours dans l'histoire, mais il n'a plus d'effet.`;
      }
      case 'restore': if (a[0] !== FICHIER && a[0] !== '.') return `Exemple : git restore ${FICHIER}`; editeur.value = index; return 'Fichier remis comme avant. Tes modifications non enregistrées sont perdues.';
      case 'push': if (a.some(x => /^(-f|--force)/.test(x))) return 'Refusé ici. --force écrase l\'historique en ligne, donc peut-être le travail des autres.'; if (tete !== 'main') return `La branche ${tete} partirait sur GitHub, prête pour une pull request.\nPour cette mission, reviens sur main.`; if (pousse === branches.main) return 'Tout est déjà en ligne.'; pousse = branches.main; vu.add('push'); return 'Envoyé sur GitHub. L\'hébergeur peut reconstruire le site.';
      case 'pull': return 'Personne d\'autre ne travaille ici : déjà à jour.';
      case 'reset': return 'Absent exprès. reset --hard efface du travail sans filet. Avec revert, tu annules sans rien perdre.';
      default: return `Je ne connais pas « git ${c ?? ''} ». Tape help pour la liste.`;
    }
  };
  /* Le graphe : une colonne par commit, une ligne par branche. */
  const zone = el('div', {className: 'graphe', tabIndex: 0, role: 'group', 'aria-label': 'Graphe des commits'});
  const dessiner = () => {
    const X = (id: string) => 34 + ordre.indexOf(id) * 58, Y = (v: number) => 46 + v * 62, W = Math.max(300, X(ordre[ordre.length - 1]) + 190), H = Y(Object.keys(voies).length - 1) + 62;
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('width', String(W)); svg.setAttribute('height', String(H)); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `${ordre.length} commits, branche actuelle ${tete}`);
    const n = (tag: string, a: Record<string, string | number>, t = '') => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, String(v)); e.textContent = t; svg.append(e); };
    for (const id of ordre) for (const p of C[id].parents) n('path', {d: `M${X(p)} ${Y(C[p].voie)}L${X(id)} ${Y(C[id].voie)}`, stroke: '#17150F', 'stroke-width': 4});
    for (const id of ordre) { const ici = id === actuel().id; n('circle', {cx: X(id), cy: Y(C[id].voie), r: 13, fill: ici ? '#DF2E17' : '#FFD426', stroke: '#17150F', 'stroke-width': 3}); n('text', {x: X(id), y: Y(C[id].voie) + 31, 'text-anchor': 'middle', 'font-size': 13}, id.slice(0, 4)); }
    const par: Record<string, string[]> = {}; for (const [b, id] of Object.entries(branches)) (par[id] ??= []).push(b === tete ? `${b} (toi)` : b);
    if (pousse) (par[pousse] ??= []).push('en ligne');
    for (const [id, b] of Object.entries(par)) n('text', {x: X(id) - 12, y: Y(C[id].voie) + (C[id].voie ? 48 : -21), 'font-size': 14, 'font-weight': 700}, b.join(', '));
    zone.replaceChildren(svg); zone.scrollLeft = W;
  };
  const casse = () => { const t = actuel().texte; return tete === 'main' && !t.includes('Arvenne') && vu.has('fusion'); };
  let aCasse = false;
  const k = console_(z, {invite: () => `(${tete}) >`, lancer, apres: dessiner, fin: 'Dépôt réparé et envoyé. Tu viens de faire ce que beaucoup d\'utilisateurs d\'IA ne savent pas faire. Refais-le avec un vrai dépôt.', missions: [
    {t: 'Demande à Git où tu en es', aide: 'git status', ok: () => vu.has('status')},
    {t: 'Change le téléphone dans le fichier, puis fais un commit', aide: 'git add .   puis   git commit -m "Corrige le téléphone"', ok: () => ordre.length > 1},
    {t: 'Crée une branche horaires', aide: 'git switch -c horaires', ok: () => vu.has('branche')},
    {t: 'Change les horaires, puis fais un commit sur cette branche', aide: 'modifie la ligne, git add ., git commit -m "Change les horaires"', ok: () => vu.has('surBranche')},
    {t: 'Reviens sur main et ramène ton travail', aide: 'git switch main   puis   git merge horaires', ok: () => vu.has('fusion') && tete === 'main'},
    {t: 'Casse tout : efface le nom du cabinet et fais un commit', aide: 'efface la ligne « Cabinet Arvenne », git add ., git commit -m "Allège la page"', ok: () => (aCasse ||= casse())},
    {t: 'Répare sans retaper le texte', aide: 'git log pour trouver le numéro, puis git revert HEAD', ok: () => aCasse && vu.has('revert') && actuel().texte.includes('Arvenne')},
    {t: 'Envoie le résultat sur GitHub', aide: 'git push', ok: () => vu.has('push') && pousse === branches.main && actuel().texte.includes('Arvenne')},
  ]});
  k.ecrire('Dépôt d\'entraînement, un fichier, un commit. Tape help pour la liste.');
  z.append(el('h3', {}, 'Atelier : casse, puis répare'), k.missions, zone, el('label', {htmlFor: editeur.id}, `Le fichier ${FICHIER}, modifiable`, editeur), k.console);
}
