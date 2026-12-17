import "server-only";
import { getAllConcepts, subIndex } from "./content";
import { ordonner, type Etape } from "./parcours";

let _gen: Etape[] | null = null;
/** Parcours général (tous les concepts), calculé une seule fois par build. */
export function parcoursGeneral(): Etape[] {
  if (!_gen) _gen = ordonner(getAllConcepts(), subIndex);
  return _gen;
}
