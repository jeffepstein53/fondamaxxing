import "server-only";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { rehypeTypoFr } from "./typo";

export interface TocItem { id: string; text: string }
export type Part = { html: string } | { slot: string };

/**
 * Convertit le Markdown d'une fiche en HTML, découpé en morceaux.
 * Conventions d'écriture (pour la personne qui rédige) :
 *  - « -> » devient une flèche de conséquence ;
 *  - « [à vérifier à la source] » (ou « [à vérifier à la source : précision] »)
 *    devient un marqueur visible ;
 *  - une ligne seule « :::prerequis » ou « :::lies » laisse la place à la liste
 *    générée automatiquement depuis l'en-tête de la fiche.
 */
export async function renderMarkdown(md: string) {
  const src = md
    .replace(/^:::(\w+)\s*$/gm, '\n<div data-slot="$1"></div>\n')
    .replace(/(^|\s)->(?=\s)/g, '$1<span class="arrow" aria-hidden="true">→</span>')
    .replace(/\[(à vérifier à la source[^\]\n]*)\]/g, '<span class="verify">$1</span>');
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeTypoFr)
    .use(rehypeStringify)
    .process(src);
  const html = String(file);
  const toc: TocItem[] = [];
  for (const m of html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)) toc.push({ id: m[1], text: m[2].replace(/<[^>]+>/g, "") });
  const parts: Part[] = [];
  let last = 0;
  for (const m of html.matchAll(/<div data-slot="(\w+)"><\/div>/g)) {
    parts.push({ html: html.slice(last, m.index) });
    parts.push({ slot: m[1] });
    last = m.index! + m[0].length;
  }
  parts.push({ html: html.slice(last) });
  return { parts, toc };
}
