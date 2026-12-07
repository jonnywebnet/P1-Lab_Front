import {offers} from "./catalog";
import { useState } from "react";
import {
  Utensils,
  BedDouble,
  CalendarDays,
  Waves,
  Check,
  Plus,
} from "lucide-react";
const categories = ["Onde comer", "Hospedagem", "Atividades", "Eventos"];
const icons = [Utensils, BedDouble, Waves, CalendarDays];
export function Offers({
  id,
  chosen,
  change,
}: {
  id: string;
  chosen: string[];
  change: (next: string[]) => void;
}) {
  const [active, pick] = useState(0);
  const { name, price } = offers(id)[active];
  const selected = chosen.includes(name);
  return (
    <section className="offers">
      <h2>Mais na cidade</h2>
      <p>Simulação com nomes e preços fictícios. Sem reservas ou vendas.</p>
      <div className="choices">
        {categories.map((c, i) => {
          const Icon = icons[i];
          return (
            <button key={c} aria-pressed={i === active} onClick={() => pick(i)}>
              <Icon />
              {c}
            </button>
          );
        })}
      </div>
      <div className="offer">
        <b>
          {active < 2
            ? "Destaque patrocinado · Exemplo"
            : "Exemplo de programação"}
        </b>
        <h3>{name}</h3>
        <p>
          {
            [
              "Prato principal e bebida",
              "Quarto duplo com café da manhã",
              "Experiência guiada em grupo",
              "Entrada individual",
            ][active]
          }{" "}
          · R$ {price} {active === 1 ? "por diária" : "por pessoa"}
        </p>
        <button
          aria-pressed={selected}
          onClick={() =>
            change(
              selected ? chosen.filter((x) => x !== name) : [...chosen, name],
            )
          }
        >
          {selected ? <Check /> : <Plus />}
          {selected ? "Remover do orçamento" : "Incluir no orçamento"}
        </button>
      </div>
    </section>
  );
}
