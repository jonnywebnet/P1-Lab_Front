import { useState } from "react";
import { LocateFixed } from "lucide-react";

export type OriginProps = {
  origin: string;
  setOrigin: (value: string) => void;
};
export function Origin({ origin, setOrigin }: OriginProps) {
  const [state, change] = useState("");
  function locate() {
    const fail = () =>
      change("Localização indisponível. Escolha a origem no Google Maps.");
    if (!navigator.geolocation) return fail();
    change("Localizando…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setOrigin(
          coords.latitude.toFixed(5) + "," + coords.longitude.toFixed(5),
        );
        change("");
      },
      fail,
      { timeout: 9000, maximumAge: 60000 },
    );
  }
  return (
    <div className="origin">
      {origin ? (
        <button
          onClick={() => {
            setOrigin("");
            change("");
          }}
        >
          <LocateFixed />
          Localização ativa · Remover
        </button>
      ) : (
        <button disabled={state === "Localizando…"} onClick={locate}>
          <LocateFixed />
          Usar minha localização nas rotas
        </button>
      )}
      <span role="status">
        {state ||
          "Opcional. A origem só é enviada ao Google ao abrir uma rota."}
      </span>
    </div>
  );
}
