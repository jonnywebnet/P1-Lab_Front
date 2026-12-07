import { Origin } from "./Origin";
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
import CityPage from "./CityPage";
import { extras } from "./guide";
import "@fontsource-variable/plus-jakarta-sans";

import Regional from "./Regional";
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
const cities = [
  ...places,
  ...other.map((c) => ({ ...c, stops: [c.spot, ...extras[c.id]] })),
];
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
const route = (city: City) =>
  "#/cidade/" + clean(city.name).replaceAll(" ", "-");
function App() {
  const [origin, setOrigin] = useState("");
  const [local, region] = useState(true);
  const [data, set] = useState(read);
  const [warning, warn] = useState(false);
  const [query, search] = useState("");
  const [only, favorites] = useState(false);
  const [hash, navigate] = useState(location.hash);
  const current = cities.find((c) => route(c) === hash);
  useEffect(() => {
    const change = () => {
      modal.current?.close();
      navigate(location.hash);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title = current
      ? current.name + " · Flynow"
      : "Flynow · Guia da Região dos Lagos";
    if (current || hash === "#inicio") window.scrollTo(0, 0);
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [current, hash]);
  function toggle(id: string) {
    save({
      ...data,
      favorites: data.favorites.includes(id)
        ? data.favorites.filter((v) => v !== id)
        : [...data.favorites, id],
    });
  }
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
  function show(t?: Trip) {
    original.current = t;

    edit(t);
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  }
  function filter(value: boolean) {
    if (current) location.hash = "destinos";
    favorites(value);
    region(true);
    search("");
    list.current?.scrollIntoView({ behavior: "smooth" });
  }
  const visible = cities.filter(
    (c) =>
      (only
        ? data.favorites.includes(c.id)
        : query.trim() || local === "source" in c) &&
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
      {current ? (
        <CityPage
          origin={origin}
          setOrigin={setOrigin}
          key={current.id}
          city={current}
          cover={photo(current.id)}
          liked={data.favorites.includes(current.id)}
          toggle={() => toggle(current.id)}
          plan={(stops) =>
            show({ name: current.name, date: "", note: stops.join("\n") })
          }
        />
      ) : (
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
              <Origin origin={origin} setOrigin={setOrigin} />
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
                    <a className="card" href={route(c)}>
                      <img src={photo(c.id)} alt="" />
                      <strong>{c.name}</strong>
                      <small>
                        <MapPin />
                        {"source" in c ? c.spot : c.country}
                      </small>
                      <span className="visit">
                        Conhecer a cidade <ArrowUpRight />
                      </span>
                    </a>
                    <button
                      className="heart"
                      aria-label={"Favoritar " + c.name}
                      aria-pressed={liked}
                      onClick={() => toggle(c.id)}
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
                  onClick={() => show({ name: query, date: "", note: "" })}
                >
                  Criar viagem
                </button>
              </>
            )}
          </section>
          <Regional />
        </main>
      )}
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
        {trip ? (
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
              onClick={() => show({ name: "", date: "", note: "" })}
            >
              <Plus />
              Nova viagem
            </button>
            {data.trips.map((t, i) => (
              <section key={i}>
                <h3>{t.name}</h3>
                {t.date.split("-").reverse().join("/") || "Sem data"}
                <p>{t.note}</p>
                <button onClick={() => show(t)}>Editar</button>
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
