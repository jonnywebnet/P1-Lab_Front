# WORK — Guia turístico regional | Beta pública 0.1

**Instruções de execução para o agente ChatGPT Work**
**Projeto:** guia turístico regional, atualmente denominado FlyNow (nome provisório)
**Repositório:** https://github.com/jonnywebnet/P1-Lab_Front
**Deploy conhecido:** https://flynow-delta.vercel.app/
**Referência temporal do briefing:** 16/12/2026
**Prioridade:** Saquarema, RJ, com cobertura inicial da Região dos Lagos
**Entrega:** código funcional, pesquisado, documentado, testado e publicado em branch de desenvolvimento, pronto para revisão antes da beta pública.

---

## 1. Missão e autonomia

Atue como pesquisador de turismo, engenheiro de software, designer de produto e responsável por qualidade. Não entregue somente uma proposta, um relatório ou um protótipo: implemente as funcionalidades no repositório, dentro das permissões e ferramentas disponíveis, e produza evidências de validação. Pesquise os dados reais antes de cadastrá-los.

O objetivo é permitir que uma pessoa que nunca visitou a Região dos Lagos — por exemplo, alguém vindo de Minas Gerais ou São Paulo para passar um feriado — consiga escolher sua cidade de destino, descobrir onde dormir, comer, passear, aproveitar a noite e conhecer a cultura local, além de se orientar geograficamente e planejar sua estadia.

O projeto deixará de ser um trabalho acadêmico e será uma plataforma independente. Seu nome definitivo será escolhido posteriormente pelo proprietário. Preserve FlyNow temporariamente para não bloquear a execução; centralize nome, textos de marca, favicon e metadados para facilitar a futura troca. Não renomeie o repositório, o domínio ou os projetos na Vercel nesta execução.

O proprietário possui alterações não sincronizadas em seu computador. Ignore-as nesta rodada: trabalhe exclusivamente com o estado remoto, sem pressupor o conteúdo local. Não modifique nem sobrescreva a `main`.

### Princípios obrigatórios

- Simplicidade, clareza, utilidade, credibilidade e desempenho mobile-first. A aparência deve ser séria e acolhedora, de guia de turismo, não de companhia aérea, site cinematográfico ou interface futurista.
- Evolua o produto existente; evite reconstrução total sem justificativa técnica.
- Não utilize banco de dados nesta beta, nem exija backend em execução para o visitante usar as funcionalidades essenciais.
- Não exija contas, autenticação, pagamentos, assinaturas, reservas próprias, anúncios pagos ou IA generativa em produção.
- Não invente locais, endereços, preços, avaliações, horários, eventos, fotos ou integrações. Não use conteúdo fictício em produção.
- Não crie botões sem função, falsos indicadores de sucesso, clima inventado, câmeras simuladas ou páginas vazias disfarçadas de prontas.
- Tome decisões reversíveis de implementação com autonomia. Registre decisões e bloqueios. Não interrompa toda a execução por falta de chave de API, fonte de uma câmera ou detalhe opcional. Não efetue despesas, cadastros em serviços, alterações de DNS, deploy de produção ou merge sem autorização.

## 2. Estado remoto conhecido — confirmar antes de editar

A inspeção inicial de 16/12/2026 encontrou a seguinte estrutura na `main` (não é uma auditoria de execução):

- `flynow/`: React, TypeScript, Vite; `src/App.tsx`, `src/Regional.tsx`, `src/places.ts`, `src/services/api.ts`, `src/index.css`.
- O catálogo atual representa seis cidades regionais: Saquarema, Arraial do Cabo, Armação dos Búzios, Cabo Frio, Araruama e São Pedro da Aldeia. Cada cidade tem poucos pontos cadastrados como texto, não como entidades completas.
- Existem destinos internacionais e nacionais externos à região no `App.tsx`, como Paris, Roma e Tóquio, remanescentes da proposta anterior.
- Há busca com normalização de acentos, favoritos e viagens armazenados em `localStorage` (`flynow-v1`), diálogos de detalhes e consulta de resumos da Wikipédia.
- `Regional.tsx` possui diretório comercial dependente de `VITE_PARTNERS_API`. Sem API, o cadastro gera arquivo de proposta; não envia dados. O catálogo comercial pode ficar vazio.
- `backend/`: projeto Django `tourism`, app `partners`, modelos, views, testes, migração e documentação. O README descreve SQLite no desenvolvimento e PostgreSQL em produção; não ativar banco na beta.
- Existem imagens locais de cidades e referências de autoria/licença em `places.ts`.

Verifique o commit remoto, arquivos completos, branches, configuração de build, dependências, deploy e testes reais. Não trate esta lista como garantia de funcionamento. Registre o que está funcional, o que está incompleto e o que precisa ser preservado. Evite mover a pasta `flynow/` se isso afetar a Vercel.

## 3. Escopo territorial e prioridades

### Cobertura obrigatória inicial

Crie uma rota/página individual e catálogo real para cada uma das sete cidades abaixo:

| Município | Prioridade | Meta indicativa de registros verificados |
|---|---|---:|
| Saquarema | P0 — piloto principal | 40–60 |
| Araruama | P1 | 15–25 |
| Iguaba Grande | P1 | 10–15 |
| São Pedro da Aldeia | P1 | 15–25 |
| Cabo Frio | P1 | 20–30 |
| Arraial do Cabo | P1 | 15–25 |
| Armação dos Búzios | P1 | 20–30 |

As metas são de planejamento, não autorização para inventar dados ou preencher cotas com locais irrelevantes. Priorize qualidade e variedade. Se não atingir uma meta, documente a quantidade real, categorias cobertas e lacunas. Saquarema deve receber maior profundidade, inclusive bairros relevantes como Bacaxá, Itaúna, Barra Nova, Jaconé, Porto da Roça, Vilatur e Sampaio Corrêa, conforme pertinência e confirmação de cada local.

A região turística oficial Costa do Sol do Estado do RJ é mais ampla: inclui também Maricá, Rio das Ostras, Casimiro de Abreu, Macaé, Carapebus e Quissamã. Pesquise a nomenclatura e prepare a arquitetura para expansão; não declare que as sete cidades são todos os municípios da Costa do Sol. Se houver capacidade após completar o núcleo, amplie com páginas e registros verificados, sem comprometer a qualidade da beta. Não adicione destinos internacionais ao catálogo regional público.

Fonte oficial de escopo: https://www.turismo.rj.gov.br/regioes/costa-do-sol/

## 4. Pesquisa: trabalho editorial obrigatório

Realize pesquisa na web, cidade por cidade, e valide as fontes. Não dependa somente da Wikipédia. Use primeiro portais oficiais de turismo, prefeituras, secretarias de cultura, órgãos gestores, páginas oficiais de estabelecimentos e operadores; complemente com guias reputados, imprensa local e mapas quando seus termos permitirem o uso pretendido.

### 4.1 Categorias que devem existir

| Categoria | Exemplos do que pesquisar |
|---|---|
| Praias e lagoas | Praias urbanas, lagoas, orlas, acesso e características |
| Cultura e história | Museus, teatros, centros culturais, igrejas históricas, sítios arqueológicos, patrimônio |
| Natureza e passeios | Mirantes, parques, trilhas autorizadas, passeios de barco e atividades com operadores regulares |
| Gastronomia | Restaurantes conhecidos, gastronomia regional, cafés e opções familiares |
| Vida noturna | Pubs, bares, espaços de música ao vivo e lazer noturno com informação verificável |
| Hospedagem | Hotéis, pousadas e resorts reconhecidos, com contato/site oficial |
| Comércio e conveniência | Centros comerciais, mercados de referência, feiras e locais úteis ao visitante |
| Esportes e lazer | Surf, vôlei, atividades ao ar livre, espaços públicos de lazer |
| Eventos | Programação oficial futura, feiras, festivais, eventos esportivos e culturais |
| Serviços ao turista | Centros de informações turísticas, rodoviárias, transporte e informações úteis de chegada |

Não é uma lista de todas as lojas da cidade. Para negócios privados, faça seleção editorial de estabelecimentos populares, conhecidos, estabelecidos e úteis ao turista. Use sinais verificáveis de relevância, como presença em guias oficiais, menções independentes, histórico público e volume de avaliações quando legalmente reutilizável. Não trate presença em um único ranking pago como prova de popularidade. Não copie bases de plataformas proprietárias nem armazene avaliações de terceiros sem autorização. Não atribua patrocínio fictício. Atrativos culturais públicos merecem inclusão mesmo quando pouco conhecidos: a finalidade é descobrir também o patrimônio que os próprios moradores desconhecem.

### 4.2 Pistas iniciais de pesquisa em Saquarema

As páginas oficiais abaixo indicam atrativos culturais e naturais além das praias. Investigue individualmente cada um; confirme acesso atual, funcionamento e localização antes de publicar.

- Teatro Municipal Mário Lago (prioridade editorial: mostrar que há programação cultural na cidade).
- Templo do Rock, Igreja de Nossa Senhora de Nazaré, Sambaqui da Beirada.
- Museu do Surf, Museu de Conhecimentos Gerais e Museu do Vôlei/Centro de Desenvolvimento de Voleibol (confirmar denominação, condições de visita e se são instalações distintas).
- Praia de Itaúna, Lagoa de Saquarema, Mirante do Morro da Cruz.
- Lagoa Vermelha, Lagoa de Jacarepiá, Reserva de Vilatur, Horto Municipal de Sampaio Corrêa e Ruínas da Usina de Santa Luiza (confirmar regras de acesso; não incentivar invasão ou trilhas inseguras).
- Centro de Atendimento ao Turista, gastronomia, hospedagens e locais de lazer noturno reconhecidos.

Fontes iniciais verificadas como páginas disponíveis em 16/12/2026:

- Turismo municipal: https://www.saquarema.rj.gov.br/turismo/
- Cultura municipal: https://www.saquarema.rj.gov.br/cultura/
- Turismo estadual — Saquarema: https://www.turismo.rj.gov.br/cidades/saquarema/
- Novo portal e passaporte turístico municipal: https://www.saquarema.rj.gov.br/saquarema-inova-com-novo-site-e-passaporte-de-turismo/
- Cadastur: https://cadastur.turismo.gov.br/

**Contexto competitivo relevante:** a Prefeitura de Saquarema anunciou recentemente seu próprio portal turístico, com roteiro, serviços, calendário e condições de tempo/ondas. Localize o endereço oficial a partir da notícia, examine a cobertura e procure complementar a oferta com navegação integrada entre municípios, curadoria prática, favoritos, planejamento e colaboração. Não copie layout, textos ou base inteira; use o portal como fonte de pesquisa e encaminhamento. Não declare parceria ou endosso oficial.

### 4.3 Outras cidades: pistas para início, não catálogo pronto

- Araruama: orla da lagoa, Pontinha, Iguabinha, museu arqueológico e equipamentos culturais; verificar nomes e funcionamento.
- Iguaba Grande: orla, atrativos históricos, lazer da lagoa e serviços ao visitante; investigar fontes municipais.
- São Pedro da Aldeia: Praia do Sudoeste, Casa da Flor, Praia da Pitória, patrimônio histórico e cultura.
- Cabo Frio: Praia do Forte, Forte São Mateus, Bairro da Passagem, patrimônio, gastronomia e comércio.
- Arraial do Cabo: Prainha, Praia do Forno, Praia dos Anjos, passeios marítimos e museus; confirmar restrições, reservas e acessos.
- Armação dos Búzios: Geribá, Rua das Pedras, Orla Bardot, gastronomia, hospedagem, arte e vida noturna.

Pesquise também categorias sem exemplos acima e não limite as cidades ao roteiro de praias. As pistas são pontos de partida, não garantias de funcionamento nem autorização para publicar sem verificar.

### 4.4 Ficha e qualidade do dado

Para cada registro, confirme identidade e município. Registre pelo menos uma fonte confiável; procure confirmação adicional para endereço, coordenadas, contato, horário ou condição de acesso quando houver divergência. Não use o centro da cidade como coordenada fictícia de um local.

Campos mínimos: identificador estável, slug, nome oficial, cidade, categoria, descrição autoral curta, fontes e data da última verificação. Quando confirmados, inclua bairro, endereço, latitude/longitude, site oficial, telefone comercial público, horário, faixa de preço ou condição de gratuidade, acessibilidade, necessidade de reserva e dicas de visita. Campos desconhecidos devem ser omitidos ou marcados como não informados. Não confunda ausência de informação com gratuidade, acesso livre ou fechamento.

Registre divergências e itens pendentes em `Work/pesquisa/pendencias.md`, não no catálogo como fatos. Para eventos, exija fonte oficial ou do organizador, data completa, local e status, trate cancelamento e expiração; não transforme evento anual em evento confirmado para o próximo ano. Para feriados, use calendários oficiais e diferencie feriados nacionais, estaduais e municipais.

As descrições devem ser escritas com linguagem própria, curta e útil. Evite copiar textos de sites, avaliações ou material promocional. Registre direitos de mídia e fonte; use fotos próprias, domínio público, licenças compatíveis ou mídia explicitamente autorizada. Não baixe fotos de Google Maps, Instagram, sites de hotéis etc. sem direito de reutilização. Se não houver foto legítima, use fallback neutro da categoria, identificado como ilustrativo. Não use IA para fabricar foto de local real. Preserve atribuições de imagens existentes após verificar licenças.

## 5. Arquitetura: frontend funcional, backend preparado

Mantenha React + TypeScript + Vite, salvo justificativa técnica comprovada. Não mude framework, não adicione bibliotecas grandes sem necessidade. Utilize rotas navegáveis com URLs reais, compartilháveis e compatíveis com acesso direto e refresh no deploy Vercel. Verifique configuração de fallback SPA na raiz efetiva do build.

Estrutura indicativa dentro do frontend existente (adapte após auditoria):

```text
flynow/src/
  config/brand.ts
  types/tourism.ts
  data/
    cities.json
    categories.json
    places/
      saquarema.json
      araruama.json
      iguaba-grande.json
      sao-pedro-da-aldeia.json
      cabo-frio.json
      arraial-do-cabo.json
      armacao-dos-buzios.json
    events.json
    cameras.json
  services/
    tourismRepository.ts
    localTourismRepository.ts
    apiTourismRepository.ts  # contrato/esqueleto, não obrigatório em runtime
    storage.ts
    maps.ts
    weather.ts              # apenas se integração viável
  components/
  pages/
  hooks/
  utils/
```

### Modelo lógico proposto (ajustável)

```ts
interface Source { url: string; title: string; checkedAt: string }
interface Media { src: string; alt: string; author?: string; license?: string; sourceUrl?: string; illustrative?: boolean }
interface City { id: string; slug: string; name: string; state: 'RJ'; summary: string; sources: Source[]; cover?: Media; center?: { lat: number; lng: number } }
interface Place {
  id: string; slug: string; cityId: string; name: string; categoryId: string;
  tags: string[]; summary: string; description?: string; neighborhood?: string;
  address?: string; coordinates?: { lat: number; lng: number };
  website?: string; publicPhone?: string; publicWhatsApp?: string;
  hours?: string; priceInfo?: string; accessibility?: string; visitTips?: string[];
  media?: Media[]; sources: Source[]; verifiedAt: string;
}
```

Use IDs persistentes e independentes da ordem dos arrays; slug único dentro da cidade. Defina eventos, câmeras e sugestões como entidades separadas. Valide dados em build/teste: IDs duplicados, relacionamentos inexistentes, campos mínimos, URLs seguras, coordenadas válidas, metadados de licença e datas coerentes. Não remova registros antigos sem avaliar a migração dos favoritos. Preserve o que for possível e documente incompatibilidades; crie migração do `flynow-v1` se necessário.

A camada de serviço oferece `listCities`, `getCity`, `listPlaces`, `getPlace`, `searchPlaces`, `listEvents` etc. Componentes não devem depender de endpoints externos para carregar informações básicas. Use JSON versionado como fonte da verdade; o proprietário poderá acrescentar dados via arquivos e commits. Mantenha favoritos, viagens e rascunhos em armazenamento local, com falhas tratadas e explicação de que não sincronizam entre aparelhos.

Preserve e organize o backend Django existente. Documente os contratos HTTP futuros, entidades, paginação, filtros, validação, moderação e autenticação administrativa, preferindo integração incremental ao app `partners`. Não execute migrações em ambientes do usuário, não crie banco como requisito, não publique API nem admin e não invente credenciais. Não finja que os endpoints planejados já existem. Caso seja seguro, prepare contratos e testes unitários independentes de banco; caso contrário, documente a integração pendente. Não exponha dados pessoais ou segredos no bundle.

## 6. Funcionalidades obrigatórias da beta

### 6.1 Página inicial

Transforme a entrada em guia regional: título claro sobre a Região dos Lagos, busca em destaque, cidades principais, categorias de interesse, atalhos para Saquarema, opções para um feriado e acesso aos favoritos/roteiros. Mantenha foco geográfico; retire destinos internacionais do fluxo público (preserve histórico Git). Não pareça site de passagens aéreas. A navegação deve ser objetiva: explorar, cidades, mapa, meu roteiro, colaborar.

### 6.2 Uma página por cidade

Rotas sugeridas: `/cidades` e `/cidades/:cidadeSlug`. Cada município terá página própria, título e descrição local, foto legítima ou fallback, resumo para quem chega, atrações, onde comer, onde dormir, vida noturna, cultura, eventos, informações úteis e mapa/links de localização. Use abas, filtros ou seções acessíveis; evite interminável parede de cartões. Mostre estado vazio honesto quando uma categoria ainda não possui conteúdo.

Inclua orientações básicas de chegada a partir de outras regiões: meios de transporte, referências rodoviárias verificadas, terminais quando aplicável e links oficiais. Não invente distância, tarifa ou tempo de deslocamento; ofereça link para rota atual calculada por serviço de mapas. Se houver feriado, ajude a distinguir passeios próximos, atividades para dias de chuva e opções com necessidade de reserva, desde que verificáveis.

### 6.3 Um card para cada ponto e uma ficha de detalhes

Cada praia, museu, teatro, hotel, pousada, restaurante, pub ou outro local deve ter seu próprio card — não simplesmente uma linha de texto dentro do card da cidade. Cards reutilizáveis mostram nome, categoria, cidade/bairro, foto ou fallback, descrição curta, ação de detalhes, favoritar e localização quando disponível. Não invente notas, estrelas, preços ou selos.

Crie detalhes compartilháveis, por exemplo `/cidades/:cidadeSlug/:localSlug`. Mostre informações verificadas, galeria quando existir, fontes e última revisão, contato/site oficial, instruções de acesso, mapa/rota, Street View quando disponível e botão para sugerir correção. Evite campos vazios exibidos como se tivessem conteúdo. Teste retorno, links diretos e URL inexistente (página 404 útil).

### 6.4 Busca, filtros e mapa

Busca global por nome, categoria, bairro e cidade, insensível a acentos e caixa; filtro por cidade, categoria e termos úteis. Permita limpar filtros e retornar da ficha sem perder contexto. Nunca mostre resultado de outra cidade como se fosse da cidade atual.

Implemente mapa navegável com marcadores dos locais com coordenadas confirmadas, filtros e seleção que conecta marcador ao card/ficha. Uma solução leve é Leaflet ou equivalente com provedor de tiles autorizado para o volume previsto; confira política de uso, atribuição, limites e condições de produção. Não use servidores públicos de tiles como infraestrutura ilimitada, nem implemente download massivo/offline sem licença. Se mapa incorporado ficar indisponível, mantenha lista e links de localização utilizáveis.

Inclua "Como chegar" via URL oficial de mapas, inclusive para o ponto individual. Geolocalização do visitante é opcional, solicitada somente mediante ação explícita e sem transmissão/armazenamento desnecessário. Se negada, todo o restante continua funcionando. Não calcule trajetos ou distâncias rodoviárias fictícias. Documentação de Maps URLs: https://developers.google.com/maps/documentation/urls/get-started

### 6.5 Favoritos e meu roteiro

Aproveite as funcionalidades existentes. Permita salvar locais individuais, montar roteiro por dia, reorganizar/remover itens, guardar anotações e compartilhar/exportar um resumo em texto ou JSON, se viável. Não prometa otimização automática de deslocamentos; o roteiro é organização pessoal. Dados permanecem no navegador, com opção de exportação e aviso claro. Trate dados inválidos, falhas do localStorage e listas vazias.

### 6.6 Colaboração comunitária sem banco

Crie fluxo "Sugerir um lugar" e "Corrigir informação" acessível sem login, para o proprietário convidar amigos a contribuir durante o teste. Solicite nome, cidade, categoria, endereço/referência, descrição, fonte/link e observação opcional. Nome de colaborador/contato deve ser opcional e informado como dado compartilhado, não publicado automaticamente. Não solicite documentos, dados sensíveis, fotos pessoais ou geolocalização sem necessidade.

A submissão deve gerar uma sugestão estruturada para copiar, baixar em JSON/texto ou compartilhar pelo recurso nativo quando disponível. Se houver contato oficial configurado pelo proprietário, ofereça envio por WhatsApp ou e-mail mediante ação explícita. Não invente telefone ou e-mail. Se não houver contato, permita exportar e explique que o usuário precisa encaminhar ao responsável por um canal combinado. Não diga "enviado" se apenas salvou ou copiou. Não crie falsa fila de moderação compartilhada. O proprietário revisará e adicionará as informações via dados versionados. Para fotos, permita indicação de link e autoria/autorização; não prometa upload central sem armazenamento.

### 6.7 Agenda e serviços úteis

Crie seção de eventos por cidade e data com fontes e status. Eventos vencidos não aparecem como futuros. Na ausência de programação confirmada, ofereça link da agenda oficial e mensagem clara. Inclua opções de lazer em dias de chuva, onde encontrar informações ao turista, links úteis e orientações básicas de transporte quando existirem dados confiáveis. Não use emergência como atrativo comercial; se incluir telefones de emergência, verifique em fonte oficial e mantenha separados.

## 7. Integrações adicionais — condicionais, não bloqueiam a beta

### 7.1 Street View incorporado (desejável)

Investigue e, se tecnicamente viável dentro das permissões e sem custo assumido, implemente um componente reutilizável para visualizar Street View diretamente na ficha de locais. A Google Maps Embed API oferece modo `streetview` em iframe, condicionado à cobertura e a uma chave válida configurada pelo proprietário. Verifique requisitos atuais de conta, faturamento, limites, restrições de chave por domínio e termos; não crie conta ou chave nem assuma custos em nome do usuário.

Fontes técnicas oficiais:
- https://developers.google.com/maps/documentation/embed/embedding-map
- https://developers.google.com/maps/documentation/embed/get-api-key
- https://developers.google.com/maps/documentation/embed/quickstart

Use carregamento sob demanda e configuração por variável de ambiente, como `VITE_GOOGLE_MAPS_EMBED_KEY`, se a estratégia for aprovada e compatível. Chaves frontend são visíveis: nunca use credencial irrestrita ou segredo de servidor. Inclua `.env.example` sem chave real. Não extraia imagens do Street View nem tente contornar restrições de incorporação. Rotule como imagem panorâmica registrada anteriormente, não transmissão ao vivo. Se não houver chave, cobertura ou autorização, ofereça um link para visualizar no mapa externo, sem bloquear a entrega. Teste a interação quando for possível; caso não seja, declare integração não validada e mantenha fallback.

### 7.2 Câmeras públicas ao vivo (exploratória, totalmente opcional)

O proprietário gostaria de mostrar apenas a condição visual do tempo e da paisagem em cada cidade, caso exista transmissão pública legítima. Pesquise por município, preferindo webcams de praias/orlas, portais de turismo, operadores de surf e transmissões oficiais autorizadas. Não procure nem utilize feeds de vigilância, câmeras privadas, IPs expostos, sistemas de segurança, credenciais ou links obtidos por contorno de acesso. Não use reconhecimento de pessoas ou placas, gravação, rastreamento ou captura automatizada.

Pistas públicas encontradas em pesquisa inicial (não são confirmação de funcionamento, disponibilidade permanente ou direito de incorporação):
- Saquarema: https://maaxcam.com.br/camera/saquarema
- Índice regional de câmeras e condições: https://surfhoje.com/rio-de-janeiro
- O índice https://surfhoje.com/ menciona também Praia do Forte (Cabo Frio) e Pontal (Arraial do Cabo).

Verifique titular original da transmissão, localização, status, data/hora exibida, condições de uso, autorização de embed e privacidade. Só incorpore player oficial quando o provedor permitir; não capture/retransmita stream bruto, não remova atribuição, não faça scraping de feeds protegidos, não contorne CORS/CSP. Se o embed não for permitido, ofereça link externo para a página pública legítima, se apropriado. Se não encontrar fonte confiável, omita a seção ou informe "Câmera pública não disponível". Não use vídeo gravado, imagem antiga ou panorama como se fosse ao vivo.

Documente o resultado para cada cidade: fonte, titular, última verificação, possibilidade de embed, restrições e fallback. Carregue apenas após clique, sem autoplay; não afete desempenho do catálogo. Câmera é recurso visual complementar, não previsão meteorológica nem prova de segurança para banho.

### 7.3 Clima e condições (opcional, se viável)

Investigue fonte meteorológica/API com termos adequados ao uso pretendido, incluindo eventual comercialização futura, sem exigência de segredo em frontend. Mostre temperatura, condição e previsão de forma simples, por cidade, com fonte e horário de atualização. Trate indisponibilidade e dados desatualizados. Se não houver integração adequada, link para previsão oficial/reputada; não invente valores. Para mar, ondas e balneabilidade, use fontes próprias adequadas e diferencie previsão de boletim oficial. Não dê garantias de segurança.

### 7.4 PWA (desejável após funcionalidade principal)

Se compatível com o projeto, adicione manifesto, ícones próprios e instalação em dispositivos suportados. Não force instalação. Cacheie apenas recursos próprios e dados estáticos permitidos; não prometa mapas, câmeras, previsão ou conteúdo de terceiros offline. Teste atualização de cache e recuperação de erros. Caso seja inviável, a beta continua sendo site responsivo.

## 8. Design e experiência

- Priorize leitura em celular, toque confortável, contraste, foco visível, labels, navegação por teclado, redução de movimento, hierarquia clara e texto em português brasileiro.
- Visual turístico contemporâneo: fotos reais, cores naturais/coerentes, tipografia legível, espaços equilibrados. Não use estética de avião, neon, vidro em excesso, efeitos 3D, parallax pesado, splash obrigatório ou vídeo automático. Cards funcionais são necessários, não ornamentais.
- Evite layout que esconda cultura, gastronomia e hospedagem atrás de muitos cliques. Uma pessoa deve conseguir descobrir o Teatro Mário Lago por categoria, busca ou página de Saquarema.
- Otimize imagens em formatos modernos, `loading=lazy` fora da primeira dobra, dimensões explícitas, carregamento progressivo, divisão de código se útil, iframes sob demanda. Não dependa de rede de alta velocidade.
- SEO básico: títulos e descrições específicos por rota, URLs compartilháveis, metadados de redes sociais na medida suportada pela arquitetura, sitemap e robots coerentes com beta/produção. Não alegue SEO completo de SPA se não houver prerenderização/SSR; documente limitações. Não indexe preview de desenvolvimento intencionalmente.

## 9. Orquestração do trabalho e arquivos de execução

Crie uma pasta `Work/` na raiz do repositório, preservando arquivos existentes. Copie/adapte este briefing como `Work/work.md`. Faça a execução em etapas sequenciais, com checkpoints próprios; não espere troca manual de modelo entre etapas. Continue autonomamente enquanto houver acesso e trabalho seguro. Atualize `Work/status.md` a cada etapa com concluído, evidência, commit, próximo passo e impedimentos reais.

| Etapa | Trabalho e entregáveis | Checkpoint de saída |
|---|---|---|
| 1 — Auditoria | Ler código/configuração, mapear recursos, testar baseline, criar `Work/01-auditoria.md` e `Work/02-plano.md` | SHA remoto inicial, problemas reproduzidos, plano incremental e branch |
| 2 — Pesquisa | Criar `Work/pesquisa/` com inventário por cidade, fontes, verificação de mídia, lacunas e dados de câmeras opcionais | Catálogo curado, fontes vinculadas, nenhuma alegação inventada |
| 3 — Dados e estrutura | Tipos, JSON, validação, repositório local e contratos futuros Django; documentar `Work/03-arquitetura.md` | Aplicação carregando dados estáticos, sem API/banco obrigatório |
| 4 — Experiência principal | Rotas, páginas por cidade, cards e detalhes, busca, filtros, mapa/rotas, favoritos e roteiros | Fluxos principais executáveis no mobile e desktop |
| 5 — Comunidade e serviços | Sugestão/correção exportável, agenda, informações de chegada, comércio, hospedagem e cultura; opcionais viáveis | Nenhuma falsa submissão, links úteis e fallbacks |
| 6 — Qualidade e entrega | Revisar catálogo, executar testes, build, lint, smoke tests, acessibilidade, responsividade, documentação e relatório | Beta candidata em branch, PR para revisão se permitido, sem merge |

Pesquise e implemente em lotes por cidade para não perder progresso. Saquarema é a primeira fatia vertical completa; aplique os mesmos componentes às outras cidades sem duplicação. Se a pesquisa ficar extensa, entregue dados validados incrementalmente e indique lacunas. Não gaste toda a execução escrevendo planos sem implementar.

## 10. Fluxo Git e proteção do projeto

1. Confirme acesso e branch principal, registre SHA da base remota e crie `feat/regional-guide-beta` (ou nome equivalente disponível), sem alterar `main`.
2. Faça commits pequenos, descritivos, por etapa ou checkpoint; em trabalho longo, use checkpoints aproximadamente a cada 10–15 minutos quando o ambiente permitir. Identifique WIP quando ainda não validado. Faça pushes na branch de trabalho, não na `main`.
3. Evite disparar builds Vercel desnecessários em branches secundárias quando houver configuração já disponível e segura; não altere configurações de produção ou desligue proteção para conseguir isso. Um preview isolado pode ser útil, mas não é requisito. Não mexa em credenciais.
4. Não use force push, não apague branches, não reescreva histórico e não sobrescreva trabalho externo. Antes de integrar, verifique divergências do remoto. Não tente recuperar alterações locais do computador do usuário.
5. Ao final, abra PR para revisão se tiver permissão e condições; mantenha sem merge, pois o proprietário precisa comparar as alterações locais. Inclua resumo, testes, limitações, riscos e instruções de execução. Não renomeie a marca nem o repositório agora.
6. Se não houver acesso a shell, clone, navegador ou escrita GitHub, utilize as ferramentas reais disponíveis; não declare execução de comandos que não fez. Se não puder validar build, reporte e entregue o código/patch/branch realmente produzido. Se não puder escrever, entregue plano e alterações concretas em arquivos utilizáveis, identificando a limitação.

## 11. Testes e critérios de aceite

Execute os scripts reais encontrados no `package.json` (instalação reproduzível pelo lockfile, lint, typecheck/build e testes). Não invente resultado. Use automação de navegador se disponível; caso contrário, faça verificação manual possível e documente o restante. Priorize cenários de ponta a ponta.

- [ ] A home e as sete páginas de cidade abrem diretamente pela URL e após refresh, sem backend ou banco.
- [ ] Cada ponto publicado possui card individual e ficha navegável, cidade/categoria corretas e fonte registrada.
- [ ] Saquarema tem variedade de turismo além de praia, incluindo Teatro Mário Lago, cultura, hospedagem, gastronomia e lazer noturno quando verificados.
- [ ] As outras cidades têm conteúdo real e útil, com lacunas transparentes; Iguaba Grande foi incluída.
- [ ] Busca por "teatro", "Mario Lago" e "Mário Lago" retorna conteúdo relevante; filtros, limpeza e retorno funcionam.
- [ ] Uma pessoa consegue escolher cidade, consultar hospedagem, restaurante e atividade, abrir rota e salvar um roteiro.
- [ ] Mapa/links apontam para locais corretos; locais sem coordenadas não ganham marcadores fictícios.
- [ ] Favoritos e roteiros persistem após refresh, sem perda evitável dos dados legados.
- [ ] Sugestão/correção funciona por exportação/cópia/compartilhamento, sem mensagem enganosa ou envio automático.
- [ ] Agenda não exibe evento expirado como futuro; links oficiais funcionam conforme verificação possível.
- [ ] Sem fotos sem licença conhecida, informações inventadas, chaves expostas, endpoints obrigatórios ou dados privados no JSON.
- [ ] Fallbacks de mapa, Street View, câmera, clima e imagem não travam a navegação.
- [ ] Testar celular em 360–430 px, tablet e desktop; sem rolagem horizontal indevida; menus, diálogos e navegação por teclado utilizáveis.
- [ ] Testar rede lenta/offline quando pertinente e falhas de API externa, armazenamento desativado, busca vazia e rota inválida.
- [ ] Build/lint/testes executados com resultados documentados; problemas críticos corrigidos ou explicitamente classificados como bloqueadores.
- [ ] `README.md` ou README do frontend atualizado: iniciar, construir, adicionar cidade/local/evento, validar JSON, alterar marca, configurar opcionais e deploy futuro.
- [ ] Código e documentação em branch separada, `main` intacta, relatório e PR (se possível).

A ausência de Street View incorporado, câmera ao vivo, PWA ou previsão integrada não reprova a beta se o restante estiver funcional e os fallbacks forem honestos. Não confunda "beta pronta para revisão" com "publicação pública realizada".

## 12. Entrega final ao proprietário

Crie `Work/relatorio-final.md`, contendo:

- Resumo do que foi efetivamente implementado e preservado; links da branch/PR/preview se realmente existentes.
- Quantidade real de cidades, pontos por município e categoria, eventos válidos, mídias licenciadas e fontes pesquisadas; quantidade de itens pendentes e motivo. Não declare 100% se critérios essenciais estiverem pendentes.
- Situação de Street View, câmeras por município, clima e PWA (implementado e testado / implementado sem validação externa / apenas fallback / não implementado).
- Comandos de validação e resultados reais, dispositivos/resoluções testados e limitações do ambiente.
- Passo a passo curto para o proprietário revisar, acrescentar novos pontos via JSON, compartilhar com amigos, atualizar conteúdo e futuramente integrar Django/banco.
- Como conciliar a branch com as alterações que ficaram no PC do proprietário, sem sobrescrevê-las.
- Pendências classificadas: bloqueadores da beta, melhorias posteriores e decisões que dependem do proprietário (nome definitivo, contato para sugestões, chave de mapas, direitos de câmeras e publicação).

**Resultado desejado:** uma beta utilizável por pessoas reais, com Saquarema como piloto forte e a Região dos Lagos navegável, que facilite a coleta de contribuições comunitárias e permita expansão futura sem reescrever a plataforma. O objetivo não é impressionar com efeitos visuais; é ser útil, confiável e simples de usar.
