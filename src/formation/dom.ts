/* Petites aides partagées par les scripts de la formation. */
export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
/* Typographie française : jamais de « ? » ou de « : » seul en début de ligne. */
export const insec = (t: string) => t.replace(/ ([?!:;»%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
export type Enfant = Node | string | null | false;
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, any> = {}, ...enfants: Enfant[]): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k in n && k !== 'list') (n as any)[k] = v;
    else n.setAttribute(k, v);
  }
  n.append(...(enfants.filter(Boolean) as (Node | string)[]).map(x => typeof x === 'string' && tag !== 'pre' ? insec(x) : x));
  return n;
}
export const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const nombre = (x: number, d = 0) => x.toLocaleString('fr-FR', {maximumFractionDigits: d, minimumFractionDigits: d});
export const melange = <T,>(t: T[]) => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

