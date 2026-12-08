/* L'image de partage de chaque article (1200 × 630 : ce que montrent WhatsApp, LinkedIn, Facebook, X… et les IA quand on
   colle le lien). Même univers que la vidéo : le décor de terrasse de l'article, le chat expert IA en sweat cC, le titre en
   Lilita One et le niveau en tasses. Fabriquée seule à chaque mise en ligne (Jairo, 08/12/2026 : « des templates pour les
   tasses qui varient avec le titre des articles »). */
import type {APIRoute, GetStaticPaths} from 'astro';
import {getCollection} from 'astro:content';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import {Resvg} from '@resvg/resvg-js';
import sharp from 'sharp';
import {fr} from '../../lib/texte';

const W = 1200, H = 630;
const PUB = path.join(process.cwd(), 'public');
const NIVEAU = ['News IA', 'Débutant', 'Avancé', 'Expert'];
const TASSE = 'M3 8h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V8Zm14 1h1.5a3 3 0 0 1 0 6H17v-2h1.5a1 1 0 0 0 0-2H17V9Z';

export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection('articles')).map(a => ({params: {slug: a.data.slug}, props: {A: a.data}}));

/* satori lit le PNG ou le JPEG, pas le WebP : on convertit au passage */
const image = async (fichier: string, largeur: number, hauteur: number, cadre: 'cover' | 'inside') =>
  'data:image/png;base64,' + (await sharp(path.join(PUB, fichier)).resize(largeur, hauteur, {fit: cadre}).png().toBuffer()).toString('base64');

type Noeud = {type: string; props: Record<string, unknown>};
const h = (type: string, style: Record<string, unknown>, ...children: (Noeud | string)[]): Noeud =>
  ({type, props: {style, children: children.length === 1 ? children[0] : children}});

let police: Buffer | undefined;

/* Les mots du titre à mettre en couleur : mots_couleur de l'article (1 ou 2 mots-clés), sinon les mots forts de seo.mot_cle.
   Le titre est découpé en mots pour que chacun puisse avoir sa couleur. */
const VIDES = new Set(['un', 'une', 'des', 'le', 'la', 'les', 'de', 'du', 'à', 'au', 'aux', 'et', 'ou', 'en', 'avec', 'sans', 'pour', 'sur', 'ton', 'ta', 'tes']);
const net = (m: string) => m.toLowerCase().replace(/[’']/g, "'").replace(/[\s :;,.!?«»]+$/g, '').replace(/^[«\s]+/, '');
const motsEnCouleur = (mots: string[], A: {mots_couleur?: string[]; seo?: {mot_cle: string}}) => {
  const couleur = new Array(mots.length).fill(false);
  const cles = A.mots_couleur?.length ? A.mots_couleur : (A.seo?.mot_cle || '').split(/\s+/).filter(m => m.length > 2 && !VIDES.has(net(m))).slice(0, 2);
  for (const cle of cles) {
    const c = cle.split(/\s+/).map(net);
    for (let i = 0; i + c.length <= mots.length; i++)
      if (c.every((m, j) => net(mots[i + j]).endsWith(m) && (net(mots[i + j]) === m || net(mots[i + j]).endsWith("'" + m)))) c.forEach((_, j) => (couleur[i + j] = true));
  }
  return couleur;
};

export const GET: APIRoute = async ({props}) => {
  const A = props.A;
  police ??= await readFile(path.join(PUB, 'fonts/LilitaOne-Regular.ttf'));
  const titre = fr(A.titre).replace(/'/g, '’');
  const taille = titre.length > 70 ? 58 : titre.length > 52 ? 64 : 72;
  const mots = titre.split(' '), couleur = motsEnCouleur(mots, A);
  const [fond, chat] = await Promise.all([
    image(`images/decor/terrasse_${A.video?.decor || 'jour'}_paysage.webp`, W, H, 'cover'),
    image('images/chat_ia/montre.webp', 520, 600, 'inside'),
  ]);
  const tasse = (pleine: boolean) => ({type: 'svg', props: {width: 46, height: 46, viewBox: '0 0 24 24', style: {opacity: pleine ? 1 : 0.3},
    children: {type: 'path', props: {d: TASSE, fill: '#F28C28'}}}});

  const arbre = h('div', {display: 'flex', width: W, height: H, position: 'relative', fontFamily: 'Lilita One'},
    {type: 'img', props: {src: fond, width: W, height: H, style: {position: 'absolute', left: 0, top: 0}}},
    h('div', {position: 'absolute', left: 0, top: 0, width: W, height: H, display: 'flex',
      backgroundImage: 'linear-gradient(90deg, rgba(35,41,43,.94) 0%, rgba(35,41,43,.86) 48%, rgba(35,41,43,.15) 75%, rgba(35,41,43,0) 100%)'}),
    {type: 'img', props: {src: chat, style: {position: 'absolute', right: 10, bottom: 0, height: 600}}},
    h('div', {position: 'absolute', left: 64, top: 56, bottom: 56, width: 680, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'},
      h('div', {display: 'flex', fontSize: 28, color: '#F28C28', letterSpacing: 2}, 'UN CAFÉ AVEC LE CHAT'),
      h('div', {display: 'flex', flexWrap: 'wrap', columnGap: Math.round(taille * 0.24), fontSize: taille, lineHeight: 1.08, color: '#FFF8EC'},
        ...mots.map((m, i) => {
          if (!couleur[i]) return h('span', {}, m);
          const [, mot, ponct] = m.match(/^(.*?)([\s :;,.!?»]*)$/)!; // la ponctuation reste blanche
          return ponct ? h('span', {display: 'flex'}, h('span', {color: '#F28C28'}, mot), h('span', {}, ponct)) : h('span', {color: '#F28C28'}, mot);
        })),
      h('div', {display: 'flex', alignItems: 'center', gap: 14},
        ...(A.niveau ? [1, 2, 3].map(i => tasse(i <= A.niveau)) : []) as Noeud[],
        h('div', {display: 'flex', fontSize: 34, color: '#FBE8C8', marginLeft: A.niveau ? 8 : 0}, NIVEAU[A.niveau ?? 0]))));

  const svg = await satori(arbre as never, {width: W, height: H, fonts: [{name: 'Lilita One', data: police, weight: 400, style: 'normal'}]});
  const png = new Resvg(svg, {fitTo: {mode: 'width', value: W}}).render().asPng();
  const jpg = await sharp(png).jpeg({quality: 84, mozjpeg: true}).toBuffer();
  return new Response(new Uint8Array(jpg), {headers: {'Content-Type': 'image/jpeg'}});
};
