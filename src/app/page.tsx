import type { Metadata } from "next";
import { MapLoader } from "@/components/map/MapLoader";
import { famillesLite, getAllConcepts, getFamilles, toLite } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Fondamaxxing · la carte des fondements de l'analyse des marchés" },
  alternates: { canonical: "/" },
};

export default function Home() {
  const concepts = getAllConcepts();
  return (
    <main>
      <h1 className="sr-only">Fondamaxxing : carte interactive des fondements de l'analyse des marchés</h1>
      <MapLoader familles={famillesLite()} concepts={concepts.map(toLite)} />
      {/* Plan textuel de la carte : pour les moteurs de recherche et les lecteurs d'écran */}
      <nav className="map-plan" aria-label="Plan de la carte">
        <ul>
          <li><a href="/domaine">Le domaine</a></li>
          {getFamilles().map((f) => (
            <li key={f.slug}>
              <a href={`/${f.slug}`}>{f.n}. {f.nom}</a>
              <ul>{f.sousBranches.map((s) => <li key={s.slug}><a href={`/${f.slug}/${s.slug}`}>{s.nom}</a></li>)}</ul>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
