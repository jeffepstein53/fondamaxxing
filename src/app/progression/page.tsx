import type { Metadata } from "next";
import { Crumbs } from "@/components/Chrome";
import { ProgressionView } from "@/components/ProgressionView";
import { famillesLite, getAllConcepts, toLite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ma progression",
  description: "Suis ta progression : concepts appris, essentiels maîtrisés, avancement par famille et par niveau.",
  alternates: { canonical: "/progression" },
  robots: { index: false },
};

export default function ProgressionPage() {
  return (
    <main className="page">
      <Crumbs items={[{ label: "Ma progression" }]} />
      <h1 className="page-title">Ma progression</h1>
      <p className="lead">Chaque fois que tu marques une notion « appris », sur la carte ou dans une fiche, elle compte ici.</p>
      <ProgressionView concepts={getAllConcepts().map(toLite)} familles={famillesLite()} />
    </main>
  );
}
