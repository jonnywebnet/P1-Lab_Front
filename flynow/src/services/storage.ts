import { useState } from "react";
import { listCities, getCity, getPlace } from "./catalog";
export type Stop = { id?: string; name: string; date: string; note: string };
type Plan = {
  favorites: string[];
  trips: Stop[];
  drafts: Record<string, Record<string, string>>;
};
const key = "flynow-v2";
const blank: Plan = { favorites: [], trips: [], drafts: {} };
function read() {
  try {
    const raw = localStorage.getItem(key);
    const data = JSON.parse(raw ?? localStorage.getItem("flynow-v1") ?? "null");
    if (data === null) return { plan: blank, warning: false };
    const favorites: string[] = data.favorites
      .map((id: unknown) =>
        typeof id === "string"
          ? (listCities().find((c) => c.legacy === id)?.id ?? id)
          : "",
      )
      .filter((id: string) => getCity(id) || getPlace(id));
    const trips: Stop[] = data.trips.filter(
      (p: Stop) =>
        p &&
        typeof p.name === "string" &&
        typeof p.date === "string" &&
        typeof p.note === "string" &&
        (!p.id || typeof p.id === "string"),
    );
    const drafts: Plan["drafts"] = {};
    for (const [id, d] of Object.entries(data.drafts ?? {})) {
      if (
        d &&
        typeof d === "object" &&
        Object.values(d).every((x) => typeof x === "string")
      )
        drafts[id] = d as Record<string, string>;
    }
    return { plan: { favorites, trips, drafts }, warning: false };
  } catch {
    return { plan: blank, warning: true };
  }
}
export function usePlan() {
  const [state, set] = useState(read);
  function save(changes: Partial<Plan>) {
    const plan = { ...state.plan, ...changes };
    try {
      localStorage.setItem(key, JSON.stringify(plan));
      set({ plan, warning: false });
    } catch {
      set({ plan, warning: true });
    }
  }
  return { ...state, ...state.plan, save };
}
export type Store = ReturnType<typeof usePlan>;
export function download(name: string, value: unknown) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
  );
  link.download = name + ".json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
