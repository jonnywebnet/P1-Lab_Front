import { Origin, type OriginProps } from "./Origin";
import { Offers } from "./Offers";
import { offers } from "./catalog";
import { useState } from "react";
import { ArrowLeft, Check, Plus, MapPin, Heart } from "lucide-react";
import { content, photos } from "./guide";
import { places } from "./places";
import "./city.css";

type Props = OriginProps & {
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
export default function CityPage({
  origin,
  setOrigin,
  city,
  cover,
  liked,
  toggle,
  plan,
}: Props) {
  const [selected, set] = useState(city.stops);
  const local = places.find((p) => p.id === city.id);
  const [chosen, change] = useState<string[]>([]);
  const included = offers(city.id).filter((item) => chosen.includes(item.name));
  const total = included.reduce((sum, item) => sum + item.price, 0);
  function directions(stops: string[]) {
    const names = stops.map((name) =>
      [name, city.name, city.country].join(", "),
    );
    const params = new URLSearchParams({ api: "1", destination: names.pop()! });
    if (origin) params.set("origin", origin);
    if (names.length) params.set("waypoints", names.join("|"));
    return "https://www.google.com/maps/dir/?" + params;
  }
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
            Escolha suas paradas. Consulte o tempo de trajeto no Google Maps.
          </p>
          {city.stops.map((name, i) => {
            const [kind, description] = content[city.id][i];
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
                      href={directions([name])}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MapPin />
                      Como chegar
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
          {local && <Offers id={city.id} chosen={chosen} change={change} />}
        </div>
        <aside>
          <h3>Seu roteiro</h3>
          <p>{city.tip}</p>
          <Origin origin={origin} setOrigin={setOrigin} />
          {selected.length ? (
            <ol>
              {selected.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          ) : (
            <p>Adicione uma parada para começar.</p>
          )}
          {selected.length > 0 && (
            <a
              className="route"
              href={directions(selected)}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin />
              Abrir roteiro no Maps ↗
            </a>
          )}
          {chosen.length > 0 && (
            <section className="subtotal">
              <b>Orçamento simulado</b>
              {included.map((item) => (
                <p key={item.name}>
                  {item.name} · R$ {item.price}
                </p>
              ))}
              <strong>Subtotal · R$ {total}</strong>
              <p>Uma unidade de cada item. Transporte à parte.</p>
            </section>
          )}
          <button
            className="blue"
            disabled={!selected.length}
            onClick={() =>
              plan(
                total
                  ? [
                      ...selected,
                      "",
                      "Orçamento simulado",
                      ...included.map(
                        (item) => item.name + " · R$ " + item.price,
                      ),
                      "Subtotal · R$ " + total,
                    ]
                  : selected,
              )
            }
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
