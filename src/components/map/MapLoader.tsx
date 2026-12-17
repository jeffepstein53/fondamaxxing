"use client";
import dynamic from "next/dynamic";
import type { ConceptLite, FamilleLite } from "@/lib/types";

const MindMap = dynamic(() => import("./MindMap"), {
  ssr: false,
  loading: () => <div className="map-page" aria-busy="true"><p className="map-tip">Chargement de la carte…</p></div>,
});

export function MapLoader(props: { familles: FamilleLite[]; concepts: ConceptLite[] }) {
  return <MindMap {...props} />;
}
