# Decision log — site Clínica Maya

Uma decisão por regra de arquitetura ou contrato. Numeração contínua.

## Decisão 001 — Stack: Next.js 16 + Tailwind 4 + Sanity desde o dia 1, no padrão da Spinhardi

**Data:** 2026-10-29 · **Owner:** Alan

**Contexto.** A proposta inicial (27/10) era Astro estático com conteúdo em arquivos, pela performance por padrão. O Alan objetou: qualquer back mínimo viraria remendo e plugar Sanity depois seria refactor. Verificação no repo `Gattiboni/spinhardi_site` mostrou o padrão real da agência: Next 16, React 19, Tailwind 4, Sanity, Supabase, Resend. Uma pessoa só revisa e commita; dois frameworks na casa é dívida organizacional.

**Decisão.** (1) **Next.js 16, App Router, TypeScript estrito**, mesmas convenções da Spinhardi (sem `src/`, `@tailwindcss/postcss`, `cacheComponents` off): um playbook só para prompts, revisão e deploy. (2) **Renderização estática por padrão em todas as páginas**; client components só para movimento e formulário; `next/image`; fontes via `next/font` — guarda-corpo que preserva o motivo de ter cogitado Astro. (3) **Sanity desde o dia 1** para todo conteúdo (equipe, áreas, dores, programas, posts, config): se é o destino, começar com arquivos e migrar é o refactor a evitar; a gestão mensal (Etapa 2 do contrato) publica sem PR. (4) **Tailwind 4 com tokens em `@theme`** e paleta padrão desligada: só as quatro cores da marca existem. (5) **Dependências entram com a feature, nunca antes**: Supabase, Resend, Recharts e `@portabletext/react` ficam fora até haver uso.

**Alternativas descartadas.** Astro + content collections (tecnicamente ideal para 10 páginas, mas segundo framework na agência; reavaliar só se a Spinhardi migrar); Next com conteúdo em arquivos e Sanity depois (refactor programado); CSS próprio sem Tailwind (consistência com a Spinhardi pesou mais).

---

## Decisão 002 — Varredura regulatória como gate automático de CI

**Data:** 2026-10-29 · **Owner:** Alan (script e ajustes de regex: Codinho)

**Contexto.** Durante os mocks (v1 a v3.1) a verificação de termos vetados (CFM, decisões da gestora, regras de linguagem da cliente) foi manual, rodada pelo Claude sobre cada export. Com código, texto nasce em muitos lugares e um deslize chega ao ar sem ninguém ler.

**Decisão.** (1) **`scripts/varredura.mjs` lê uma config externa (`varredura.config.json`)** com regex vetadas, exceções exatas e regra de H1 único; mudar regra é editar JSON, não código. (2) **Varre fonte e build:** `app/`, `components/`, `lib/`, `sanity/`, SVGs e o HTML gerado em `.next/server/app`, ignorando `<script>` (payload do React) e o HTML do Studio. (3) **Regex de termos curtos levam `\b`** (`\bTCC\b`, `\b[0-9]+ ?kg\b`): sem isso, ids de build e base64 casam em todo build — furo pego pelo Codinho no primeiro `npm run build`. (4) **`test:varredura` prova o gate** injetando termo e exigindo falha; CI roda os dois em todo PR e bloqueia merge. (5) **Conteúdo do Sanity não é varrido por este script**: o texto editado no Studio precisa do próprio gate (validação de campo ou webhook), a definir quando o Studio estiver em uso.

**Alternativas descartadas.** Lint de prosa genérico (Vale, textlint) com dicionário (dependência e config para o mesmo resultado); varrer só a fonte (perde texto montado em runtime e placeholders de dados); confiar em revisão humana (é o que se tinha nos mocks e exigia uma pessoa lendo tudo a cada rodada).

---

## Decisão 003 — Propriedade e hospedagem: Vercel no login da agência, Sanity na conta da clínica, domínio e DNS no Wix

**Data:** 2026-10-29 · **Owner:** Alan

**Contexto.** O contrato diz "tudo fica com a cliente". A verificação no Wix (29/10) mostrou que o domínio é `clinicamaya.com` (com y; a grafia "clinicamaia" que circulou desde agosto era erro de transcrição automática), renova em 22/10/2028, sem e-mail, DNS no próprio Wix. A documentação da Vercel (set/2026) diz: Hobby é não comercial; Password Protection custa US$ 20/mês por projeto no Pro; Vercel Authentication e Shareable Links existem em todos os planos. Foi criada a conta técnica `clinicamaya.digital@gmail.com`, com recuperação ligada ao `clinicamaya.ac@gmail.com` da clínica.

**Decisão.** (1) **Time Vercel `clinica-maya` sob o login do Alan**, como a Spinhardi: já é isolado por natureza e o Pro permite transferir depois; criado em Pro Trial, com decisão de plano antes do 12º dia. (2) **Produção só em Pro**, com cartão da clínica, antes de apontar o DNS: fair use do Hobby proíbe uso comercial. (3) **Previews fechados com Vercel Authentication e abertos à gestora e à cliente por Shareable Link**, sem senha paga e sem conta para elas. (4) **Sanity na conta `clinicamaya.digital@gmail.com`**, como a Spinhardi faz com a conta do cliente: ferramentas de blog e back-office da Spinhardi são reaproveitáveis trocando credenciais, ambiente e identidade. (5) **Domínio e DNS continuam no Wix**: apontar para a Vercel é trocar os 3 registros A da raiz e o CNAME de `www`; nameservers não mudam, para a cliente manter controle e poder ligar e-mail (MX) sem tocar na Vercel. (6) **Transcrição automática não é fonte de grafia nem de dado exato** (mesmo princípio vale para qualquer material gerado por IA sem verificação).

**Alternativas descartadas.** Time Vercel na conta da clínica desde o início (Hobby não permite membros; o Alan precisaria operar pelo login da cliente o tempo todo); projeto no time Gattiboni Enterprises com transferência no go-live (uma operação a mais sem ganho); nameservers na Vercel (concentra DNS fora da conta da cliente); registrar `clinicamaya.com.br` (desnecessário, o `.com` já é da clínica).

---

## Decisão 004 — Modelo de conteúdo no Sanity espelha o esqueleto v3; detalhes de programa existem mas não se exibem

**Data:** 2026-10-29 · **Owner:** Alan (schemas: Codinho, a partir da instrução de scaffold)

**Contexto.** O esqueleto v3 (13/10) define as entidades do site. O briefing da gestora (29/09) e a cliente (10/10) decidiram que o site não mostra comparativo, duração, número de consultas nem preço de programa, mas esses dados existem e importam para o comercial e para um CRM futuro.

**Decisão.** (1) **Seis tipos, nem mais nem menos:** `siteConfig`, `area`, `profissional`, `dor`, `programa`, `post`; nenhum campo fora do esqueleto, exceto o que a instrução de scaffold cravou (`slug` em `programa`). (2) **`programa.exibirDetalhes` default false** esconde duração e consultas no Studio e nas páginas; o dado fica guardado, a exibição é um boolean, não um deploy. (3) **`profissional.publicavel` e `programa.ativoNoSite` default true; `aConfirmar[]` como lista livre de strings**: pendência de dado é atributo do documento, não lembrete em chat. (4) **Só nome, slug e título são obrigatórios**: o conteúdo do mock tem lacunas conhecidas e o schema não pode impedir o cadastro parcial. (5) **`alt` de imagem entra como objeto dentro de `image` no primeiro uso real** (Lote 1 ou 3), não antes; nome da profissional e título do post servem de fallback. (6) **`categoria` de post é enum com as quatro do briefing**, não documento: categorias não são conteúdo editável nesta fase.

**Alternativas descartadas.** Conteúdo em arquivos com migração posterior (Decisão 001); campos obrigatórios completos (bloquearia o cadastro do mock); categoria como documento referenciado (flexibilidade sem demanda; reavaliar se o blog pedir categorias novas).

---

## Decisão 005 — Escopo do Sanity: só blog; copy institucional em código; back-office com Supabase Auth, no padrão da Spinhardi. Supera a 004 e o item (3) da 001

**Data:** 2026-10-29 · **Owner:** Alan

**Contexto.** As Decisões 001 (item 3) e 004 presumiram Sanity para todo o conteúdo do site, com seis tipos, e a Fase 2 do plano v1.3 previa carregar a copy do mock como documentos. A presunção nasceu de um handoff de sessão que não registrou o escopo definido pelo Alan: o Sanity entra na Maya no mesmo papel que tem na Spinhardi. Verificação no repo `spinhardi_site` (29/10): Sanity guarda só `post`, `author`, `category`; copy institucional é hardcoded nos `.tsx` (pendência lá registrada e aceita); posts entram pelo `/admin/blog` (Supabase Auth, papéis admin/editor, write client server-only) ou pelo Studio; nenhum seed ou NDJSON existiu. Fatos verificados em 29/10: Supabase é Free ou Pro (US$ 25/mês), sem degrau intermediário, e Free pausa após 7 dias sem atividade (a Spinhardi registrou o mesmo na D009 dela); Sanity Free não tem papel Editor, só Administrator e Viewer. Conector Sanity do Claude migrado para a conta da clínica (`whoami`: `clinicamaya.digital@gmail.com`, vê só `04bzsv4z`).

**Decisão.** (1) **Sanity só para o blog:** três tipos, `post`, `author`, `category`, espelhando `studio/schemas` da Spinhardi (com `alt` em imagem, `excerpt`, `seoTitle`, `seoDescription`, `ogImage`); `siteConfig`, `area`, `profissional`, `dor` e `programa` saem do schema no Lote 1, junto com as queries mortas de `lib/sanity`. (2) **Copy institucional em código**, nos `.tsx`, com fonte revisável em `docs/copy-site-v1.md`: volume de edição baixo e time pequeno; editar texto institucional é commit do Alan, custo aceito e registrado (mesma pendência que a Spinhardi carrega). (3) **Back-office `/admin/blog` com Supabase Auth e papéis (admin/editor)**, write client server-only para o Sanity, mesma dinâmica e código-referência da Spinhardi (`lib/blog/actions.ts`, `lib/sanity/write-client.ts`), com a identidade visual da Maya: quem produz conteúdo (gestora, agência, pessoal de conteúdo) loga no site da clínica com acesso delimitado por papel; ninguém cria conta Sanity. (4) **Supabase entra no Lote 3, em Pro desde o primeiro login real** (US$ 25/mês, custo da cliente, decidido junto com o Vercel Pro até ~10/11): Free pausa em 7 dias e um admin usado semanalmente cairia nisso; é o mesmo Supabase que recebe CRM e agenda depois (incrementalidade, mesmo princípio da Decisão 001, item 5: a dependência entra com a feature, e a feature é esta). (5) **Varredura no publicar:** a server action de publicação roda `varredura.config.json` sobre título, resumo e corpo antes de gravar e recusa com a lista de ocorrências; fecha o item (5) da Decisão 002. É filtro de termos, não revisão: o pacote da Fase 6 e a revisão humana continuam sendo o controle. (6) **`/studio` embutido permanece** como superfície técnica (Alan, Claude), não de operação; não entra no handoff da gestora. (7) **Não há carga inicial de conteúdo**, o que encerra a decisão (a)/(b) da v1.3 sem exigir o Alan como membro do projeto da cliente; o conector na conta da clínica serve para verificação. (8) **Projeto Supabase na conta da clínica**, como o Sanity (Decisão 003, item 4).

**Alternativas descartadas.** Sanity para toda a copy (Decisão 004: ajuda na edição, mas o volume não justifica treinar quem não tem tempo nem expertise; reavaliar se a edição institucional virar rotina); só Studio para o blog, sem `/admin` (sem papéis próprios, tela genérica, gate só por webhook depois de publicado, e uma conta Sanity por pessoa de conteúdo); Supabase Free (pausa semanal em preview e produção); auth sem Supabase, Auth.js ou similar (segundo playbook de auth na agência, e o CRM futuro pediria Supabase de todo modo); carga inicial por MCP ou NDJSON (sem objeto: não há conteúdo inicial).

---

## Decisão 006 — Sistema de layout do front: route group `(site)`, copy em `lib/conteudo/`, tipografia fluida por tokens, grafismos SVG inline com fonte única

**Data:** 2026-10-29 · **Owner:** Alan (implementação: Codinho, Lotes 1 e 1.1)

**Contexto.** O Lote 1 foi a primeira página real. Três coisas apareceram no build que o scaffold não tinha decidido: o Studio herdou header e footer do site; a tipografia por degraus de breakpoint quebrava mal entre larguras e não recentralizava; os grafismos em PNG (dois arquivos por grafismo, claro e escuro) não serviam para o movimento previsto no mapa (cor por contexto, animação de `<path>`). O mock v3.1 define 1240px de largura de conteúdo e `object-position` por foto, mas não tem versão mobile.

**Decisão.** (1) **Route group `app/(site)/`** com o layout de header, `<main>` e footer; o layout raiz fica só com html/body, fontes, metadata e o `robots` temporário; `/studio` vive fora do grupo e ocupa a viewport inteira. Mesma solução da Spinhardi. (2) **Copy institucional em `lib/conteudo/`**, um módulo tipado por lista e um para dados globais, texto literal de `docs/copy-site-v1.md`; páginas importam, nunca redigem (herda a Decisão 005, item 2). (3) **Tipografia por tokens fluidos em `@theme`**: um token `--text-<papel>` com `clamp()` linear entre mobile e 1440px e `line-height` próprio; nenhum tamanho de fonte fora dos tokens; `text-wrap: balance` em títulos, `pretty` em parágrafos, largura de parágrafo em `ch`, sem `hyphens: auto`. (4) **Largura de conteúdo 1240px no `Container`**, respiro 16px no mobile; header, footer e seções usam o `Container`, sem largura própria. (5) **Breakpoint nomeado `--breakpoint-menu` (50rem)**: menor largura em que a navegação cabe numa linha; usado só no header. (6) **Grafismos como SVG com fonte única em `public/marca/`**: `Grafismo.tsx` (server component) lê o arquivo no build e injeta inline, cor via `currentColor`, `fill-rule="evenodd"` preservado, `aria-hidden`; sem svgr (dependência), sem copiar o `d` para TS (duas fontes). Os SVGs foram traçados dos PNGs com linhas engrossadas 3px; em tamanho grande o traço sai mais encorpado que o original, aceito. (7) **Um client component por necessidade real**: `Navegacao.tsx` (estado ativo e menu mobile); todo o resto é server component. (8) **Seção = um arquivo** em `components/<pagina>/`, para a Fase 4 animar por seção sem reabrir páginas.

**Alternativas descartadas.** Header e footer no layout raiz com o Studio escondendo-os por CSS (gambiarra; o CSS do Studio é dele); degraus de breakpoint para tipografia (foi o que quebrou); svgr para SVG como componente (dependência nova para um problema que `readFileSync` resolve); `<img src="…svg">` (não recolore via CSS, não anima `<path>`); copiar os `d` dos SVGs para um módulo TS (duas fontes de verdade); `hyphens: auto` em pt-BR (hifenização imprevisível em nomes próprios e termos clínicos).

---

## Decisão 007 — Ordem de entrega: preview completo (páginas + movimento) antes do back-office; admin segue a identidade sem o luxo do front

**Data:** 2026-10-29 · **Owner:** Alan

**Contexto.** O plano v1.5 colocava o `/admin/blog` com Supabase no Lote 3, antes do movimento e do preview. A gestora e a cliente só vão publicar depois de revisar o front inteiro, revisão que leva mais de uma semana; até lá o admin seria código parado e o Supabase Pro, custo parado. A Fase 6 já exigia "estrutura, conteúdo e movimento prontos" para a aprovação em pacote único.

**Decisão.** (1) **Lote 3 dividido em 3a e 3b:** 3a entrega o que a paciente vê (Atendimento on-line, Contato com `wa.me`, 404, Política de privacidade, Blog público); 3b entrega o back-office (Supabase Auth + papéis, `/admin/blog`, varredura no publicar, categorias e autoras, `schema deploy`, webhook) e **entra na fila depois da aprovação da Fase 6**. (2) **Fase 4 (movimento) vem antes da Fase 6**: o preview que as duas revisam já tem o movimento do mapa. (3) **Supabase Pro só quando o 3b começar** (mesma regra da Decisão 005, item 4, deslocada no tempo); a decisão de ~10/11 fica só com a Vercel. (4) **Admin usa a identidade da marca em tokens de cor e tipografia, e só isso:** sem mapa de movimento, sem grafismos, sem camadas, sem transições. Porte do código da Spinhardi com a identidade trocada. (5) **Blog no preview:** sem post publicado, a lista mostra um estado vazio com "em breve", que o Alan considera o mais honesto por ora; a frase exata entra em `permitidos` da varredura (a regra que veta "em breve" existe para não anunciar serviço futuro, não para um blog vazio). Se a gestora entregar os 3 posts reais já pendentes, o Claude cria categorias e autoras pelo conector e carrega os posts na conta da clínica.

**Alternativas descartadas.** Admin antes do preview (código e custo parados por semanas); posts de exemplo inventados para o preview (conteúdo fabricado em ambiente que pode vazar e que a varredura não cobre); esconder o Blog do menu até haver post (o menu é o do briefing e a Amanda precisa revisar o blog no preview); estado vazio sem "em breve" (proposta do Claude; o Alan preferiu a frase direta).

---

## Decisão 008 — Camadas por z-index global: fundo 0, grafismo 10, conteúdo 20, header 30; seções sem stacking context próprio

**Data:** 2026-10-29 · **Owner:** Alan (implementação: Codinho, Lote 2)

**Status (2026-11-11):** estendida pela Decisão 012: a camada `grafismoGlobal` (10) passa a ser uma camada de página, e a regra "seção sem stacking context" ganhou verificação medida (`transform: none`, `opacity: 1`, `isolation: auto` em toda `<section>`).

**Contexto.** O mapa de movimento v0.2 descreve um "mundo" de grafismos atrás de folhas que passam por cima. Implementá-lo como plano `fixed` exigiria folhas com margens laterais, mudança visual que o mock não tem e que só faz sentido com movimento. Era preciso uma estrutura que entregasse o entrelaçamento (grafismo cruzando a fronteira entre seções) sem alterar o visual do Lote 1 e que a Fase 4 pudesse animar sem reabrir seção.

**Decisão.** (1) **Quatro camadas como utilitários de z-index em `lib/camadas.ts`** (`CAMADA.fundo` z-0, `grafismo` z-10, `conteudo` z-20, `header` z-30), única fonte; `Secao` aplica as três primeiras, `Header` a última; footer e Fase 4 importam daqui. (2) **`Secao` não cria stacking context**: sem `z-index`, `transform`, `filter`, `opacity < 1`, `isolation` ou `contain: paint`; o fundo é um `div` absoluto em z 0, não `background` da `<section>`; o slot de grafismo é absoluto em z 10 com `overflow-x: clip` (deslocamento lateral negativo não gera rolagem; o vertical sangra); o `Container` leva z 20. Resultado: um grafismo sangra sobre o fundo da seção vizinha e fica sob o conteúdo dela. (3) **O z-index fica no slot, não no `Grafismo`**: o footer usa `Grafismo` fora de `Secao` e em z 10 ele passaria por cima do texto (furo pego pelo Codinho). (4) **Sangria é comportamento, não bug**: as duas que apareceram em Home e A Clínica ficam; só a regra 9 do mapa (símbolo corpo-mente-espírito sempre sobre fundo sólido) limita onde um grafismo pode chegar, resolvida por posição e deslocamento, nunca por prop que desliga a estrutura. (5) **`scroll-margin-top` igual à altura do header** em toda `Secao`, para âncoras (`/equipe#psicologia`) chegarem com o título visível; vale até o header virar sticky na Fase 4. (6) **`fixed` versus parallax e folhas com margens** são escolhas da Fase 4, com olho sobre o preview; a estrutura não as impede.

**Alternativas descartadas.** Mundo `fixed` atrás de folhas com margens (muda o visual antes do movimento existir); `overflow: visible` por seção com grafismo no layout da página (mapa v0.1; mesmo resultado com mais acoplamento); z-index dentro do `Grafismo` (quebra o footer); prop `sangria` para desligar o comportamento por seção (gambiarra que esconde o problema de posição; reavaliar só se a Fase 4 pedir).

---

## Decisão 009 — Blog público e contato sem backend: filtro de categoria no cliente, 404 composto no layout do site, formulário que só monta a mensagem do WhatsApp

**Data:** 2026-10-29 · **Owner:** Alan (implementação: Codinho, Lote 3a)

**Contexto.** O Lote 3a precisava de três coisas que costumam puxar backend ou rota dinâmica: filtrar o blog por categoria, servir um 404 com o layout do site e receber um formulário de contato. O site é estático por desenho (Decisão 001), o back-office só existe no Lote 3b (Decisão 007) e o briefing define o WhatsApp da recepção como único destino de agendamento.

**Decisão.** (1) **Filtro de categoria no cliente**, sobre a lista já carregada no servidor: `/blog` continua estática com revalidação; um módulo client (`FiltroCategoria`) com provedor de contexto e duas folhas (chips e grade), para abertura e seção continuarem server components com grafismo; a fileira de chips só aparece quando o dataset tem categoria. Reavaliar para rota estática por categoria se o blog passar de algumas dezenas de posts. (2) **404 composto:** `app/not-found.tsx` envolve Header, `<main>` e Footer em volta do conteúdo de `app/(site)/not-found.tsx`, que atende `notFound()` dentro do grupo; estático, sem catch-all, status 404 real. Limite aceito: post inexistente responde 404 correto, mas o HTML vem como erro do Next e o conteúdo renderiza via JavaScript; `loading.tsx` resolvia o HTML e quebrava o status, então não entrou. (3) **Formulário sem backend:** campos e chips (`radio` em `fieldset`) montam a mensagem literal da copy e abrem `wa.me` em nova aba; nenhum `fetch`, server action, API route ou `localStorage`; nada é armazenado pelo site, e a Política de privacidade diz exatamente isso. Quando o CRM entrar (backlog), é uma server action no mesmo formulário, sem tocar na página (Decisão 001, item "Agendamento"). (4) **Mapa por link, não iframe:** sem cookie de terceiro antes do consentimento da Fase 5. (5) **Dois client components no site público** (`Navegacao`, `FormularioContato`) mais o filtro do blog; qualquer outro passa por decisão.

**Alternativas descartadas.** Filtro por `searchParams` (torna a rota dinâmica); rota estática por categoria desde já (mais arquivos para zero post); catch-all `[...slug]` para o 404 (mais uma rota para o mesmo resultado); server action no formulário agora (backend sem necessidade e dado pessoal sem política de retenção); iframe do Google Maps (cookie de terceiro sem consentimento).

---

## Decisão 010 — Movimento CSS-first, zero biblioteca: scroll-driven animations + sticky, um client component para o cursor, GSAP só como ilha de exceção

**Data:** 2026-10-29 · **Owner:** Alan

**Status (2026-11-23):** item 4 (client component `Mundo`) substituído pela Decisão 015: o cursor não alimenta mais nada; `AoEntrar` é a única exceção de JavaScript de movimento.

**Contexto.** O mapa de movimento (v0.3) pede capa no hero, folhas empilhadas, parallax e tilt dos grafismos, reveals, barra de leitura e header que muda ao rolar. O gate é Lighthouse mobile ≥ 90 com tráfego de Ads. Pesquisa de 29/10 (Perplexity, com fontes): CSS scroll-driven animations cobrem parallax, scrub, capa e recuo de folhas com zero JS, suportadas em Chrome, Edge, Firefox e Safari 26+; `position: sticky` resolve capa e pilha sem biblioteca; Lenis sequestra o scroll e pesa em acessibilidade. A Spinhardi não usa biblioteca de animação (IntersectionObserver + CSS, bloco único de `prefers-reduced-motion`). As referências visuais que o Alan aprovou (Oryzo, Pradip Dhakal) são WebGL; a gramática é aproveitada, a técnica não.

**Decisão.** (1) **Tudo que é ligado ao scroll é CSS scroll-driven** (`animation-timeline: scroll()`/`view()`, `animation-range`), guardado por `@supports (animation-timeline: view())`; sem suporte, estado final parado (o site de hoje). (2) **Capa e pilha são `position: sticky`** com `100svh`, sem `overflow: hidden` em ancestral; nenhum pin de biblioteca. (3) **Reveals também por `view()`**, não por IntersectionObserver: zero JS, zero flash sem JavaScript, conteúdo sempre no HTML. (4) **Um único client component de movimento, `Mundo`:** em `pointer: fine`, lê o cursor e escreve `--mx`/`--my`; `drift` e `tilt3d` consomem em CSS; em touch não existe. (5) **Só `transform` e `opacity` animam**; `will-change` só nas camadas ativas; elemento LCP não anima além de opacity curta. (6) **`prefers-reduced-motion: reduce` desliga tudo num bloco único de CSS** (padrão da Spinhardi). (7) **GSAP só como ilha** via `next/dynamic` se uma sequência não sair em CSS; hoje nenhuma. Lenis não entra. (8) **Gate por seção:** Lighthouse mobile ≥ 90 no preview da Vercel; seção que furar perde movimento, não a página. (9) **Grafismos leves na fonte:** SVGs re-traçados com metade dos pontos (7,2 / 17,0 / 4,5 KB) antes de qualquer `<symbol>`; `<symbol>`/`<use>` só se o peso do HTML ainda pesar no Lighthouse.

**Alternativas descartadas.** GSAP ScrollTrigger como base (30 KB+ e JS em todo scroll para efeitos que o CSS já faz; fica como exceção); Motion/Framer para reveals (ilhas client em cada seção, hidratação e bundle para fade de 600ms); IntersectionObserver para reveals (JS e flash de conteúdo escondido sem JavaScript; reavaliar se `view()` não der o controle de stagger necessário); Lenis (scroll sequestrado, acessibilidade, conversão); WebGL/Three.js (gate, custo, sem objeto 3D da marca); esperar Safari antigo (o fallback estático é aceitável para uma clínica).

---

## Decisão 011 — Linguagem de movimento v1: folha em toda fronteira, cortina no footer, Círculo Maya em SVG próprio, campos de linhas como ambiente, `AoEntrar` como segunda exceção de JS

**Data:** 2026-10-30 · **Owner:** Alan (revisão visual) · implementação: Codinho

**Status (2026-11-11):** item 6 (campos de linhas como ambiente) substituído pela Decisão 012; item 11 (Equipe sem clique) substituído pela Decisão 013. O restante segue em vigor.

**Contexto.** A primeira versão da Fase 4 acertou os momentos (capa, pilhas, hover das Áreas) e deixou o resto do site no mesmo plano: seções que só trocavam de cor, cards e textos planos, CTA e footer encostados, grafismos com pontas cortadas no meio da tela, Círculo Maya fino e parado, pilhas espaçadas demais, foto do hero presa. O Alan revisou página por página e trouxe referências de gramática (Komunique para CTA e footer; Peter Tarka para o pop; 8bit.ai e ujjwalagarwal.com para fundo em movimento contínuo, a 20 a 30% da intensidade).

**Decisão.** (1) **Toda fronteira de seção é uma folha** (peel de 14svh, raio 32px, recuo 0.97/0.9, a anterior presa pela borda inferior); nunca pin completo, para nenhum conteúdo ficar escondido; a primeira seção não recua. A sangria de grafismo entre seções (Decisão 008, item 4) deixa de existir. (2) **Hero cabe em `100svh` no desktop e é `sticky` real**, com foto e texto em movimento durante a cobertura; mobile por translação. (3) **Pilhas concisas:** 65svh de trajeto por folha; a próxima começa a cobrir com a anterior inteira na tela. (4) **Círculo Maya é SVG construído à mão**, não PNG nem traçado: círculos em stroke com espessura por token e palavras em `textPath`; monta-se por tempo ao entrar e desmonta-se por scroll ao sair; mesma peça na Home, A Clínica, Método e footer. (5) **Profundidade como padrão** de cards, títulos, eyebrows e números (ângulos de entrada 8°/10°, hover 2°, pops ≤ 1.04), nada permanece distorcido em repouso. (6) **Campos de linhas vetoriais** (`campo-1`, `campo-2`) como camada ambiente em deriva contínua lenta, via `mask-image` para não inflar o HTML; grafismos da marca com rotação lenta; **regra das pontas:** ponta cortada só fora da viewport ou atrás de folha. (7) **CTA como folha de 70svh com título desencontrado e footer em cortina** (`sticky; bottom: 0` atrás do `<main>` opaco). (8) **Voltar ao topo** por CSS; sem breadcrumb (o logo é o caminho para a Home). (9) **Política de privacidade também como `popover` nativo** a partir do formulário; página mantida. (10) **`AoEntrar`** (IntersectionObserver, ~1 KB, `data-entrou` uma vez) é a segunda e última exceção de JS da Decisão 010, só para pops de tempo. (11) **Equipe centralizada e sem affordance de clique** até existirem bios (conteúdo pendente da gestora); ponto de extensão: popover por profissional.

**Alternativas descartadas.** Pin completo em toda seção (esconde conteúdo em seções mais altas que a viewport; foi o problema do hero na primeira versão); traçar o Círculo do PNG (linhas finas demais, sem controle de espessura nem de animação por anel); campos inline no HTML (+10 KB gz por página pelo payload RSC duplicado); breadcrumb (redundante com o logo); modal da política por JS (`popover` resolve sem script); cards da Equipe clicáveis sem bio (affordance sem destino).

---


## Decisão 012 — Grafismos originais em camada global de página, com névoa em balão atrás do texto corrido

**Data:** 2026-11-11 · **Owner:** Alan (decisão visual, teste A/B em 10/11) · cliente e gestora (grafismos originais, 09/11) · implementação: Codinho

**Status (2026-11-23):** itens 2, 4 e 7 substituídos e item 6 restrito às aberturas pela Decisão 015. Itens 1, 3 e 5 seguem em vigor.

**Contexto.** A cliente pediu os grafismos da marca sem alteração e "em primeiro plano"; os campos de linhas gerados na v0.5.0 eram exatamente as linhas que ela não quis. O Alan queria os grafismos flutuando sobre tudo que é fundo e atrás de tudo que é conteúdo, com a dinâmica do cursor. Feito isso, os grafismos passaram a brigar com o texto corrido em todas as páginas, por geometria: os três originais têm o corte na borda esquerda, logo a camada ancora à esquerda, onde o texto alinha. Testou-se, na mesma rodada, névoa atrás do texto na Home contra camada mais suave no Método.

**Decisão.** (1) **Só os três originais** (`grafismo-3/4/5`), em escala uniforme livre, sem espelhamento, sem `clip-path` que altere a forma; campos gerados saem. (2) **Uma camada por página** (`CamadaGrafismos`, z `grafismoGlobal` = 10), `sticky` dentro de invólucro recortado ao `<main>` (não `fixed`, que vazaria sobre o footer na cortina), composição por página em `lib/conteudo/grafismos.ts`; nenhuma seção tem mais slot de grafismo. (3) **Para a camada existir, nenhuma `<section>` cria stacking context:** recuo e translação da folha vão para o `div` de fundo e para o `Container` separadamente; a capa deixa de ser `sticky`; folhas de pilha são cartas opacas em z 20. (4) **Cor por folha via `mix-blend-mode`**, duas cópias (marrom `multiply` 0.34, bege `screen` 0.27), não `clip-path` por posição: acompanha o canto arredondado sem repintura. (5) **Regra das pontas** continua: ponta cortada fora da viewport; com a camada isso é âncora e escala, nunca espelho. (6) **Névoa em balão atrás de todo texto corrido diretamente sobre a folha** (`Nevoa`): cor do fundo da seção (`--fundo-atual`) a 50%, um balão por filho na largura do filho, encostados sem sobreposição, rampas só nas bordas externas; ela **atenua, não esconde** (o grafismo passa atrás das letras à metade); cards, fotos, símbolo, header, footer e política não recebem; invisível com a camada oculta é o contrato (diferença de pixels zero). (7) **Intensidade da camada é global** (tokens), não por página: o Plano B foi avaliado e removido; composição por página é o ponto de extensão.

**Alternativas descartadas.** Placa opaca ou `backdrop-filter: blur` atrás do texto (cada parágrafo vira adesivo; filtro custa GPU no mobile e lê como vidro); névoa como retângulo do bloco inteiro (lido como card no hero carregado e parado; foi a versão intermediária); baixar a intensidade da camada no site inteiro (perde o que a cliente aprovou e não resolve onde o texto é longo); camada `fixed` (vaza sobre o footer); `clip-path` ligado à posição da folha para trocar a cor (repintura por scroll); ancorar o grafismo-4 do hero à direita (corte da arte no meio da tela). Reavaliar a névoa se o Lighthouse na Vercel apontar custo de pintura mensurável.

---

## Decisão 013 — Pop-ups da Equipe por `popover` nativo, três estados do card, bios filtradas pelo regulatório antes de virar código

**Data:** 2026-11-11 · **Owner:** Amanda (conteúdo) · Alan (ordem: "aplicar tudo já") · implementação: Codinho

**Status (2026-11-23):** Beatriz Nietsche passou a ter pop-up (sete no total). O filtro do item 3 segue como padrão; exceções são da gestora (Decisão 016).

**Contexto.** As bios longas chegaram em 10/11 (`CV_EQUIPE.docx`; a da Talita em documento próprio de 16/10), com texto em primeira pessoa, nomes de técnica de psicoterapia, práticas sem respaldo científico, medicamentos, diagnósticos e duração de consulta. A Decisão 011 (item 11) tinha deixado a Equipe sem clique e o popover como ponto de extensão.

**Decisão.** (1) **Mecanismo:** `popover` nativo, um por profissional, renderizado na própria página da Equipe (server component, conteúdo no HTML, zero JavaScript), mesma casca do modal da política. (2) **Três estados do card:** botão `popovertarget` esticado pelo card quando há bio longa; link para `/dra-mayara-brasil` para a Dra. Mayara (o texto dela tem "1h30", permitido só naquela página); estático sem affordance quando não há bio (hoje só Beatriz Nietsche). O Instagram fica fora do elemento clicável. (3) **A copy é a fonte, não o `.docx`:** cada bio entra primeiro em `docs/copy-site-v1.md`, editada para o tom e pelo filtro regulatório (sem técnica de psicoterapia, sem prática sem respaldo, sem medicamento, sem diagnóstico pessoal, sem duração de consulta, sem "milagr", sem travessão), com `[PENDÊNCIA]` para o que ficou de fora; o Codinho transcreve literal. (4) **Blocos nomeados e opcionais** (formação, atende, primeira consulta, não prometo, por quê, frase); bloco ausente não renderiza; título do `<h3>` pode vir dos dados. (5) **Talita:** o pop-up fica no que a gestora validou no card (enfermeira, mestrado, escuta, autoestima e relações); títulos e práticas de terapia não entram no site de uma clínica médica com CRM-SC no rodapé. Mudar isso é decisão da gestora com a cliente, registrada na copy.

**Alternativas descartadas.** Página por profissional (conteúdo curto demais para rota própria; SEO não justifica agora); modal por JavaScript (o `popover` resolve); bios do `.docx` direto no código (sem filtro, sem fonte única); esconder a bio longa da Talita inteira até a gestora decidir (o card já existia e o material tinha partes publicáveis).

---

## Decisão 014 — Estado inicial de coreografias por tempo vem do CSS, sob `scripting: enabled`; o JavaScript só dispara

**Data:** 2026-11-11 · **Owner:** Claude (regra) · achado e implementação: Codinho

**Contexto.** As Etapas do Método e o "Como funciona" do Atendimento recebiam o estado escondido por JavaScript após a hidratação. Em viewport onde o trilho já carrega na tela (1440×900), o conteúdo aparecia pronto aos 368ms, sumia e recomeçava do zero aos 684ms. O padrão do `AoEntrar` (Decisão 011, item 10) garante "visível sem JavaScript", mas não evita esse piscar.

**Decisão.** (1) **O estado inicial de qualquer coreografia por tempo é declarado em CSS** desde o primeiro paint, dentro de `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)`; o JavaScript só troca o atributo que dispara. (2) **Três garantias obrigatórias:** carga fria sem quadro "pronto"; sem JavaScript tudo visível no primeiro quadro; com movimento reduzido, estado final direto. (3) Vale para trilhos, números com pop, anéis e palavras do Círculo Maya e qualquer elemento novo com estado inicial escondido que possa estar na tela no primeiro paint. (4) Risco aceito: com JavaScript habilitado e o bundle falhando, o elemento fica escondido (a navegação também falharia).

**Alternativas descartadas.** Atrasar o disparo por tempo (esconde o sintoma e varia por máquina); esconder por classe adicionada no `useEffect` (é o que piscava); desistir da coreografia por tempo nas Etapas (a por scroll desenhava a linha com a seção ainda entrando e os pops juntos).

---

## Decisão 015 — Grafismo só na abertura, suave e pulsando; sai a camada global. Supera os itens (2), (4) e (7) da 012 e restringe o (6) às aberturas

**Data:** 2026-11-23 · **Owner:** cliente e gestora (pedido, 16 e 19/11) · Alan (escopo "sem exceção") · implementação: Codinho

**Contexto.** A camada global da v0.6.0 atendeu ao pedido de "grafismos originais em primeiro plano" e a cliente, ao ver no ar, pediu o contrário em intensidade: "bem suaves, só de fundinho", "somente na primeira parte de cada página", "fica só no começo pulsando" e sem seguir a rolagem. A gestora confirmou em 19/11: "só em cima mesmo". Na implementação apareceram dois resíduos que contradiziam a regra: o grafismo do rodapé e os fragmentos recortados no hover de quatro tipos de card.

**Decisão.** (1) **Um grafismo por página, confinado à seção de abertura:** rola com ela, é recortado no fim dela e não reaparece. Continuam valendo os itens (1) e (5) da 012: só os três originais, escala uniforme, sem espelhar nem recortar a forma. (2) **Sem exceção:** nada de grafismo nas demais seções, nos blocos verdes, no rodapé ou no hover de card; o símbolo do Círculo Maya não é grafismo e fica. (3) **Confinamento por anchor positioning**, com o invólucro `absolute` no `<main>`: é o que mantém a regra da Decisão 008 e do item (3) da 012 (nenhuma `<section>` cria stacking context). **Sem suporte, a página fica sem grafismo:** é decorativo, e a alternativa seria vazar para as seções seguintes. (4) **Movimento é só um pulso de opacidade por tempo** (7 s, de 100% a 70% da base), sem scroll-driven animation; `prefers-reduced-motion` deixa parado. (5) **Intensidade em dois tokens** (`--mov-grafismo-opacidade`, `--mov-grafismo-pulso-min`): afinar é mudar um número. (6) **Sem cursor:** `Mundo` sai; altera o item (4) da Decisão 010, e o `AoEntrar` passa a ser a única exceção de JavaScript de movimento. (7) **`Nevoa` fica só onde há grafismo atrás de texto** (as aberturas); o contrato do item (6) da 012 segue valendo ali. (8) Ponto de extensão inalterado: composição por página em `lib/conteudo/grafismos.ts`.

**Alternativas descartadas.** Só baixar a opacidade da camada global (não atende "só na primeira parte" nem "não seguir"); manter o grafismo do rodapé e o hover-acende como exceções (contradiz a regra escrita na copy; voltam fácil se a cliente sentir falta); `clip-path` ou `transform` na `Secao` para recortar (cria stacking context, que a 008 proíbe); fallback por JavaScript para navegador sem anchor positioning (script para um elemento decorativo). Reavaliar o fallback se a medição mostrar fatia relevante de visitas sem suporte.

---

## Decisão 016 — Exceção regulatória é decisão da gestora, registrada; o blog editorial tem regra própria, o site institucional segue estrito

**Data:** 2026-11-23 (decisões de 19/11) · **Owner:** Amanda (conteúdo e relação com a cliente) · Alan (regra de processo)

**Contexto.** A revisão v3 trouxe texto da própria Dra. Mayara e três artigos assinados por ela com termos que a varredura veta: nomes de medicamento, técnica de psicoterapia, psiquiatria, números com kg, "garantido", "milagroso", "estética". Os vetos nasceram do briefing da cliente e do filtro que o Claude aplicou às bios (Decisão 013, item 3). A gestora, consultada item a item em 19/11, liberou. O Alan fixou o critério: quem atende a cliente decide; se a regra apertar de novo, ajusta-se; tudo fica escrito.

**Decisão.** (1) **A varredura é o padrão, não a autoridade:** exceção de conteúdo regulatório é da gestora, e só vale registrada (copy ou este log), com data. (2) **Site institucional:** exceção entra por **frase exata em `permitidos`**, nunca removendo regra de `proibidos`; a liberação vale para aquela frase, não para o termo no site. Casos desta release: duas negações do texto da Dra. e a formação da Beatriz Nietsche. (3) **Blog é conteúdo editorial assinado pela médica, com referências:** pode citar medicamento pelo princípio ativo, técnica de psicoterapia como evidência, psiquiatria como encaminhamento e dados de estudo com número e unidade. Continuam fora, também no blog: promessa de resultado, preço, antes e depois, marca comercial de medicamento. (4) **Texto da própria profissional entra como ela escreveu** quando a gestora assim decidir; o que o Claude tirar por filtro vira `[PENDÊNCIA]` na copy, não some. (5) **Contradição entre textos se resolve com uma regra global na copy:** o público da Dra. Mayara é "adultos", sem faixa etária, em todo o site. (6) **Consequência técnica aceita:** a varredura no publicar do Lote 3b (Decisão 005, item 5) precisa de uma config própria para o blog, com o item (3) acima; com a config do site, ela recusaria os três artigos publicados.

**Alternativas descartadas.** Remover as regras de `proibidos` (a liberação foi pontual; o próximo texto institucional passaria sem ninguém decidir); manter o filtro do Claude contra a decisão da gestora (não é papel do Claude vetar o que quem responde pela conta aprovou; o papel é apontar e registrar); cortar dos artigos os trechos com kg e percentuais (são dado de estudo com fonte, e a gestora liberou); uma varredura única para site e blog (ou trava o blog ou afrouxa o site).

**Exceção registrada (16/12/2026), item (3):** o artigo "Semaglutida genérica e canetas nacionais" (blog de dezembro, aprovado pela gestora) cita preço de caneta: R$ 452 a R$ 498 da primeira caneta nacional e a estimativa da imprensa de R$ 293 a R$ 323 para o genérico. É preço de mercado de medicamento, com fonte e data, não preço da clínica. Publicado como veio por decisão do Alan; a confirmação com a cliente e a gestora foi pedida no mesmo dia. Se elas preferirem tirar, sai só o valor em R$ e fica a regra dos 35%.

---

## Decisão 017 — Artigos do blog não são divididos: o artigo longo é ativo de busca e autoridade, não leitura de ponta a ponta

**Data:** 2026-11-30 · **Owner:** Alan

**Contexto.** Na Revisão 4 (29/11) a gestora observou que os três artigos publicados estão extensos e sugeriu dividir. Os três foram escritos como peça única por tema, assinados pela Dra. Mayara, com referências e ficha SEO própria (v0.7.0). O blog está no ar há uma semana, ainda com `noindex`, sem nenhuma medição de leitura ou de busca.

**Decisão.** (1) **Os artigos ficam inteiros:** o papel deles é busca, presença e autoridade digital da clínica e da médica; quase ninguém lê um artigo do começo ao fim, e o texto completo por tema é o que responde à busca. (2) **Não é regra de tamanho para o blog:** vale para os três publicados e como padrão dos próximos; artigo curto continua permitido quando o tema for curto. (3) **Registrado na copy** (v1.4.3, seção Blog), para a observação não voltar como pendência a cada revisão. (4) Nenhuma mudança de código, schema ou conteúdo no Sanity.

**Alternativas descartadas.** Dividir cada artigo em dois ou três posts (multiplica slugs e fichas SEO, dilui o tema por página e pede links entre as partes; sem dado que mostre ganho); resumo no topo com o texto completo abaixo (mexe em conteúdo assinado pela médica sem pedido dela). Reavaliar com dado: depois do `noindex` fora, se a medição mostrar abandono no início dos artigos ou a busca pedir páginas mais específicas.

---
