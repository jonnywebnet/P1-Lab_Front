import { useEffect, useRef, useState } from "react";
import {
  Search,
  Heart,
  MapPin,
  Compass,
  CalendarDays,
  ArrowUpRight,
  X,
  Send,
  Trash2,
  Plus,
} from "lucide-react";
import { buscarResumoWikipedia } from "./services/api";
import "@fontsource-variable/plus-jakarta-sans";

import Regional, { Stops } from "./Regional";
import { places } from "./places";
const other = [
  [
    "rio",
    "Rio de Janeiro",
    "Brasil",
    "Cristo Redentor",
    "Suba o Corcovado pela manhã e termine o dia no Arpoador.",
  ],
  [
    "paris",
    "Paris",
    "França",
    "Torre Eiffel",
    "Caminhe pelas margens do Sena até os jardins do Trocadéro.",
  ],
  [
    "toquio",
    "Tóquio",
    "Japão",
    "Shibuya",
    "Explore as ruas de Shibuya e visite o santuário Meiji.",
  ],
  [
    "roma",
    "Roma",
    "Itália",
    "Coliseu",
    "Reserve uma manhã para o Coliseu e o Fórum Romano.",
  ],
  [
    "salvador",
    "Salvador",
    "Brasil",
    "Pelourinho (Salvador)",
    "Comece no Largo do Pelourinho e siga até o Elevador Lacerda.",
  ],
  [
    "porto",
    "Porto",
    "Portugal",
    "Ponte Luís I",
    "Desça até a Ribeira e atravesse o Douro pela Ponte Luís I.",
  ],
].map(([id, name, country, spot, tip]) => ({ id, name, country, spot, tip }));
const cities = [...places, ...other.map((c) => ({ ...c, stops: undefined }))];
function photo(id: string) {
  return "/" + id + (/^\d+$/.test(id) ? ".webp" : ".jpg");
}
type City = (typeof cities)[number];
type Trip = { name: string; date: string; note: string };
type Data = { favorites: string[]; trips: Trip[] };
const key = "flynow-v1";
function read(): Data {
  try {
    const d = JSON.parse(localStorage.getItem(key) || "null");
    if (Array.isArray(d?.favorites) && Array.isArray(d.trips)) return d;
  } catch {
    /* Storage may be disabled */
  }
  return { favorites: [], trips: [] };
}
const clean = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
function Info({ title }: { title: string }) {
  const [summary, set] = useState("Carregando…");
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const c = new AbortController();
    const timeout = setTimeout(() => c.abort(), 7000);
    let active = true;
    buscarResumoWikipedia(title, c.signal)
      .then((r) => {
        if (active)
          set(
            r.extract
              ?.split(/(?<=\.) /)
              .slice(0, 2)
              .join(" ") || "",
          );
      })
      .catch(() => {
        if (active) set("");
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      active = false;
      clearTimeout(timeout);
      c.abort();
    };
  }, [title, attempt]);
  return (
    <section>
      <h3>{title}</h3>
      <p>{summary || "Resumo indisponível."}</p>
      {!summary && (
        <button
          onClick={() => {
            set("Carregando…");
            retry(attempt + 1);
          }}
        >
          Tentar novamente
        </button>
      )}{" "}
      <a
        href={"https://pt.wikipedia.org/wiki/" + encodeURIComponent(title)}
        target="_blank"
        rel="noreferrer"
      >
        Wikipédia ↗
      </a>
    </section>
  );
}
function App() {
  const [local, region] = useState(true);
  const [data, set] = useState(read);
  const [warning, warn] = useState(false);
  const [query, search] = useState("");
  const [only, favorites] = useState(false);
  const [city, select] = useState<City>();
  const [trip, edit] = useState<Trip>();
  const original = useRef<Trip | undefined>(undefined);
  const modal = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLElement>(null);
  function save(next: Data) {
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      warn(false);
    } catch {
      warn(true);
    }
  }
  function show(c?: City, t?: Trip) {
    original.current = t;
    select(c);
    edit(t);
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  }
  function filter(value: boolean) {
    favorites(value);
    region(true);
    search("");
    list.current?.scrollIntoView({ behavior: "smooth" });
  }
  const visible = cities.filter(
    (c) =>
      (only
        ? data.favorites.includes(c.id)
        : query.trim() || local === !!c.stops) &&
      clean(
        [c.name, c.country, c.spot, ...(c.stops ? c.stops : [])].join(" "),
      ).includes(clean(query)),
  );
  return (
    <>
      <header>
        <nav>
          <a
            className="logo"
            href="#inicio"
            onClick={() => {
              favorites(false);
              region(true);
              search("");
            }}
          >
            <Send fill="currentColor" />
            Flynow
          </a>
          <button
            className={!only ? "active" : ""}
            onClick={() => filter(false)}
          >
            <Compass />
            Explorar
          </button>
          <button className={only ? "active" : ""} onClick={() => filter(true)}>
            <Heart />
            Favoritos
            {data.favorites.length > 0 ? " · " + data.favorites.length : ""}
          </button>
          <button className="blue" onClick={() => show()}>
            <CalendarDays />
            Minhas viagens
          </button>
        </nav>
      </header>
      <main id="inicio">
        <div className="hero">
          <div className="wrap">
            <h1>
              Explore a
              <br />
              <em>Região dos Lagos.</em>
            </h1>
            <p>Seis cidades, dezoito paradas e um roteiro do seu jeito.</p>
            <form
              className="search"
              onSubmit={(e) => {
                e.preventDefault();
                list.current?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <MapPin />
              <input
                type="search"
                aria-label="Buscar destinos"
                placeholder="Busque cidade ou atração"
                value={query}
                onChange={(e) => {
                  search(e.target.value);
                  favorites(false);
                  region(true);
                }}
              />
              <button aria-label="Buscar" className="blue">
                <Search />
                <span>Buscar</span>
              </button>
            </form>
          </div>
        </div>
        <section className="wrap catalog" ref={list} id="destinos">
          <h2>
            {only
              ? "Meus favoritos"
              : query
                ? "Resultados da busca"
                : local
                  ? "Escolha sua cidade"
                  : "Outros destinos"}
          </h2>
          {warning && (
            <p role="alert">
              Armazenamento indisponível. As alterações valem só nesta sessão.
            </p>
          )}
          {!only && !query && (
            <div className="tabs">
              <button
                className={local ? "blue" : ""}
                onClick={() => region(true)}
              >
                Região dos Lagos
              </button>
              <button
                className={!local ? "blue" : ""}
                onClick={() => region(false)}
              >
                Outros destinos
              </button>
              <a href="#parceiros">Anunciar ↗</a>
            </div>
          )}
          <div className="grid">
            {visible.map((c) => {
              const liked = data.favorites.includes(c.id);
              return (
                <article key={c.id}>
                  <button className="card" onClick={() => show(c)}>
                    <img src={photo(c.id)} alt="" />
                    <strong>
                      {c.name}
                      <ArrowUpRight />
                    </strong>
                    <small>
                      <MapPin />
                      {c.stops ? c.spot : c.country}
                    </small>
                  </button>
                  <button
                    className="heart"
                    aria-label={"Favoritar " + c.name}
                    aria-pressed={liked}
                    onClick={() =>
                      save({
                        ...data,
                        favorites: liked
                          ? data.favorites.filter((id) => id !== c.id)
                          : [...data.favorites, c.id],
                      })
                    }
                  >
                    <Heart fill={liked ? "currentColor" : "none"} />
                  </button>
                </article>
              );
            })}
          </div>
          {!visible.length && (
            <>
              <p>
                {only
                  ? "Toque no coração de um destino para guardar aqui."
                  : "Nenhum destino encontrado. Você pode criar uma viagem para qualquer cidade."}
              </p>
              <button onClick={() => filter(false)}>
                Ver todos os destinos
              </button>{" "}
              <button
                className="blue"
                onClick={() =>
                  show(undefined, { name: query, date: "", note: "" })
                }
              >
                Criar viagem
              </button>
            </>
          )}
        </section>
        <Regional />
      </main>
      <footer className="wrap">
        Flynow · Planos salvos neste navegador{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Salvadorpelourinho.jpg">
          Salvador · Andrevruas (redimensionada, CC BY-SA 3.0)
        </a>
      </footer>
      <dialog
        ref={modal}
        aria-label="Detalhes e planejamento"
        onClose={() => {
          select(undefined);
          edit(undefined);
        }}
      >
        <button
          className="close"
          aria-label="Fechar"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        {warning && <p role="alert">Alterações disponíveis só nesta sessão.</p>}
        {city ? (
          <>
            <img src={photo(city.id)} alt="" />
            <h2>{city.name}</h2>
            <p>{city.tip}</p>
            <button
              className="blue"
              onClick={() =>
                show(undefined, {
                  name: city.name,
                  date: "",
                  note: city.stops ? city.stops.join("\n") : "",
                })
              }
            >
              <Plus />
              Planejar viagem
            </button>
            <Stops id={city.id} />
            <Info key={city.id} title={city.name} />
            {!city.stops && <Info key={city.spot} title={city.spot} />}
          </>
        ) : trip ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!trip.name.trim()) return;
              save({
                ...data,
                trips: [
                  ...data.trips.filter((t) => t !== original.current),
                  { ...trip, name: trip.name.trim() },
                ].sort((a, b) => (a.date || "z").localeCompare(b.date || "z")),
              });
              show();
            }}
          >
            <h2>Planejar viagem</h2>
            <label>
              Destino
              <input
                required
                maxLength={90}
                value={trip.name}
                onChange={(e) => edit({ ...trip, name: e.target.value })}
              />
            </label>
            <label>
              Data de partida
              <input
                type="date"
                value={trip.date}
                onChange={(e) => edit({ ...trip, date: e.target.value })}
              />
            </label>
            <label>
              Anotações
              <textarea
                rows={4}
                value={trip.note}
                onChange={(e) => edit({ ...trip, note: e.target.value })}
              />
            </label>
            <button className="blue" disabled={!trip.name.trim()}>
              Salvar viagem
            </button>{" "}
            <button type="button" onClick={() => show()}>
              Cancelar
            </button>
          </form>
        ) : (
          <>
            <h2>Minhas viagens</h2>
            <p>
              {data.trips.length
                ? "Seus planos ficam salvos neste navegador."
                : "Crie seu primeiro plano com destino, data e anotações."}
            </p>
            <button
              className="blue"
              onClick={() => show(undefined, { name: "", date: "", note: "" })}
            >
              <Plus />
              Nova viagem
            </button>
            {data.trips.map((t, i) => (
              <section key={i}>
                <h3>{t.name}</h3>
                {t.date.split("-").reverse().join("/") || "Sem data"}
                <p>{t.note}</p>
                <button onClick={() => show(undefined, t)}>Editar</button>
                <button
                  onClick={() => {
                    if (confirm("Excluir viagem para " + t.name + "?"))
                      save({
                        ...data,
                        trips: data.trips.filter((v) => v !== t),
                      });
                  }}
                >
                  <Trash2 />
                  Excluir
                </button>
              </section>
            ))}
          </>
        )}
      </dialog>
    </>
  );
}
export default App;
