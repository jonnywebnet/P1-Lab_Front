import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import {
  type City,
  listCities,
  listEvents,
  searchPlaces,
  route,
} from "./services/catalog";
import { type Store } from "./services/storage";
import { Like } from "./Plan";
import { chapters, stories } from "./chapters";
import "./journey.css";

export function Scene({
  city,
  picture = 5,
}: {
  city?: City;
  picture?: number;
}) {
  return (
    <div className="scene">
      {city?.cover ? (
        <img src={city.cover.src} alt={"Vista de " + city.name} />
      ) : (
        <>
          <img src={"/temas/" + picture + ".webp"} alt="" />
          <span>Ilustração</span>
        </>
      )}
    </div>
  );
}
export function Topics({ city, active }: { city: City; active?: string }) {
  return (
    <div className="topics">
      {chapters.map(({ key, title, Icon }) => (
        <a
          key={key}
          aria-current={active === key ? "page" : undefined}
          href={
            key === "mapa"
              ? "/mapa?cidade=" + city.id
              : "/cidades/" + city.id + "?tema=" + key
          }
        >
          <Icon />
          {title}
        </a>
      ))}
    </div>
  );
}
export function Credits({ city: c }: { city: City }) {
  return (
    <details className="credit">
      <summary>Fontes e créditos da cidade</summary>
      {c.cover && (
        <p>
          Foto recortada ·{" "}
          <a target="_blank" rel="noreferrer" href={c.cover.source}>
            {c.cover.author} ↗
          </a>{" "}
          ·{" "}
          <a
            target="_blank"
            rel="noreferrer"
            href={
              "https://creativecommons.org/licenses/" + c.cover.license + "/"
            }
          >
            CC {c.cover.license.toUpperCase()} ↗
          </a>
        </p>
      )}
      <p>
        As ilustrações temáticas foram geradas com IA e não representam locais
        específicos.
      </p>
      <a target="_blank" rel="noreferrer" href={c.source}>
        Referência estadual ↗
      </a>
    </details>
  );
}
export function Story({ city: c, s }: { city: City; s: Store }) {
  const [tag, heading, first, one, second, last, two] = stories[c.id];
  const places = searchPlaces("", c.id);
  const link = (name: string) =>
    "/cidades/" + places.find((p) => p.name === name)!.id;
  const base = "/cidades/" + c.id;
  const event = listEvents(c.id)[0];
  const slides = [
    {
      title: tag,
      body: c.summary,
      href: base + "?tema=turismo",
      action: "Descobrir atrações",
      picture: -1,
    },
    ...(event
      ? [
          {
            title: event.name,
            body:
              event.venue +
              " · até " +
              event.end.split("-").reverse().join("/"),
            href: base + "?tema=agenda",
            action: "Ver agenda",
            picture: 4,
          },
        ]
      : []),
    {
      title: heading,
      body: one,
      href: link(one),
      action: "Conhecer o lugar",
      picture: c.id === "saquarema" ? 3 : 0,
    },
    {
      title: "Uma pausa à mesa",
      body: "Onde comer em " + c.name,
      href: base + "?tema=restaurantes",
      action: "Ver restaurantes",
      picture: 1,
    },
  ];
  const [index, setIndex] = useState(0);
  const [paused, pause] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const start = useRef(0);
  const count = slides.length;
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 8000);
    return () => clearInterval(timer);
  }, [paused, count]);
  const move = (n: number) => {
    pause(true);
    setIndex((i) => (i + n + count) % count);
  };
  const slide = slides[index % count];
  const cities = listCities(),
    next = cities[(cities.indexOf(c) + 1) % cities.length];
  return (
    <>
      <div className="trail">
        <a href="/cidades">‹ Cidades</a> / {c.name}
        <Like id={c.id} name={c.name} s={s} />
      </div>
      <section
        className="feature"
        aria-label="Destaques da cidade"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
        }}
      >
        {slides.map((item, i) => (
          <div
            key={item.href}
            aria-hidden={true}
            className={"frame " + (i === index % count ? "shown" : "")}
          >
            <Scene
              city={item.picture === -1 ? c : undefined}
              picture={item.picture === -1 ? 5 : item.picture}
            />
          </div>
        ))}
        <h1>{c.name}</h1>
        <div
          key={slide.href}
          className="caption"
          aria-live={paused ? "polite" : "off"}
        >
          <h2>{slide.title}</h2>
          <p>{slide.body}</p>
          <a className="btn" onFocus={() => pause(true)} href={slide.href}>
            {slide.action}
            <ArrowRight />
          </a>
        </div>
        <div className="turn">
          <button
            className="plain"
            aria-label={paused ? "Reproduzir" : "Pausar"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <button
            className="plain"
            aria-label="Destaque anterior"
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          {(index % count) + 1} / {count}
          <button
            className="plain"
            aria-label="Próximo destaque"
            onClick={() => move(1)}
          >
            <ChevronRight />
          </button>
        </div>
      </section>
      <Topics city={c} />
      <section className="journal">
        <Scene picture={c.id === "saquarema" ? 3 : 0} />
        <div>
          <small>01 · {c.name}</small>
          <h2>{heading}</h2>
          <p>{first}</p>
          <a href={link(one)}>{one} →</a>
        </div>
        <div>
          <small>02 · {c.name}</small>
          <h2>{second}</h2>
          <p>{last}</p>
          <a href={link(two)}>{two} →</a>
        </div>
        <Scene
          picture={
            ["araruama", "armacao-dos-buzios", "iguaba-grande"].includes(c.id)
              ? 5
              : 6
          }
        />
      </section>
      <details className="credit">
        <summary>Traçar rota externa</summary>
        <a target="_blank" rel="noreferrer" href={route(c)}>
          Google Maps ↗
        </a>
      </details>
      <Credits city={c} />
      <a className="nextCity" href={"/cidades/" + next.id}>
        <Scene city={next} />
        <strong>Próxima cidade · {next.name} →</strong>
      </a>
    </>
  );
}
