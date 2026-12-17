import { useEffect, useRef, useState } from "react";
import type { Place } from "./services/catalog";
import "leaflet/dist/leaflet.css";
export default function MapView({ places }: { places: Place[] }) {
  const element = useRef<HTMLDivElement>(null);
  const [failed, fail] = useState(false);
  const [active, activate] = useState(false);
  const points = places.filter((p) => p.coords);
  const key = points.map((p) => p.id).join(",");
  const latest = useRef(points);
  useEffect(() => {
    latest.current = points;
  });
  useEffect(() => {
    if (!active || !key) return;
    let disposed = false,
      cleanup = () => {};
    import("leaflet")
      .then((L) => {
        if (disposed || !element.current) return;
        const map = L.map(element.current, { scrollWheelZoom: false });
        cleanup = () => map.remove();
        const tiles = L.tileLayer(
          "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            maxZoom: 19,
            attribution:
              '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          },
        );
        tiles
          .on("tileerror", () => {
            if (!disposed) fail(true);
          })
          .addTo(map);
        const bounds = L.latLngBounds([]);
        for (const p of latest.current) {
          const link = document.createElement("a");
          link.href = "/cidades/" + p.id;
          link.textContent = p.name + " →";
          const marker = L.marker(p.coords!, {
            title: p.name,
            alt: p.name,
            icon: L.divIcon({ className: "pin", iconSize: [24, 24] }),
          });
          marker.addTo(map).bindPopup(link);
          bounds.extend(p.coords!);
        }
        map.fitBounds(bounds, { padding: [28, 28], maxZoom: 15 });
      })
      .catch(() => {
        if (!disposed) fail(true);
      });
    return () => {
      disposed = true;
      cleanup();
    };
  }, [key, active]);
  return (
    <div className="panel">
      {!points.length ? (
        "Nenhum ponto com coordenadas verificadas neste recorte. Use as rotas nas fichas."
      ) : (
        <>
          <p>
            {points.length} de {places.length} locais com coordenadas. Selecione
            um marcador para abrir a ficha. Em praias, o ponto indica um trecho,
            sem garantir acesso.
          </p>
          {active ? (
            <div className="map" ref={element} />
          ) : (
            <button onClick={() => activate(true)}>
              Carregar mapa do OpenStreetMap
            </button>
          )}
          {failed && (
            <p role="status">
              O mapa não carregou por completo. Use a lista e os links de rota.
            </p>
          )}
        </>
      )}
    </div>
  );
}
