const catalog = [
  [
    "Bistrô das Ondas",
    "Pousada Canto de Itaúna",
    "Aula de surfe",
    "Feira de arte na praça",
  ],
  [
    "Mesa da Enseada",
    "Vila das Conchas",
    "Passeio de barco",
    "Festival do pescador",
  ],
  ["Cozinha da Orla", "Casa da Brisa", "Remada de caiaque", "Cinema na praia"],
  [
    "Cantina do Canal",
    "Varanda da Passagem",
    "Passeio de bicicleta",
    "Feira de artesanato",
  ],
  [
    "Sabores da Lagoa",
    "Refúgio da Pontinha",
    "Aula de vela",
    "Encontro de gastronomia",
  ],
  [
    "Bistrô do Poente",
    "Pousada da Pitória",
    "Stand up paddle",
    "Mostra de cultura local",
  ],
];
export function offers(id: string) {
  return (
    catalog[Number(id)]?.map((name, i) => ({
      name,
      price: [55, 220, 85, 20][i],
    })) || []
  );
}
