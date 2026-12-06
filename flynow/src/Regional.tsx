import { useState, useEffect, useRef } from "react";
import { Store, X, MapPin } from "lucide-react";
import { places } from "./places";

type Listing = {
  id: number;
  name: string;
  category: string;
  city: string;
  description: string;
  sponsored: boolean;
};
const api = import.meta.env.VITE_PARTNERS_API;
const categories = ["Hospedagem", "Gastronomia", "Passeio", "Comércio"];
export default function Regional() {
  const [items, set] = useState<Listing[]>([]);
  const [status, message] = useState("");
  const [busy, lock] = useState(false);
  const [city, choose] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (api)
      fetch(api)
        .then((r) => r.json())
        .then((data) => {
          if (Array.isArray(data)) set(data);
        })
        .catch(() => set([]));
  }, []);
  return (
    <section id="parceiros" className="wrap partners">
      <div>
        <div>
          <h2>Seu negócio na Região dos Lagos</h2>
          <p>
            Apresente sua pousada, restaurante, loja ou passeio a quem está
            planejando a viagem.
          </p>
        </div>
        <button
          className="blue"
          onClick={() => {
            message("");
            modal.current?.showModal();
          }}
        >
          <Store />
          Anunciar no Flynow
        </button>
      </div>
      {items.length > 0 && (
        <>
          <h2>Negócios locais</h2>
          <select
            aria-label="Filtrar estabelecimentos"
            value={city}
            onChange={(e) => choose(e.target.value)}
          >
            <option value="">Todas as cidades</option>
            {places.map((c) => (
              <option key={c.id}>{c.name}</option>
            ))}
          </select>
          <div className="grid">
            {items
              .filter((i) => !city || i.city === city)
              .map((i) => (
                <article key={i.id}>
                  {i.sponsored && <b>Patrocinado</b>}
                  <h3>{i.name}</h3>
                  {i.category} · {i.city}
                  <p>{i.description}</p>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href={
                      "https://www.google.com/maps/search/?api=1&query=" +
                      encodeURIComponent(i.name + ", " + i.city + ", RJ")
                    }
                  >
                    Buscar no mapa ↗
                  </a>
                </article>
              ))}
          </div>
        </>
      )}
      <dialog ref={modal} aria-label="Cadastro comercial">
        <button
          className="close"
          aria-label="Fechar cadastro"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <h2>Anuncie no Flynow</h2>
        <p>
          {api
            ? "O cadastro será revisado antes da publicação. Seu e-mail fica privado."
            : "Estamos preparando o cadastro online. Baixe sua proposta para compartilhar com a equipe. Nenhum dado será enviado automaticamente."}
        </p>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = Object.fromEntries(new FormData(form));
            if (!api) {
              const a = document.createElement("a");
              a.href = URL.createObjectURL(
                new Blob(
                  [
                    [
                      "Proposta para o Flynow",
                      data.name,
                      data.city,
                      data.category,
                      data.description,
                      data.email,
                    ].join("\n"),
                  ],
                  { type: "text/plain;charset=utf-8" },
                ),
              );
              a.download = "proposta-flynow.txt";
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 5000);
              message(
                "Proposta gerada. O arquivo contém seu e-mail de contato.",
              );
              return;
            }
            lock(true);
            try {
              const r = await fetch(api, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
              });
              if (r.status !== 201) throw Error();
              form.reset();
              message("Cadastro enviado para revisão.");
            } catch {
              message(
                "Não foi possível enviar. Confira os dados e tente novamente mais tarde.",
              );
            } finally {
              lock(false);
            }
          }}
        >
          <label>
            Nome do negócio
            <input name="name" required maxLength={80} pattern=".*\S.*" />
          </label>
          <label>
            Cidade
            <select name="city">
              {places.map((c) => (
                <option key={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
          <label>
            Categoria
            <select name="category">
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Descrição pública
            <textarea required name="description" maxLength={300} />
          </label>
          <label>
            E-mail para contato
            <input required name="email" type="email" maxLength={254} />
          </label>
          <button disabled={busy} className="blue">
            {api ? "Enviar para revisão" : "Baixar proposta"}
          </button>
          <p role="status">{status}</p>
        </form>
      </dialog>
    </section>
  );
}

export function Stops({ id }: { id: string }) {
  const city = places.find((c) => c.id === id);
  if (!city) return null;
  return (
    <section>
      <h3>Paradas sugeridas</h3>
      {city.stops.map((s) => (
        <a
          className="stop"
          key={s}
          href={
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(s + ", " + city.name + ", RJ")
          }
          target="_blank"
          rel="noreferrer"
        >
          <MapPin />
          {s} ↗
        </a>
      ))}
      <p>
        Foto recortada de{" "}
        <a href={city.source} target="_blank" rel="noreferrer">
          {city.author}
        </a>{" "}
        ·{" "}
        <a href={"https://creativecommons.org/licenses/" + city.license + "/"}>
          CC {city.license.toUpperCase().replace("/", " ")}
        </a>
      </p>
    </section>
  );
}
