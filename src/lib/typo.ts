/**
 * Typographie française : remplace certaines espaces ordinaires par des espaces
 * insécables, pour qu'un retour à la ligne ne sépare jamais « 10 » de « % »,
 * un mot de son « ? » ou les guillemets de leur contenu.
 * Ne modifie que des espaces : les slugs, les URL et le reste du texte sont intacts.
 */
const NBSP = "\u00A0"; // espace insécable
const NNBSP = "\u202F"; // espace fine insécable

export function typoFr(text: string): string {
  if (!text) return text;
  return text
    .replace(/[ \u00A0\u202F]+([;!?])/g, `${NNBSP}$1`)
    .replace(/[ \u00A0]+([:%»])/g, `${NBSP}$1`)
    .replace(/«[ \u00A0]+/g, `«${NBSP}`)
    .replace(/(\d)[ \u00A0]+([€$])/g, `$1${NBSP}$2`)
    .replace(/(\d)[ \u00A0](\d{3})(?!\d)/g, `$1${NBSP}$2`)
    .replace(/(\d)[ \u00A0](\d{3})(?!\d)/g, `$1${NBSP}$2`);
}

/** Applique typoFr à toutes les chaînes d'une structure (objets, tableaux). */
export function typoDeep<T>(value: T): T {
  if (typeof value === "string") return typoFr(value) as T;
  if (Array.isArray(value)) return value.map(typoDeep) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = typoDeep(v);
    return out as T;
  }
  return value;
}

type HastNode = { type: string; tagName?: string; value?: string; children?: HastNode[] };

/** Plugin rehype : applique typoFr aux textes du HTML, sauf dans le code. */
export function rehypeTypoFr() {
  return (tree: HastNode) => {
    const walk = (node: HastNode, skip: boolean) => {
      if (node.type === "text" && !skip && node.value) node.value = typoFr(node.value);
      const inCode = skip || (node.type === "element" && (node.tagName === "code" || node.tagName === "pre"));
      node.children?.forEach((c) => walk(c, inCode));
    };
    walk(tree, false);
  };
}
