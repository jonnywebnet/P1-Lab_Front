# Guia da Região dos Lagos • beta 0.1

React, TypeScript e Vite. Dentro de flynow, use Node 24 e execute:

```sh
npm ci
npm run dev
```

Para validar e simular produção:

```sh
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4174
```

O build roda npm run validate e tsc antes do Vite. Com o preview aberto, em outro terminal, instale Playwright em um ambiente Python separado e rode o teste a partir de flynow:

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

CHROMIUM aceita um caminho alternativo para o executável. O teste intercepta tiles para simular falha, não exige serviço de mapas, segredo nem Django. O teste de expiração usa o evento de dezembro de 2026. Atualize os casos de regressão junto a mudanças no catálogo.

## Publicar conteúdo

1. Para uma cidade, adicione a src/data/cities.json um id permanente sem acentos, nome, resumo, source HTTPS e verifiedAt AAAA-MM-DD. Crie src/data/places/ID.json com ao menos uma ficha. Mantenha Saquarema na primeira posição da grade. Se houver foto, guarde WebP autorizado em public e inclua src, author, license e source no objeto cover. O validador aceita CC BY e BY-SA nas versões indicadas. Sem imagem, omita cover.
2. Para um lugar, copie uma ficha da cidade. Mantenha id no formato cidade/slug e nunca recalcule IDs por mudança de nome. Use category de src/data/categories.json, name, summary autoral, sources com URLs públicas e verifiedAt. Omita dados incertos. coords é [latitude,longitude] do próprio atrativo. Documente a origem. Teste busca, rota e ficha. Para uma nova categoria, inclua também seu ícone em App.tsx.
3. Eventos ficam em src/data/events.json. Inclua id, city, name, venue, start, end, status (programado ou cancelado), source oficial e verifiedAt. Datas ISO inclusivas em São Paulo. Registros cancelados e encerrados saem da lista. Não reutilize a edição anterior para afirmar uma data futura.
4. Receba propostas JSON pelo canal combinado. Verifique a fonte e a titularidade de mídia antes de transcrever somente informações públicas. Não faça commit dos arquivos de colaboradores. O formulário não envia dados. Rode validação, lint, build, smoke e revise o diff antes do PR.

## Operação

- Favoritos, anotações, roteiros e rascunhos usam flynow-v2. O primeiro salvamento copia dados regionais de flynow-v1 e viagens livres. O original é preservado, favoritos externos ficam só na versão anterior. As chaves permanecem fixas para evitar perda ao trocar a marca. Não há sincronização entre dispositivos, origens ou abas concorrentes.
- Edite src/config/brand.ts e public/flight-icon.svg para nome, ícone e metadados gerais. Deploy estático com raiz flynow, saída dist e fallback vercel.json. Revise /cidades/saquarema/teatro-municipal-mario-lago com refresh. A beta usa noindex. robots permite a leitura da diretiva. Sem sitemap público até definir a origem canônica. Metadados por rota dependem de JavaScript, compartilhamentos por robôs podem exibir apenas o título geral.
- [Política de tiles](https://operations.osmfoundation.org/policies/tiles/). Leaflet carrega por clique em MapView.tsx. Preserve atribuição, Referer e cache HTTP normal. Sem prefetch nem download offline. Para crescer, contratar ou hospedar provedor compatível após autorização, sem contar com SLA público. [Rotas externas](https://developers.google.com/maps/documentation/urls/get-started) usam nome, endereço quando disponível e município. O serviço externo resolve o destino. Confirme o ponto e os acessos antes de partir.
- Não há variáveis obrigatórias, telemetria própria, previsão embutida, PWA, câmeras ou Street View incorporado. Consulte Work/pesquisa/midia.md. Não inclua chaves em commits. O contrato futuro do Django está em Work/03-arquitetura.md na raiz. A API partners antiga não é chamada.

## Histórias e navegação

A página /cidades/saquarema abre a história da cidade. Os atalhos usam ?tema=turismo, restaurantes, hospedagem, agenda e servicos. Vida noturna fica em ?tema=noite, acessível por Restaurantes onde houver registros. Mapa usa /mapa?cidade=saquarema. A aba ativa restringe os resultados, inclusive ao limpar a busca. Em cada ficha, o visitante pode voltar ao tema ou ao município. Rotas, contatos e referências externas ficam em seções recolhidas.

Journey.tsx usa os textos de chapters.ts e duas referências por nome de lugar. Para cada cidade, inclua o título de abertura e dois conjuntos de subtítulo, parágrafo e nome exato da ficha local. O teste smoke verifica esses vínculos. A agenda usa somente eventos programados e não encerrados do catálogo. O carrossel avança em oito segundos, aceita gesto horizontal, pausa e setas. Movimento reduzido inicia com rotação desligada.

As capas documentais usam os créditos de cities.json. Os 25 WebP em public/temas são ilustrações geradas por IA. Aparecem identificadas e podem se repetir. Não comprovam cardápio, comodidades ou paisagem específica. O componente Mast.tsx centraliza essa identificação. A seleção por tema está em App.tsx. Substitua por fotos locais apenas com autorização e crédito documentados.

## Apresentação editorial

A folha src/coast.css complementa journey.css. A cor secundária é definida por data-city. A capa mantém a foto do catálogo e os identificadores das ilustrações. Os cartões de experiências abrem os filtros existentes de praias, restaurantes e cultura. O desenho costeiro do rodapé está no SVG local public/coast.svg.

Até 760 px, a navegação principal fica na base da tela. O cabeçalho sobre a capa ganha fundo branco após rolagem. A transição entre a grade e a capa usa View Transitions quando disponível. Efeitos ligados à rolagem dependem do suporte a animation-timeline. Sem essas APIs, as páginas continuam acessíveis. A preferência de movimento reduzido desliga transições e animações. Ao alterar estilos, confira a grade, a capa, os atalhos, a rolagem horizontal das experiências e o retorno pelo navegador.
