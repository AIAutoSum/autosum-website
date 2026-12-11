import type { ChildProfile, BehavioralObservation } from "./types";

const CHILDREN_KEY = "autosum_children";
const OBSERVATIONS_KEY = "autosum_observations";

// Retrieve all saved child profiles
export function getChildren(): ChildProfile[] {
  if (typeof window === "undefined") return [];

  try {
    const data = localStorage.getItem(CHILDREN_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

// Save child profiles
export function saveChildren(children: ChildProfile[]): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(CHILDREN_KEY, JSON.stringify(children));
}

// Retrieve all saved observations
export function getObservations(): BehavioralObservation[] {
  if (typeof window === "undefined") return [];

  try {
    const data = localStorage.getItem(OBSERVATIONS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

// Save observations
export function saveObservations(observations: BehavioralObservation[]): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(OBSERVATIONS_KEY, JSON.stringify(observations));
}
