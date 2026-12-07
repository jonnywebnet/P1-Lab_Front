# Flynow

Projeto de Laboratório de Programação Front-End em React, TypeScript e Vite.

Dentro de flynow, execute `npm ci` e `npm run dev`. Valide com `npm run lint` e `npm run build`. A saída de produção fica em dist.

A busca ignora acentos e consulta seis cidades da Região dos Lagos e seis outros destinos por cidade, país ou atração. Cada card abre uma página interna, por exemplo `/#/cidade/saquarema`. As atrações e as ofertas de exemplo são dados de demonstração em src/guide.ts e src/Offers.tsx. As imagens são locais e o mapa externo é opcional.

Favoritos e viagens ficam no localStorage do navegador (flynow-v1). Limpar os dados do site apaga os planos. Não há cadastro, sincronização ou reserva comercial.

## Imagens

- [Salvadorpelourinho.jpg, Andrevruas](https://commons.wikimedia.org/wiki/File:Salvadorpelourinho.jpg), redimensionada e comprimida, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- Unsplash: [Paris](https://images.unsplash.com/photo-1502602898657-3e91760cbb34), [Rio](https://images.unsplash.com/photo-1483729558449-99ef09a8c325), [Roma](https://images.unsplash.com/photo-1552832230-c0197dd311b5), [Tóquio](https://images.unsplash.com/photo-1540959733332-eab4deabeeaf), [Porto](https://images.unsplash.com/photo-1555881400-74d7acaacd8b).

## Região dos Lagos

Os dados e créditos das fotos ficam em src/places.ts e nos detalhes de cada cidade. As fotos da região foram recortadas e convertidas para WebP, mantendo as respectivas licenças Creative Commons. Referência de turismo: https://www.turismo.rj.gov.br/

Sem VITE_PARTNERS_API, a proposta é um arquivo local. Para receber pedidos, publique o backend e encaminhe /api/partners/ ao Django na mesma origem. Defina VITE_PARTNERS_API=/api/partners/ e refaça o build. Para desenvolvimento, use o proxy do Vite.
