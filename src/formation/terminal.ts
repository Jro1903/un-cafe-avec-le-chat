/* Atelier du module 9 : un faux PowerShell avec un petit disque imaginaire. */
import {el} from './dom';
import {console_} from './console';

type Dossier = {[nom: string]: Dossier | string};
export function terminal(z: HTMLElement) {
  const disque: Dossier = {Documents: {'budget.xlsx': '(contenu illisible : ce n\'est pas du texte)', 'brouillon.txt': 'Vieux texte sans importance.'}, Images: {}, 'lisez-moi.txt': 'Bienvenue. Ce disque est imaginaire : essaie tout.'};
  let ici: string[] = []; const vu = new Set<string>();
  const lieu = (c: string[]) => c.reduce<Dossier | string | undefined>((d, n) => typeof d === 'object' ? d[n] : undefined, disque);
  const chemin = () => 'C:\\Users\\Toi' + ici.map(x => '\\' + x).join('');
  const trouve = (d: Dossier, n: string) => Object.keys(d).find(x => x.toLowerCase() === n.toLowerCase());
  const absent = (n: string) => `Impossible de trouver « ${n} » ici.\nTape ls pour voir ce que contient le dossier.`;
  const lancer = (l: string): string => {
    const m = (l.match(/"[^"]*"|\S+/g) || []).map(x => x.replace(/^"|"$/g, '').replace(/^\.[\\/]/, '').replace(/[\\/]$/, '')), c = m[0].toLowerCase(), a = m.slice(1).filter(x => !x.startsWith('-')), d = lieu(ici) as Dossier, n = a[0];
    if (['pwd', 'get-location'].includes(c)) { vu.add('pwd'); return chemin(); }
    if (['ls', 'dir', 'get-childitem'].includes(c)) { vu.add('ls'); const k = Object.keys(d); return k.length ? k.map(x => (typeof d[x] === 'object' ? 'dossier   ' : 'fichier   ') + x).join('\n') : '(dossier vide)'; }
    if (['cd', 'set-location'].includes(c)) {
      if (!n) return chemin();
      const cible = [...ici];
      for (const p of n.split(/[\\/]/)) {
        if (p === '..') { if (!cible.length) return 'Tu es déjà tout en haut de ce disque d\'entraînement.'; cible.pop(); vu.add('haut'); continue; }
        const ou = lieu(cible) as Dossier, v = trouve(ou, p);
        if (!v) return absent(p);
        if (typeof ou[v] === 'string') return `« ${v} » est un fichier. On n'entre que dans un dossier. Pour le lire : cat ${v}`;
        cible.push(v);
      }
      ici = cible; return '';
    }
    if (['mkdir', 'md', 'ni', 'new-item', 'touch'].includes(c)) {
      if (c === 'touch') return 'touch existe sous Mac et Linux. Sous PowerShell, utilise ni.';
      if (!n) return `Il manque le nom. Exemple : ${c} mon-projet`;
      if (/[\\/:*?"<>|]/.test(n)) return 'Ce nom contient un caractère interdit par Windows.';
      if (trouve(d, n)) return `« ${n} » existe déjà.`;
      d[n] = c.startsWith('m') ? {} : ''; return `Créé : ${n}`;
    }
    if (['cat', 'type', 'get-content'].includes(c)) { const v = n && trouve(d, n); if (!v) return n ? absent(n) : 'Quel fichier ? Exemple : cat lisez-moi.txt'; const x = d[v]; return typeof x === 'string' ? x || '(fichier vide)' : `« ${v} » est un dossier. Entre dedans avec cd ${v}`; }
    if (['rm', 'del', 'remove-item'].includes(c)) {
      const v = n && trouve(d, n); if (!v) return n ? absent(n) : 'Que veux-tu supprimer ? Relis avant de lancer.';
      if (typeof d[v] === 'object' && Object.keys(d[v]).length) return 'Ce dossier n\'est pas vide. PowerShell te demanderait de confirmer. Ici, je refuse.';
      delete d[v]; if (v === 'brouillon.txt') vu.add('rm');
      return `Supprimé : ${v}. Pas de corbeille, pas de retour.`;
    }
    if (c === 'code') return 'En vrai, VS Code s\'ouvrirait sur ce dossier.';
    if (['git', 'node', 'winget', 'npm'].includes(c)) return `${c} ne tourne pas dans ce faux terminal. ${c === 'git' ? 'Tu l\'essaies au module 10.' : 'Lance-le dans ton vrai PowerShell.'}`;
    if (['help', 'aide', '?'].includes(c)) return 'pwd   ls   cd   mkdir   ni   cat   rm   clear';
    return `Le terme « ${m[0]} » n'est pas reconnu.\nUne faute de frappe ? Tape help pour la liste.`;
  };
  const existe = (...c: string[]) => lieu(c) !== undefined;
  const k = console_(z, {invite: () => `PS ${chemin()}>`, lancer, fin: 'Toutes les missions sont faites. Recommence dans ton vrai PowerShell : les commandes sont les mêmes.', missions: [
    {t: 'Demande où tu es', aide: 'pwd', ok: () => vu.has('pwd')},
    {t: 'Regarde ce qu\'il y a autour de toi', aide: 'ls', ok: () => vu.has('ls')},
    {t: 'Crée un dossier arvenne-site', aide: 'mkdir arvenne-site', ok: () => existe('arvenne-site')},
    {t: 'Entre dedans', aide: 'cd arvenne-site', ok: () => ici[0] === 'arvenne-site'},
    {t: 'Crée le fichier index.html', aide: 'ni index.html', ok: () => existe('arvenne-site', 'index.html')},
    {t: 'Remonte d\'un niveau', aide: 'cd ..', ok: () => vu.has('haut') && !ici.length},
    {t: 'Va dans Documents, supprime brouillon.txt, et rien d\'autre', aide: 'cd Documents, puis ls, puis rm brouillon.txt', ok: () => vu.has('rm') && existe('Documents', 'budget.xlsx')},
  ]});
  k.ecrire('Terminal d\'entraînement. Tape help pour la liste des commandes.');
  z.append(el('h3', {}, 'Atelier : apprivoise le terminal'), el('p', {}, 'Suis les missions. Flèche du haut : rappeler la commande précédente.'), k.missions, k.console);
}
