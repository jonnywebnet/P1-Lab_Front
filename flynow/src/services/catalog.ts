import cities from "../data/cities.json";
import labels from "../data/categories.json";
import events from "../data/events.json";
export const categories: Record<string, string> = labels;
export type City = (typeof cities)[number];
export type Place = {
  id: string;
  name: string;
  category: string;
  summary: string;
  area?: string;
  address?: string;
  website?: string;
  phone?: string;
  coords?: [number, number];
  sources: string[];
  verifiedAt: string;
};
const files = import.meta.glob<Place[]>("../data/places/*.json", {
  eager: true,
  import: "default",
});
const places = Object.values(files).flat();
export const listCities = () => cities;
export const getCity = (id: string) => cities.find((c) => c.id === id);
export const cityOf = (p: Place) => getCity(p.id.split("/")[0])!;
export const listPlaces = () => places;
export const getPlace = (id: string) => places.find((p) => p.id === id);
export function normalize(s: string) {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}
export function searchPlaces(q = "", city = "", category = "") {
  const terms = normalize(q).split(/\s+/);
  return places
    .filter((p) => {
      const c = cityOf(p);
      if ((city && city !== c.id) || (category && category !== p.category))
        return false;
      const hay = normalize(
        [
          p.name,
          c.name,
          categories[p.category],
          p.area,
          p.address,
          p.summary,
        ].join(" "),
      );
      return terms.every((t) => hay.includes(t));
    })
    .sort(
      (a, b) =>
        Number(normalize(b.name).includes(normalize(q))) -
        Number(normalize(a.name).includes(normalize(q))),
    );
}
export const today = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(
    new Date(),
  );
export const listEvents = (city = "", date = "") =>
  events
    .filter(
      (e) =>
        (!city || e.city === city) &&
        e.status === "programado" &&
        e.end >= today() &&
        (!date || (date >= today() && date >= e.start && date <= e.end)),
    )
    .sort((a, b) => a.start.localeCompare(b.start));
export function route(c: City, p?: Place) {
  const destination = [p?.name, p?.address, p?.area, c.name, "RJ", "Brasil"]
    .filter(Boolean)
    .join(", ");
  return (
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(destination)
  );
}
