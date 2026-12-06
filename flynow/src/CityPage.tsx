import { useState } from "react";
import { ArrowLeft, Clock, Check, Plus, MapPin, Heart } from "lucide-react";
import { content, photos } from "./guide";
import { places } from "./places";
import "./city.css";

type Props = {
  city: {
    id: string;
    name: string;
    country: string;
    tip: string;
    stops: string[];
  };
  cover: string;
  liked: boolean;
  toggle: () => void;
  plan: (stops: string[]) => void;
};
export default function CityPage({ city, cover, liked, toggle, plan }: Props) {
  const [selected, set] = useState(city.stops);
  const local = places.find((p) => p.id === city.id);
  const offset = Number(city.id) * 3;
  const credits = photos.slice(offset, offset + 3);
  return (
    <main className="wrap guide">
      <a href="#destinos" className="back">
        <ArrowLeft />
        Voltar aos destinos
      </a>
      <div className="cover">
        <img src={cover} alt="" />
        <div>
          <span>{local ? "Região dos Lagos · RJ" : city.country}</span>
          <h1>{city.name}</h1>
        </div>
        <button
          className="heart"
          aria-label="Favoritar cidade"
          aria-pressed={liked}
          onClick={toggle}
        >
          <Heart fill={liked ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="layout">
        <div>
          <h2>O que conhecer</h2>
          <p>
            Escolha as paradas do seu roteiro. Os tempos de visita são
            estimativas.
          </p>
          {city.stops.map((name, i) => {
            const [kind, time, description] = content[city.id][i];
            const checked = selected.includes(name);
            return (
              <article key={name} className="point">
                {photos[offset + i] && (
                  <img
                    loading="lazy"
                    src={"/pontos/" + (offset + i) + ".webp"}
                    alt={name}
                  />
                )}
                <div>
                  <div className="meta">
                    0{i + 1} · {kind}
                    <Clock />
                    {time}
                  </div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className="actions">
                    <button
                      aria-pressed={checked}
                      onClick={() =>
                        set(
                          checked
                            ? selected.filter((n) => n !== name)
                            : [...selected, name],
                        )
                      }
                    >
                      {checked ? <Check /> : <Plus />}
                      {checked ? "No roteiro" : "Adicionar"}
                    </button>
                    <a
                      href={
                        "https://www.google.com/maps/search/?api=1&query=" +
                        encodeURIComponent(
                          [name, city.name, city.country].join(", "),
                        )
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MapPin />
                      Ver no mapa
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <aside>
          <h3>Seu roteiro</h3>
          <p>{city.tip}</p>
          {selected.length ? (
            <ol>
              {selected.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          ) : (
            <p>Adicione uma parada para começar.</p>
          )}
          <button
            className="blue"
            disabled={!selected.length}
            onClick={() => plan(selected)}
          >
            Planejar viagem
          </button>
        </aside>
      </div>
      {local && (
        <details>
          <summary>Créditos das fotos</summary>
          {[[local.author, local.license, local.source], ...credits].map(
            ([author, lic, file], i) => (
              <p key={file}>
                {i ? city.stops[i - 1] : "Capa"} ·{" "}
                <a
                  href={
                    i ? "https://commons.wikimedia.org/wiki/File:" + file : file
                  }
                >
                  {author}
                </a>{" "}
                ·{" "}
                <a href={"https://creativecommons.org/licenses/" + lic + "/"}>
                  CC {lic.toUpperCase().replace("/", " ")}
                </a>{" "}
                · recorte e conversão para WebP
              </p>
            ),
          )}
        </details>
      )}
    </main>
  );
}
