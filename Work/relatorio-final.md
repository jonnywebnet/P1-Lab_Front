# Guia regional • entrega de 16/12/2026

[Branch feat/tourism-beta](https://github.com/jonnywebnet/P1-Lab_Front/tree/feat/tourism-beta) · [PR 1 e estado da integração](https://github.com/jonnywebnet/P1-Lab_Front/pull/1) · [Verificação Vercel do código 146c610](https://vercel.com/jonnyweb1/flynow/HCtFmowU4xt5rgtPBBvEHe5VtuzK)

O ponto de partida foi a main remota ca001861972523152ede2d0c18821b80472ccde1. Cada etapa foi publicada por commit e avanço normal da referência pela API do GitHub. As mensagens de desenvolvimento solicitaram pular previews. A decisão sobre o merge segue a autorização condicional posterior do proprietário. Consulte o PR para o estado atual. Não houve intervenção no PC, no domínio ou nas configurações de produção.

## Produto

O visitante pode escolher município, pesquisar sem acentos, filtrar por interesse, consultar fontes, abrir rotas, favoritar cidades e locais, explorar marcadores e criar roteiro diário reordenável com notas e exportação. As fichas podem ser compartilhadas pela URL. Sugestões e correções têm rascunho local, JSON, cópia e compartilhamento nativo quando disponível. O fluxo não envia dados sozinho. O backend Django permanece preservado e independente. Ver [arquitetura](03-arquitetura.md) e [manual](../flynow/README.md).

## Cobertura

| Município | Praias e lagoas | Cultura | Natureza | Gastronomia | Noite | Hospedagem | Comércio | Esportes e lazer | Serviços | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Saquarema |10|6|2|9|2|4|1|5|2|41|
| Araruama |6|2|1|1|0|2|1|2|1|16|
| Iguaba Grande |1|2|3|2|0|1|0|3|0|12|
| São Pedro da Aldeia |5|4|0|3|0|1|1|1|0|15|
| Cabo Frio |6|4|4|3|2|1|1|0|1|22|
| Arraial do Cabo |7|2|1|2|0|2|0|1|0|15|
| Armação dos Búzios |12|3|1|3|1|1|0|0|1|22|
| Total |47|23|12|23|5|12|4|12|5|143|

Uma categoria principal por local, incluindo áreas de passeio e polos gastronômicos. Zero significa ausência de ficha nesta categoria. As sete cidades são uma seleção da [Costa do Sol](https://www.turismo.rj.gov.br/regioes/costa-do-sol/). Um evento separado confirmado na data da pesquisa, [Natal de Luz](https://apaixonese.saquarema.rj.gov.br/eventos/dezembro?evento=8c963ca1-ee4f-4c3d-8035-94ce9afdc44f), nas praças do Centro de Saquarema, de 1 a 31/12/2026. Sem agenda local confirmada nas demais cidades, com encaminhamento à [agenda estadual](https://www.turismo.rj.gov.br/agenda/).

46 URLs distintas no campo sources dos [inventários](../flynow/src/data/places), incluindo Turismo RJ, prefeituras, [Cultura](https://www.saquarema.rj.gov.br/cultura/) e [Turismo de Saquarema](https://www.saquarema.rj.gov.br/turismo/), CBV, estabelecimentos, 1001, Melhores Destinos e Mapcarta. Seis capas WebP do Commons com autor, licença e original em [cities.json](../flynow/src/data/cities.json). Sem foto licenciada específica, usam-se ícones e ilustração. Revisão documental sem vistoria ou confirmação telefônica. Alguns sites restringiram consultas automatizadas ou tiveram indisponibilidade intermitente. Confirme funcionamento e condições diretamente antes de viajar.

## Evidência técnica

- Node 24, npm ci com integridade do lockfile. O proxy local exigiu relaxar a validação TLS apenas nas chamadas de instalação e leitura, sem alteração do projeto. npm run lint e npm run build aprovados, incluindo validação dos dados e TypeScript. JS principal 91,06 kB gzip, Leaflet 43,37 kB gzip após clique.
- npm run dev e preview local. Playwright Chromium em 360, 390, 430, 768 e 1366 px, home, sete municípios com refresh, mapa, agenda, favoritos, roteiro, colaboração, detalhe e exploração sem transbordamento horizontal. 143 fichas abertas por URL, nomes, fontes e destinos nos links conferidos. Busca teatro/Mario Lago/Mário Lago, filtros de alimentação, hospedagem e cultura, limpeza, retorno e 404 aprovados.
- Migração v1, recarga, notas, reordenação, remoção, downloads JSON, geração de proposta sem conexão após carregamento, armazenamento bloqueado e inválido, imagem ausente e expiração em janeiro de 2027 passaram. Teste Django em ambiente Python isolado, python manage.py test, 1 aprovado e banco temporário destruído.
- Oito marcadores, ao menos um por cidade. Seleção por teclado e abertura da ficha aprovadas com tiles bloqueados. Em ensaio separado no Chromium móvel via proxy, seis tiles carregados com HTTP 200. Demais 135 locais usam busca textual qualificada por município. O teste não garante o resultado de cada trajeto de terceiros.
- axe-core em 360 px sem violações detectadas em nove telas após corrigir a hierarquia da agenda. Não substitui testes com leitores de tela, Safari ou aparelhos físicos. Sem auditoria de redes móveis reais. Não houve reserva, envio a terceiros ou teste do compartilhamento em aparelho nativo.

## Próxima rodada

Sem bloqueadores funcionais identificados nos ensaios. Nove temas de acesso em Saquarema e o Museu Arqueológico de Araruama seguem em [pendências](pesquisa/pendencias.md). Priorizar coordenadas, acessibilidade, atualização comercial, agenda e vida noturna nas quatro cidades sem cobertura noturna. [Mídia e câmeras por cidade](pesquisa/midia.md). Sem players, PWA ou Street View incorporado. Previsão por link do INMET e rotas pelo Google Maps. Proprietário decide nome, contato público, permissões de câmeras, eventual chave restrita e indexação pública.

Para convidar amigos, confirme o endereço do deploy e teste o acesso direto à cidade em janela anônima. Compartilhe a URL da ficha e combine como receber o JSON de “Sugerir correção” ou “Colaborar”. Revise a fonte e transcreva somente dados públicos em src/data/places, rode os testes e publique por PR. Para integrar Django depois, implemente primeiro leituras equivalentes ao serviço local e mantenha a moderação separada.

No PC, confira git status e git diff antes de atualizar. Preserve o trabalho em branch própria com um commit apenas dos arquivos desejados. Faça git fetch origin e compare essa branch com origin/main. Para trazer mudanças locais selecionadas, parta de uma nova branch da main atualizada e aplique apenas os commits relevantes, resolvendo diferenças e testando. Não use reset destrutivo.

## Restauração visual
A partir de 8f65e99, a interface retomou a abertura original com flight.svg, o cabeçalho, os cartões de cidades e o azul de ca00186. Os atalhos regionais levam às funcionalidades da beta. As páginas individuais preservam os links compartilháveis. A validação de regressão cobre a ilustração, a grade de sete municípios, o acesso a Minhas viagens e a falha da imagem do primeiro cartão.
