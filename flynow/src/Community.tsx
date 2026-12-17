import Mast from "./Mast";
import { useState } from "react";
import {
  categories,
  getCity,
  getPlace,
  listCities,
  listPlaces,
  listEvents,
  today,
  type City,
} from "./services/catalog";
import { download, type Store } from "./services/storage";
const cities = listCities();
export function Agenda({ city }: { city?: City }) {
  const [where, select] = useState(city?.id || "");
  const [date, change] = useState("");
  const events = listEvents(where, date);
  return (
    <section>
      {!city && <Mast title="Agenda regional" picture={4} />}
      <div className="row">
        {!city && (
          <label>
            Cidade
            <select value={where} onChange={(e) => select(e.target.value)}>
              <option value="">Toda a região</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          Data do passeio
          <input
            min={today()}
            type="date"
            value={date}
            onChange={(e) => change(e.target.value)}
          />
        </label>
        <button className="plain" onClick={() => change("")}>
          Todas as datas
        </button>
      </div>
      {events.map((e) => (
        <article key={e.id}>
          <h2>{e.name}</h2>
          <p>
            {e.venue} · {getCity(e.city)?.name} · {e.status}
          </p>
          {e.start.split("-").reverse().join("/")} a{" "}
          {e.end.split("-").reverse().join("/")} ·{" "}
          <a href={"/cidades/" + e.city}>Conhecer {getCity(e.city)?.name}</a>
          <details>
            <summary>Fonte do evento</summary>
            <a target="_blank" rel="noreferrer" href={e.source}>
              Programação oficial ↗
            </a>
          </details>
        </article>
      ))}
      {!events.length && (
        <p>Não há eventos confirmados no guia para esta seleção.</p>
      )}
      {city && <a href="/agenda">Ver agenda regional →</a>}
    </section>
  );
}
export function Services({ city }: { city: City }) {
  return (
    <>
      <details className="panel">
        <summary>Chegada, transporte e previsão</summary>
        {listPlaces()
          .filter(
            (place) =>
              place.category === "s" && place.id.startsWith(city.id + "/"),
          )
          .map((place) => (
            <p key={place.id}>
              <a href={"/cidades/" + place.id}>{place.name}</a> ·{" "}
              {place.summary}
            </p>
          ))}
        {city.id === "arraial-do-cabo" && (
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.autoviacao1001.com.br/passagem-de-onibus-arraial-do-cabo"
          >
            Ônibus para Arraial do Cabo ↗
          </a>
        )}
        {city.id === "iguaba-grande" && (
          <p>
            Na RJ-106, confira a parada mais próxima da sua hospedagem antes de
            desembarcar na região da lagoa.
          </p>
        )}
        {city.id === "sao-pedro-da-aldeia" && (
          <p>
            Para ficar na Praia do Sudoeste, planeje também o deslocamento entre
            o Centro e a orla.
          </p>
        )}

        <p>
          Vem de outro estado? De ônibus, pesquise a cidade de desembarque e a
          volta antes de reservar. Confira as conexões locais com a operadora.
          De carro, compare a rota atual com o corredor da RJ-124 (ViaLagos) e
          verifique os pedágios.
        </p>
        <div className="row">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.autoviacao1001.com.br/"
          >
            Ônibus rodoviários ↗
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.salineira.com.br/linhas-e-horarios"
          >
            Linhas regionais ↗
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://rodovias.motiva.com.br/vialagos/"
          >
            ViaLagos ↗
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://tempo.inmet.gov.br/"
          >
            Previsão no INMET ↗
          </a>
        </div>
        {city.id === "saquarema" && (
          <p>
            Para seguir ao Centro, use a Rua Barão de Saquarema, 451, como
            referência do{" "}
            <a href="/cidades/saquarema/centro-de-atendimento-ao-turista">
              atendimento ao turista
            </a>
            . Veja também o{" "}
            <a
              target="_blank"
              rel="noreferrer"
              href="https://apaixonese.saquarema.rj.gov.br/"
            >
              portal municipal ↗
            </a>
            .
          </p>
        )}
      </details>
    </>
  );
}
export function Community({ s }: { s: Store }) {
  const p = getPlace(new URLSearchParams(location.search).get("local") || "");
  const key = p?.id || "novo";
  const fields = s.drafts[key] ?? {
    nome: p?.name || "",
    cidade: p?.id.split("/")[0] || "",
    categoria: p?.category || "",
    referencia: p?.address || p?.area || "",
    descricao: p?.summary || "",
  };
  const [result, set] = useState("");
  const [message, say] = useState("");
  function field(name: string) {
    return {
      name,
      value: fields[name] || "",
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
      ) => {
        s.save({
          drafts: { ...s.drafts, [key]: { ...fields, [name]: e.target.value } },
        });
        set("");
        say("");
      },
    };
  }
  return (
    <section className="detail">
      <Mast
        title={p ? "Corrigir informação" : "Sugerir um lugar"}
        picture={8}
      />
      <p>
        O rascunho fica neste navegador. Gere o arquivo e encaminhe ao
        responsável pelo canal combinado. Nada é enviado ou publicado
        automaticamente.
      </p>
      <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault();
          if (
            [
              "nome",
              "cidade",
              "categoria",
              "referencia",
              "descricao",
              "fonte",
            ].some((k) => !fields[k]?.trim())
          ) {
            say("Preencha os campos obrigatórios.");
            return;
          }
          if (fields.foto && !fields.autoria?.trim()) {
            say("Indique autoria e autorização da foto.");
            return;
          }
          set(
            JSON.stringify(
              { tipo: p ? "correcao" : "sugestao", local: p?.id, ...fields },
              null,
              2,
            ),
          );
          say("Proposta pronta para encaminhar.");
        }}
      >
        <label>
          Nome do lugar
          <input required maxLength={120} {...field("nome")} />
        </label>
        <div className="row">
          <label>
            Cidade
            <select required {...field("cidade")}>
              <option value="">Selecionar</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Categoria
            <select required {...field("categoria")}>
              <option value="">Selecionar</option>
              {Object.entries(categories).map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Endereço ou referência
          <input required maxLength={250} {...field("referencia")} />
        </label>
        <label>
          Descrição atualizada
          <textarea required maxLength={800} {...field("descricao")} />
        </label>
        <label>
          Fonte pública (https://)
          <input type="url" required pattern="https://.+" {...field("fonte")} />
        </label>
        <label>
          Observação opcional
          <textarea maxLength={500} {...field("observacao")} />
        </label>
        <label>
          Link de foto opcional (https://)
          <input type="url" pattern="https://.+" {...field("foto")} />
        </label>
        <label>
          Autoria e autorização se indicar foto
          <input maxLength={200} {...field("autoria")} />
        </label>
        <label>
          Seu nome ou contato opcional (incluído no arquivo compartilhado)
          <input maxLength={150} {...field("contato")} />
        </label>
        <p>Não inclua documentos, dados sensíveis ou fotos pessoais.</p>
        <div className="row">
          <button>Gerar proposta</button>
          <button
            className="plain"
            type="button"
            onClick={() => {
              const drafts = { ...s.drafts };
              delete drafts[key];
              s.save({ drafts });
              set("");
              say("Rascunho removido desta tela.");
            }}
          >
            Limpar rascunho
          </button>
        </div>
      </form>
      <p role="status">{message}</p>
      {result && (
        <>
          <label>
            Proposta JSON
            <textarea readOnly value={result} />
          </label>
          <div className="row">
            <button onClick={() => download("proposta", JSON.parse(result))}>
              Baixar JSON
            </button>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(result);
                  say("Copiado. Encaminhe pelo canal combinado.");
                } catch {
                  say("Selecione e copie o texto manualmente.");
                }
              }}
            >
              Copiar
            </button>
            {typeof navigator.share === "function" && (
              <button
                onClick={async () => {
                  try {
                    await navigator.share({ text: result });
                  } catch {
                    say("Compartilhamento não concluído.");
                  }
                }}
              >
                Compartilhar
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
