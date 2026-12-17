import { flushSync } from "react-dom";
import Mast, { Scene } from "./Mast";
import { Story, Topics } from "./Journey";
import { chapters, sectionFor } from "./chapters";
import { Community, Agenda, Services } from "./Community";
import { useEffect, useState } from "react";
import {
  Search,
  ArrowUpRight,
  MapPin,
  Heart,
  Sunset,
  Waves,
  Landmark,
  Trees,
  Utensils,
  Music,
  Bed,
  ShoppingBag,
  Bike,
  Info,
  CalendarDays,
  Map as MapIcon,
  Compass,
  Send,
} from "lucide-react";
import "@fontsource-variable/plus-jakarta-sans";
import { brand } from "./config/brand";
import {
  listCities,
  listPlaces,
  getCity,
  getPlace,
  searchPlaces,
  cityOf,
  normalize,
  route,
  categories,
  type City,
  type Place,
} from "./services/catalog";
import { usePlan, type Store } from "./services/storage";
import Plan, { Add, Like } from "./Plan";
import MapView from "./MapView";
const icons: Record<string, typeof Waves> = {
  p: Waves,
  c: Landmark,
  n: Trees,
  g: Utensils,
  b: Music,
  h: Bed,
  l: ShoppingBag,
  e: Bike,
  s: Info,
};
const cities = listCities();
const featured: Record<string, string> = {
  saquarema: "Praia de Itaúna",
  "arraial-do-cabo": "Prainha",
  "armacao-dos-buzios": "Praia de Geribá",
  "cabo-frio": "Praia do Forte",
  araruama: "Praia de Iguabinha",
  "sao-pedro-da-aldeia": "Praia do Sudoeste",
  "iguaba-grande": "Praia do Centro",
};
function Links({ home = false }: { home?: boolean }) {
  return (
    <div className="tabs">
      <a className={home ? "blue" : ""} href="/cidades">
        {home ? "Região dos Lagos" : "Cidades"}
      </a>
      <a href="/mapa">Mapa</a>
      <a href="/colaborar">
        Colaborar <ArrowUpRight />
      </a>
      {!home && <a href="/agenda">Agenda</a>}
    </div>
  );
}
function Cover({ c, priority = false }: { c: City; priority?: boolean }) {
  const [bad, set] = useState(false);
  if (!c.cover) return <Scene city={c} />;
  return !bad ? (
    <img
      className="photo"
      style={{ viewTransitionName: "city-" + c.id }}
      width="900"
      height="530"
      loading={priority ? "eager" : "lazy"}
      src={c.cover.src}
      alt={"Vista de " + c.name}
      onError={() => set(true)}
    />
  ) : (
    <div className="drawing">
      <Sunset size={62} />
      Ilustração
    </div>
  );
}
function Cities({ s, subset = cities }: { s: Store; subset?: City[] }) {
  return (
    <div className="cities grid">
      {subset.map((c) => (
        <article key={c.id}>
          <a href={"/cidades/" + c.id}>
            <Cover c={c} />
            <strong>
              {c.legacy === "2" ? "Búzios" : c.name}
              <ArrowUpRight />
            </strong>
            <small>
              <MapPin />
              {featured[c.id] ?? "Rio de Janeiro"}
            </small>
          </a>
          <Like id={c.id} name={c.name} s={s} />
        </article>
      ))}
    </div>
  );
}
function Home({ s }: { s: Store }) {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>
            Explore a <br />
            <em>Região dos Lagos.</em>
          </h1>
          <p>
            Sete cidades, {listPlaces().length} paradas e um roteiro do seu
            jeito.
          </p>
          <form
            className="search"
            action="/explorar"
            onSubmit={(e) => {
              e.preventDefault();
              history.pushState(
                { from: true },
                "",
                "/explorar?q=" +
                  encodeURIComponent(
                    String(new FormData(e.currentTarget).get("q")),
                  ),
              );
              window.dispatchEvent(new PopStateEvent("popstate"));
              window.scrollTo(0, 0);
            }}
          >
            <MapPin />
            <input
              type="search"
              name="q"
              aria-label="Buscar no guia"
              placeholder="Busque cidade ou atração"
            />
            <button className="blue" aria-label="Buscar">
              <Search />
              <span>Buscar</span>
            </button>
          </form>
        </div>
      </section>
      <section className="wrap catalog">
        <h2>Escolha sua cidade</h2>
        <Links home />
        <Cities s={s} />
        <h2>O que você quer fazer?</h2>
        <div className="chips">
          {Object.entries(categories).map(([id, name]) => {
            const Icon = icons[id] || Info;
            return (
              <a key={id} href={"/explorar?categoria=" + id}>
                <Icon />
                {name}
              </a>
            );
          })}
          <a href="/agenda">
            <CalendarDays />
            Eventos
          </a>
        </div>

        <section className="panel">
          <h2>Vai passar o feriado?</h2>
          <p>
            Uma ideia para Saquarema é combinar a Praia da Vila com o passeio a
            pé até a igreja. Se chover, confira a agenda do Teatro Mário Lago.
          </p>
          <div className="row">
            <a href="/cidades/saquarema">Conheça Saquarema</a>
            <a href="/explorar?categoria=h">Onde dormir</a>
            <a href="/explorar?categoria=g">Onde comer</a>
            <a href="/explorar?q=teatro">Dias de chuva</a>
            <a href="/explorar?q=agendamento">Com agendamento</a>
          </div>
        </section>
      </section>
    </>
  );
}
// Stable visual order per city, independent of filters or pagination.
const illustrations = new Map<string, number>();
for (const city of cities) {
  const counters: Record<string, number> = {};
  for (const p of searchPlaces("", city.id)) {
    const subject = normalize(p.name + " " + p.summary);
    const options: Record<string, number[]> = {
      p: /lagoa|laguna/.test(subject) ? [5, 20] : [0, 17, 18, 19],
      h: [21, 22, 23, 24],
      c: [6],
      n: [5, 20],
      e: [3, 17],
      g: [15],
      l: [8],
      b: [4],
      s: [7],
    };
    const dishes: [RegExp, number][] = [
      [/pizza/, 9],
      [/massa|italiana/, 10],
      [/sushi|japonesa/, 11],
      [/mineir|brasileira/, 12],
      [/peixe|bacalhau/, 13],
      [/frutos do mar/, 1],
      [/sorvet|cafeteria/, 14],
      [/petisco/, 16],
    ];
    const picks = options[p.category] ?? [7];
    const index = counters[p.category] ?? 0;
    const dish =
      p.category === "g"
        ? dishes.find(([pattern]) => pattern.test(subject))?.[1]
        : undefined;
    illustrations.set(p.id, dish ?? picks[index % picks.length]);
    counters[p.category] = index + 1;
  }
}
const pictureFor = (p: Place) => illustrations.get(p.id) ?? 7;
function Card({ p, s }: { p: Place; s: Store }) {
  const Icon = icons[p.category] || Info,
    c = cityOf(p);
  return (
    <article className={"card " + p.category}>
      <a
        className="thumbnail"
        aria-label={"Ilustração · Conhecer " + p.name}
        href={"/cidades/" + p.id}
      >
        <Scene picture={pictureFor(p)} />
      </a>
      <div className="row">
        <span
          className="illustration"
          role="img"
          aria-label="Ícone ilustrativo"
        >
          <Icon />
        </span>
        <small>{categories[p.category]}</small>
        <Like id={p.id} name={p.name} s={s} />
      </div>
      <h3>
        <a href={"/cidades/" + p.id}>{p.name} ↗</a>
      </h3>
      <small>
        {c.name}
        {p.area ? " · " + p.area : ""}
      </small>
      <p>{p.summary}</p>
      <div className="row">
        <a href={"/cidades/" + p.id}>Ver detalhes</a>
        <a href={"/cidades/" + c.id}>{c.name}</a>
      </div>
    </article>
  );
}
function Browse({
  city,
  s,
  map,
  fav,
}: {
  city?: City;
  s: Store;
  map: boolean;
  fav: boolean;
}) {
  const [params, set] = useState(() => new URLSearchParams(location.search));
  const q = params.get("q") || "",
    cat = params.get("categoria") || "",
    where = city?.id || params.get("cidade") || "";
  const [expanded, expand] = useState(Boolean(q || cat));
  const theme =
    city || map
      ? chapters.find(
          (t) =>
            t.key === params.get("tema") &&
            t.key !== "mapa" &&
            (!map || !!t.codes),
        )
      : undefined;

  if (city && !theme && !cat && !q) return <Story city={city} s={s} />;
  const update = (key = "", value = "") => {
    const next = new URLSearchParams(key ? params : undefined);
    if (theme && !map) next.set("tema", theme.key);
    if (map && key === "categoria") next.delete("tema");
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "limite") next.delete("limite");
    history.replaceState(
      history.state,
      "",
      location.pathname + (next.size ? "?" + next : ""),
    );
    set(next);
  };
  const items = searchPlaces(q, where, cat).filter(
    (p) =>
      (!fav || s.favorites.includes(p.id)) &&
      (!theme || theme.codes.includes(p.category)),
  );
  const saved = cities.filter(
    (c) =>
      s.favorites.includes(c.id) &&
      (!where || where === c.id) &&
      !cat &&
      normalize(c.name).includes(normalize(q)),
  );
  const matches = cities.filter(
    (c) =>
      normalize(c.name).includes(normalize(q)) && (!where || where === c.id),
  );
  const discovery = !map && !city && !fav && !cat && matches.length > 0;
  const limit = Math.max(12, Number(params.get("limite")) || 12);
  return (
    <>
      {city ? (
        <>
          <div className="trail">
            <a href={"/cidades/" + city.id}>‹ {city.name}</a> /{" "}
            {theme?.title || "Busca"}
          </div>
          <div className="mast">
            <Scene picture={theme?.picture} />
            <h1>
              {theme?.title || "Busca"} em {city.name}
            </h1>
          </div>
          <Topics city={city} active={theme?.key} />
          {theme?.key === "servicos" && <Services city={city} />}
        </>
      ) : (
        <>
          <Mast
            title={
              map ? "Mapa da região" : fav ? "Favoritos" : "Explorar a região"
            }
            picture={map ? 7 : fav ? 5 : (sectionFor(cat)?.picture ?? 3)}
          />
          {map && getCity(where) && (
            <a href={"/cidades/" + where}>‹ {getCity(where)?.name}</a>
          )}
        </>
      )}
      {theme?.key === "agenda" ? (
        <Agenda city={city} />
      ) : (
        <>
          {fav && (
            <>
              <p>Seus favoritos ficam apenas neste navegador.</p>
              <Cities subset={saved} s={s} />
            </>
          )}
          {city && (
            <div className="row">
              <button
                className="plain"
                aria-expanded={expanded}
                onClick={() => expand(!expanded)}
              >
                <Search /> Buscar e filtrar
              </button>
              {theme?.key === "restaurantes" &&
                searchPlaces("", city.id, "b").length > 0 && (
                  <a href={"/cidades/" + city.id + "?tema=noite"}>
                    Vida noturna →
                  </a>
                )}
            </div>
          )}
          {(!city || expanded) && (
            <div className="filters">
              <label>
                Buscar
                <input
                  type="search"
                  placeholder="Nome, bairro, assunto…"
                  value={q}
                  onChange={(e) => update("q", e.target.value)}
                />
              </label>
              {!city && (
                <label>
                  Cidade
                  <select
                    value={where}
                    onChange={(e) => update("cidade", e.target.value)}
                  >
                    <option value="">Todas as cidades</option>
                    {cities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {(!theme || theme.codes.length > 1) && (
                <label>
                  Interesse
                  <select
                    value={cat}
                    onChange={(e) => update("categoria", e.target.value)}
                  >
                    <option value="">Todas as categorias</option>
                    {Object.entries(categories)
                      .filter(([k]) => !theme || theme.codes.includes(k))
                      .map(([k, v]) => (
                        <option key={k} value={k}>
                          {v}
                        </option>
                      ))}
                  </select>
                </label>
              )}
              <button className="plain" onClick={() => update()}>
                Limpar filtros
              </button>
            </div>
          )}
          {discovery ? (
            <>
              <h2>{q || where ? "Conheça a cidade" : "Por onde começar?"}</h2>
              <Cities s={s} subset={matches} />
            </>
          ) : null}
          {!discovery ||
          (q && !matches.some((c) => normalize(c.name) === normalize(q))) ? (
            <>
              {map && <MapView places={items} />}
              <div className="row">
                <h2 aria-live="polite">
                  {items.length === 1 ? "1 local" : items.length + " locais"}
                </h2>
                {!map && !fav && (
                  <a
                    href={
                      "/mapa?" +
                      new URLSearchParams({
                        cidade: where,
                        categoria: cat,
                        q,
                        tema: theme?.key || "",
                      })
                    }
                  >
                    <MapIcon />
                    Ver mapa
                  </a>
                )}
              </div>
              {!items.length && (
                <p>
                  {fav
                    ? "Nenhum local salvo com esses filtros."
                    : "Ainda não há fichas para esta seleção."}{" "}
                  <a href="/explorar">Explorar tudo</a>
                </p>
              )}
              <div className="cards">
                {items.slice(0, limit).map((p) => (
                  <Card p={p} s={s} key={p.id} />
                ))}
              </div>
              {items.length > limit && (
                <button
                  className="more"
                  onClick={() => update("limite", String(limit + 12))}
                >
                  Mostrar mais locais
                </button>
              )}
            </>
          ) : null}
        </>
      )}
    </>
  );
}
function Detail({ p, s }: { p: Place; s: Store }) {
  const c = cityOf(p);
  const chapter = sectionFor(p.category)!;
  return (
    <section className="detail">
      <div className="row">
        {history.state?.from && (
          <button className="plain" onClick={() => history.back()}>
            ← Voltar
          </button>
        )}
        <a href={"/cidades/" + c.id}>{c.name}</a> /{" "}
        <a href={"/cidades/" + c.id + "?tema=" + chapter.key}>
          {chapter.title}
        </a>
      </div>
      <Mast title={p.name} picture={pictureFor(p)} />
      <div className="row">
        <strong>{categories[p.category]}</strong>
        <Like s={s} id={p.id} name={p.name} />
      </div>
      <p>{p.summary}</p>
      <p>{[p.address, p.area, c.name, "RJ"].filter(Boolean).join(" · ")}</p>
      <div className="row">
        {p.coords && (
          <a href={"/mapa?" + new URLSearchParams({ cidade: c.id, q: p.name })}>
            Ver marcador
          </a>
        )}
      </div>
      <p>
        Confira o destino sugerido no mapa e confirme horários e condições de
        visita antes de sair.
      </p>
      <div className="panel">
        <h2>Meu roteiro</h2>
        <Add p={p} s={s} />
      </div>
      <details className="credit">
        <summary>Como chegar e contatos externos</summary>
        <div className="row">
          <a
            target="_blank"
            rel="noreferrer"
            className="btn"
            href={route(c, p)}
          >
            Abrir Google Maps ↗
          </a>
          {p.website && (
            <a target="_blank" rel="noreferrer" href={p.website}>
              Site ↗
            </a>
          )}
          {p.phone && (
            <a href={"tel:+55" + p.phone.replace(/\D/g, "")}>{p.phone}</a>
          )}
        </div>
      </details>
      <details className="credit">
        <summary>
          Fontes · revisão de {p.verifiedAt.split("-").reverse().join("/")}
        </summary>
        {p.sources.map((src, i) => (
          <p key={src}>
            <a target="_blank" rel="noreferrer" href={src}>
              {i + 1}. {new URL(src).hostname} ↗
            </a>
          </p>
        ))}
      </details>
      <a href={"/colaborar?local=" + p.id}>Sugerir correção</a>
      <h2>Continue em {c.name}</h2>
      <Topics city={c} />
    </section>
  );
}
export default function App() {
  const s = usePlan();
  const [{ url, revision }, navigate] = useState({
    url: location.href,
    revision: 0,
  });
  useEffect(() => {
    const renderRoute = (resetScroll: boolean) => {
      const update = () =>
        navigate((prev) => ({
          url: location.href,
          revision: prev.revision + 1,
        }));
      const cityChange =
        (!location.search && getCity(location.pathname.slice(9))) ||
        (["/", "/cidades", "/explorar"].includes(location.pathname) &&
          document.querySelector(".destination"));
      if (
        cityChange &&
        document.startViewTransition &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        document.startViewTransition(() => {
          flushSync(update);
          if (resetScroll) window.scrollTo(0, 0);
        });
      } else {
        update();
        if (resetScroll) window.scrollTo(0, 0);
      }
    };
    const back = () => renderRoute(false);
    const header = document.querySelector("header")!;
    const tint = () => header.classList.toggle("scrolled", scrollY > 36);
    tint();
    window.addEventListener("scroll", tint, { passive: true });
    function click(e: MouseEvent) {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (
        !a ||
        a.origin !== location.origin ||
        a.target ||
        a.download ||
        e.defaultPrevented ||
        e.button ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey ||
        a.hash
      )
        return;
      e.preventDefault();
      history.pushState({ from: true }, "", a.href);
      renderRoute(true);
    }
    window.addEventListener("popstate", back);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("scroll", tint);
      window.removeEventListener("popstate", back);
      document.removeEventListener("click", click);
    };
  }, []);
  const path = new URL(url).pathname.replace(/\/+$/, "") || "/";
  const id = path.startsWith("/cidades/") ? path.slice(9) : "";
  const city = getCity(id),
    place = getPlace(id);
  useEffect(() => {
    const title = document.querySelector("h1")?.textContent || brand.title;
    document.title = title + " · " + brand.name;
    document
      .querySelector("meta[name=description]")
      ?.setAttribute(
        "content",
        place?.summary || city?.summary || title + " · " + brand.description,
      );
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [url, city, place]);
  return (
    <>
      <header>
        <nav aria-label="Principal">
          <a className="logo" href="/">
            <Send fill="currentColor" />
            {brand.wordmark}
          </a>
          <a className="switchCity" href="/cidades">
            <MapPin />
            Cidades
          </a>
          <div className="dock">
            <a
              href="/explorar"
              className={
                ["/", "/explorar", "/cidades"].includes(path) || id
                  ? "active"
                  : ""
              }
            >
              <Compass />
              Explorar
            </a>
            <a
              href={
                city || place
                  ? "/mapa?cidade=" + (city || cityOf(place!)).id
                  : "/mapa"
              }
              aria-current={path === "/mapa" ? "page" : undefined}
            >
              <MapIcon />
              Mapa
            </a>
            <a
              href="/favoritos"
              aria-current={path === "/favoritos" ? "page" : undefined}
            >
              <Heart />
              Favoritos
              {s.favorites.length > 0 ? " · " + s.favorites.length : ""}
            </a>
            <a
              className="blue"
              aria-current={path === "/roteiro" ? "page" : undefined}
              href="/roteiro"
            >
              <CalendarDays />
              Minhas viagens
            </a>
          </div>
        </nav>
      </header>
      <main className={path === "/" ? "home" : "wrap inner"} tabIndex={-1}>
        {path !== "/" && !city && !place && <Links />}
        {s.warning && (
          <p role="alert">
            Não foi possível ler ou salvar os dados locais. Exporte suas
            alterações antes de sair.
          </p>
        )}
        <div key={revision}>
          {path === "/" ? (
            <Home s={s} />
          ) : path === "/cidades" ? (
            <>
              <h1>Cidades</h1>
              <Cities s={s} />
            </>
          ) : place ? (
            <Detail p={place} s={s} />
          ) : city || ["/explorar", "/mapa", "/favoritos"].includes(path) ? (
            <Browse
              city={city}
              map={path === "/mapa"}
              fav={path === "/favoritos"}
              s={s}
            />
          ) : path === "/agenda" ? (
            <Agenda />
          ) : path === "/colaborar" ? (
            <Community s={s} />
          ) : path === "/roteiro" ? (
            <Plan s={s} />
          ) : (
            <>
              <Mast title="404 · Página não encontrada" picture={7} />
              <a href="/cidades">Ver cidades</a>
            </>
          )}
        </div>
      </main>
      <footer className="wrap">
        Guia independente da Região dos Lagos · Beta
        <a href="/cidades">Cidades</a> <a href="/agenda">Agenda</a>
      </footer>
    </>
  );
}
