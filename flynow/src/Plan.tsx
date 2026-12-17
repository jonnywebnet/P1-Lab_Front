import Mast from "./Mast";
import { ArrowUp, ArrowDown, Trash2, Heart } from "lucide-react";
import { download, type Store, type Stop } from "./services/storage";
import { cityOf, getPlace, today, type Place } from "./services/catalog";
export function Like({ id, s, name }: { id: string; s: Store; name: string }) {
  const on = s.favorites.includes(id);
  return (
    <button
      className="icon"
      aria-label={"Favoritar " + name}
      aria-pressed={on}
      onClick={() =>
        s.save({
          favorites: on
            ? s.favorites.filter((x) => x !== id)
            : [...s.favorites, id],
        })
      }
    >
      <Heart fill={on ? "currentColor" : "none"} />
    </button>
  );
}
export function Add({ p, s }: { p: Place; s: Store }) {
  return (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault();
        const date = String(new FormData(e.currentTarget).get("date"));
        s.save({
          trips: [
            ...s.trips,
            { name: p.name + " · " + cityOf(p).name, id: p.id, note: "", date },
          ],
        });
        history.pushState(null, "", "/roteiro");
        window.dispatchEvent(new PopStateEvent("popstate"));
        window.scrollTo(0, 0);
      }}
    >
      <label>
        Dia da visita
        <input required name="date" type="date" defaultValue={today()} />
      </label>
      <button>Adicionar ao roteiro</button>
    </form>
  );
}
export default function Plan({ s }: { s: Store }) {
  const { trips, save } = s;
  const days = [...new Set(trips.map((t) => t.date))].sort();
  function update(i: number, change: Partial<Stop>) {
    save({ trips: trips.map((t, j) => (j === i ? { ...t, ...change } : t)) });
  }
  function move(i: number, j: number) {
    const copy = trips.slice();
    copy[i] = trips[j];
    copy[j] = trips[i];
    save({ trips: copy });
  }
  return (
    <>
      <Mast title="Meu roteiro" picture={7} />
      <p>
        Salvo apenas neste navegador, sem sincronização. A ordem é sua. Exporte
        antes de limpar os dados.
      </p>
      <div className="row">
        <a className="btn" href="/explorar">
          Escolher locais
        </a>
        {!!trips.length && (
          <button onClick={() => download("roteiro", trips)}>
            Baixar roteiro JSON
          </button>
        )}
      </div>
      <form
        className="row panel"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const name = String(f.get("name")).trim();
          if (name) {
            save({
              trips: [
                ...trips,
                { name, date: String(f.get("date")), note: "" },
              ],
            });
            e.currentTarget.reset();
          }
        }}
      >
        <label>
          Parada livre
          <input
            required
            name="name"
            maxLength={120}
            placeholder="Ex. Almoço em família"
          />
        </label>
        <label>
          Data
          <input type="date" name="date" defaultValue={today()} />
        </label>
        <button>Adicionar parada</button>
      </form>
      {!days.length && <p>Você ainda não adicionou paradas.</p>}
      {days.map((day) => {
        const group = trips
          .map((t, i) => ({ ...t, i }))
          .filter((t) => t.date === day);
        return (
          <section key={day}>
            <h2>{day ? day.split("-").reverse().join("/") : "Sem data"}</h2>
            {group.map((t, j) => (
              <article className="panel" key={t.i}>
                <h3>
                  {j + 1}.{" "}
                  {t.id && getPlace(t.id) ? (
                    <a href={"/cidades/" + t.id}>{t.name}</a>
                  ) : (
                    t.name
                  )}
                </h3>
                <div className="row">
                  <label>
                    Mudar dia
                    <input
                      type="date"
                      value={t.date}
                      onChange={(e) => update(t.i, { date: e.target.value })}
                    />
                  </label>
                  <button
                    className="icon"
                    aria-label="Subir"
                    disabled={!j}
                    onClick={() => move(t.i, group[j - 1].i)}
                  >
                    <ArrowUp />
                  </button>
                  <button
                    className="icon"
                    aria-label="Descer"
                    disabled={j === group.length - 1}
                    onClick={() => move(t.i, group[j + 1].i)}
                  >
                    <ArrowDown />
                  </button>
                  <button
                    className="icon"
                    aria-label="Remover"
                    onClick={() =>
                      save({ trips: trips.filter((_, i) => i !== t.i) })
                    }
                  >
                    <Trash2 />
                  </button>
                </div>
                <label>
                  Anotações
                  <textarea
                    value={t.note}
                    onChange={(e) => update(t.i, { note: e.target.value })}
                  />
                </label>
              </article>
            ))}
          </section>
        );
      })}
    </>
  );
}
