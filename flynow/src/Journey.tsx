import { useEffect, useRef, useState } from "react";
import {
  MapPin,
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
import "./coast.css";

import { Scene } from "./Mast";
export function Topics({ city, active }: { city: City; active?: string }) {
  return (
    <div className="topics">
      {chapters
        .filter((t) => t.key !== "noite")
        .map(({ key, title, Icon }) => (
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
    "/cidades/" +
    (places.find((p) => p.name === name)?.id ?? c.id + "?tema=turismo");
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
      <div className="destination" data-city={c.id}>
        {" "}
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
              style={
                i === 0 && index % count === 0 && c.cover
                  ? { viewTransitionName: "city-" + c.id }
                  : undefined
              }
              className={"frame " + (i === index % count ? "shown" : "")}
            >
              <Scene
                city={item.picture === -1 ? c : undefined}
                picture={item.picture === -1 ? 5 : item.picture}
              />
            </div>
          ))}
          <div className="heroTools">
            <a href="/cidades">
              <MapPin /> Região dos Lagos · RJ
            </a>
            <Like id={c.id} name={c.name} s={s} />
          </div>
          <h1>{c.name}</h1>
          <div
            key={slide.href}
            className="caption"
            aria-live={paused ? "polite" : "off"}
          >
            {slide.picture !== -1 && <h2>{slide.title}</h2>}
            <p>{slide.picture === -1 ? slide.title : slide.body}</p>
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
            <span
              role="img"
              className="dots"
              aria-label={`Destaque ${(index % count) + 1} de ${count}`}
            >
              {slides.map((item, i) => (
                <i
                  key={item.href}
                  className={i === index % count ? "current" : ""}
                />
              ))}
            </span>
            <button
              className="plain"
              aria-label="Próximo destaque"
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          </div>
        </section>
        <div className="wrap edition">
          <Topics city={c} />
          <p className="standfirst">{c.summary}</p>
          <section className="journal editorial">
            <Scene picture={c.id === "saquarema" ? 3 : 0} />
            <div>
              <small>01 · Descubra {c.name}</small>
              <h2>{heading}</h2>
              <p>{first}</p>
              <a href={link(one)}>{one} →</a>
            </div>
          </section>
          <section className="experiences">
            <h2>Escolha sua experiência</h2>
            <div className="postcards">
              {[
                ["Praias e lagoas", "turismo&categoria=p", 19],
                ["Sabores locais", "restaurantes", 15],
                ["Cultura e história", "turismo&categoria=c", 6],
              ].map(([title, query, image]) => (
                <a key={title} href={base + "?tema=" + query}>
                  <Scene picture={Number(image)} />
                  <b>
                    {title}
                    <ArrowRight />
                  </b>
                </a>
              ))}
            </div>
          </section>
          <section className="journal reverse">
            <div>
              <small>02 · Outro olhar</small>
              <h2>{second}</h2>
              <p>{last}</p>
              <a href={link(two)}>{two} →</a>
            </div>
            <Scene
              picture={
                ["araruama", "armacao-dos-buzios", "iguaba-grande"].includes(
                  c.id,
                )
                  ? 5
                  : 20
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
        </div>
      </div>
    </>
  );
}
