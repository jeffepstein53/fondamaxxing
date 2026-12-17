"use client";
import { useSyncExternalStore } from "react";

/**
 * État personnel sauvegardé dans le navigateur (aucun compte, aucun serveur) :
 * concepts appris, branches masquées, réglages de la carte.
 */
export interface UserState {
  learned: string[];
  hidden: number[]; // familles masquées
  openFam: number[]; // familles dépliées sur la carte
  openSub: string[]; // sous-branches dépliées (clé "n:slug")
  level: "all" | "debutant" | "intermediaire" | "expert";
  essOnly: boolean;
  legendOpen: boolean | null;
}

const KEY = "fondamaxxing:v1";
const DEFAULT: UserState = { learned: [], hidden: [], openFam: [], openSub: [], level: "all", essOnly: false, legendOpen: null };

let state: UserState = DEFAULT;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try { state = { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { state = DEFAULT; }
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) { try { state = { ...DEFAULT, ...JSON.parse(e.newValue || "{}") }; } catch {} listeners.forEach((l) => l()); }
  });
}

export function getState(): UserState { load(); return state; }

export function setState(patch: Partial<UserState> | ((s: UserState) => Partial<UserState>)) {
  load();
  const p = typeof patch === "function" ? patch(state) : patch;
  state = { ...state, ...p };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) { load(); listeners.add(l); return () => listeners.delete(l); }

export function useUserState(): UserState {
  return useSyncExternalStore(subscribe, getState, () => DEFAULT);
}

export function toggleLearned(slug: string) {
  setState((s) => ({ learned: s.learned.includes(slug) ? s.learned.filter((x) => x !== slug) : [...s.learned, slug] }));
}

export function exportState() { return JSON.stringify(getState(), null, 2); }
export function importState(json: string) {
  const data = JSON.parse(json);
  if (!Array.isArray(data.learned)) throw new Error("Fichier invalide");
  setState({ ...DEFAULT, ...data });
}
export function resetProgress() { setState({ learned: [] }); }
