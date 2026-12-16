# Changelog — site Clínica Maya

Formato: versão acima da anterior. Versões antes de v1.0.0 são fundação e desenvolvimento, sem site no ar.

## v0.7.5 — 2026-12-16

### Rodapé clicável: os seis links do footer voltam a funcionar, e o WhatsApp abre em nova aba

A cliente avisou em produção que os ícones de WhatsApp e Instagram do rodapé não funcionavam. O Claude confirmou no domínio: nenhum dos seis links do footer recebia clique, em nenhuma página. O defeito vinha da cortina do footer, desde a v0.5.0 (`cabb967`, 30/10); só apareceu agora porque ninguém tinha clicado no rodapé.

### Corrigido
- **`app/globals.css`: `body { isolation: isolate; }`.** Com `z-index: -1` na `.footer-cortina` e sem stacking context próprio no `<body>`, o footer pintava abaixo da caixa do `<body>`, que recebia todos os cliques (`elementFromPoint` devolvia `BODY`). Com o `<body>` como stacking context, a caixa dele vira a base e o footer fica acima dela; a ordem entre header, palco e footer não muda e o z negativo do footer permanece. **TRAP:** o contexto não pode ir para o `<main>` (z positivo ou `isolation`), que era o caminho da instrução: prende ali a barra de progresso de leitura do post, que some sob o header. Achado do Codinho, registrado no comentário da cortina.
- **`components/layout/Footer.tsx`:** o link do WhatsApp ganha `target="_blank" rel="noopener noreferrer"`, como o do Instagram. Antes abria na mesma aba e tirava a pessoa do site (pedido do Alan). Era o único link externo do site sem nova aba.

### Validação (β)
- **Codinho, local:** links do footer nas 11 páginas mais a Política, a 375 e 1440 px: 0/144 antes, 144/144 depois. Cliques reais no Chromium, com páginas de teste no lugar dos destinos externos: WhatsApp e Instagram abrem nova aba nos endereços certos e o site fica na mesma URL; os quatro institucionais seguem na mesma aba. Extra: Firefox e WebKit na Home, 12/12 em cada. Aberturas das 11 páginas com 0 pixel de diferença; cortina, header e pop-ups da Equipe iguais. Builds com e sem env, lint, format:check e `test:varredura` verdes; varredura de 141 arquivos e 0 ocorrências.
- **Claude:** diff com os dois arquivos, conferido; causa confirmada no domínio antes da instrução.
- **Revisão visual do Alan** no local.
- **Lição do ciclo:** a revisão da v0.5.0 conferiu a cortina só pelo visual. Link passa a ser conferido por clique, não por captura.

### Pendências reconhecidas
- **Logo do topo do footer invisível no celular:** a 375×812 o footer tem 971 px, mais que a tela, e preso ao fim dela a parte de cima nunca aparece, nem rolando até o fim. Achado do Codinho, anterior a esta release. Fica para a próxima rodada de revisão (decisão do Alan); pede escolher como o footer se comporta no celular.
- Demais pendências da v0.7.4 seguem vivas.

---

## v0.7.4 — 2026-12-16

### A Dra. Mayara no topo da Home: sai a fachada, entra a médica na recepção, em moldura de retrato

Fecha o item 4 da Revisão v3 (foto principal da Home), adiado desde 19/11. A gestora mandou duas opções em 07/12 e o Alan escolheu a opção 2 em 16/12. No mesmo dia, sem código, entraram no Sanity os três artigos de dezembro, com capa. Copy v1.4.3 → v1.4.4.

### Alterado
- **`components/home/Hero.tsx`:** a foto passa a ser `public/fotos/home-mayara.jpg` (a Dra. sentada ao lado do balcão da recepção, com a placa "Clínica Maya · Esteja bem com você"), alt "Dra. Mayara Brasil na recepção da Clínica Maya". A máscara passa de paisagem (4:3 no celular, 5:4 no desktop) para **retrato 4:5 em todas as larguras**, com o mesmo arco (120/180 px) e foco em `50% 30%`. `priority`, `sizes`, zoom e classes de movimento iguais; a foto continua sendo o LCP.
- **`public/fotos/home-mayara.jpg` (novo):** 1600×2134, 254 KB, convertido pelo Claude do HEIF original da gestora (2912×3883). `clinica-1.jpg` fica: segue no Espaço de A Clínica.
- **Efeito no layout:** no celular o topo da Home cresce cerca de 172 px; no desktop a altura não muda.
- **Blog (Sanity, fora do repo):** três artigos de dezembro publicados em 16/12, com capa em gravura gerada no Higgsfield a partir da capa de novembro e achatada nas cores da marca (traço `#F7EFDF` sobre `#3F4F4F`, 1920×1080): `semaglutida-generica-o-que-mudou-em-2026` e `obesidade-como-saber-se-tenho-imc-nao-basta` em Emagrecimento, `emagrecer-na-menopausa-por-que-o-corpo-muda` em Saúde da mulher. Mesmas transformações da v0.7.0 ("on-line", "[inserir link]" vira "Fale com a equipe da Clínica Maya" para `/contato#agendar`) e links internos onde o texto cita outro artigo. Agora são seis artigos.

### Validação (β)
- **Codinho, local:** builds com e sem env, lint, format:check e `test:varredura` verdes; varredura de 141 arquivos e 0 ocorrências. Folga da placa, rosto e mãos até a borda da máscara medida em 360, 375, 768, 1024 e 1440 px (placa 62 a 100 px, rosto 26 a 42 px, mãos 16 a 26 px). Sem rolagem horizontal. Aberturas das outras 10 páginas idênticas à `main` a 375 e 1440 px.
- **Claude:** diff com só o `Hero.tsx`; capturas finais conferidas nos cinco tamanhos. Blog conferido no domínio: as três páginas com status 200, título certo, os seis artigos na lista e links internos e de agendamento presentes.
- **Erro do ciclo, do Claude:** a primeira instrução mandou manter a moldura paisagem com foco em 55%, por uma simulação que ignorou o zoom de 1,1 da `.capa-foto` e o raio real do arco. O Codinho parou na trava da instrução (nenhum foco fechava placa e cabeça) e propôs a máscara 4:5, aprovada pelo Alan.

### Pendências reconhecidas
- **Cabelo da Dra. rente à borda direita** em todas as larguras, por causa do zoom de 1,1; a cabeça aparece inteira. Ajuste só se a cliente apontar.
- **Primeira tela:** em notebook baixo (1366×768, 1280×720) a foto passa 16 px do fim da tela; no celular (375×812) a primeira tela corta a foto na altura dos olhos e o resto aparece ao rolar.
- **Preço de caneta no artigo da semaglutida:** exceção à Decisão 016, item (3), registrada no decision log; confirmação pedida à cliente e à gestora.
- **Frase do artigo da semaglutida** ("com medicina, nutrição, psicologia e os programas organizam") publicada literal; correção sugerida à cliente.
- **Varredura com env:** agora pega seis artigos; a contagem de 40 ocorrências da v0.7.3 deve subir. A config própria do blog continua sendo o que falta antes de tirar o `noindex`.
- **Lighthouse mobile:** o LCP agora é uma foto em retrato maior no celular; medir na mesma rodada do Lighthouse que já estava na fila.
- **22 itens no `npm audit`** por dentro do `sanity` e grafo não atualizado: como na v0.7.3.

### Decisões relacionadas
- Decisão 016 — exceção de preço registrada no item (3).

---

## v0.7.3 — 2026-11-30

### Next 16.4.3 → 16.4.6: o alerta de vulnerabilidade sai e o build volta a passar de primeira

Fecha a pendência aberta na v0.7.0 e repetida em todas as rodadas: o primeiro `next build` de cada sessão parava com `SecurityFatalError`. Patch dentro da mesma 16.4, sem codemod, sem mudança de código nem de config. Só `package.json` e `package-lock.json`.

### Alterado
- **`next` e `eslint-config-next` de 16.4.3 para 16.4.6,** fixados sem `^` como antes. No lockfile mudaram 12 entradas, todas da família do Next (`@next/env`, `@next/eslint-plugin-next` e os oito `@next/swc-*`). React, `sanity`, `next-sanity` e o resto iguais. Alvo confirmado por duas vias: o próprio `next dev` ofereceu 16.4.3 → 16.4.6 e `getUpgradeAssessment("16.4.3", "security")` devolveu `targetVersion: "16.4.6"`.
- **Avisos fechados** (`npm audit`, faixa afetada `>=16.0.0 <=16.4.4`): GHSA-mfr8-8qww-v76h, GHSA-vc7v-qv4w-wrv8, GHSA-7qx7-33qx-rqx2, GHSA-f3mh-rxg3-f5g2, GHSA-pc58-hwjq-p385, GHSA-rhh4-g77r-r9qj, GHSA-vvgp-ww4w-46vf.
- **Por que o build só passava na segunda tentativa** (achado do Codinho): o Next grava em `.next/cache/` um recibo de nova tentativa que vale 5 minutos; apagar `.next` trazia o bloqueio de volta.
- **O "Upgrade now" do `next dev` não instala nada:** gera um prompt para agente de código, que pede worktree, commit, PR em rascunho, `experimental.agentUpgrade: "security"` no config e um comando de telemetria com `next@canary`. Desta rodada valeu só o núcleo (instalar a versão exata); o resto contraria as dinâmicas do plano e ficou fora. **TRAP:** não passar esse prompt cru a um agente neste repo.
- **`experimental.agentUpgrade` não foi posto no config:** o padrão da 16.4.6 já é `"security"` (`dist/server/config-shared.js`), então o lembrete de segurança continua ligado sem escrever nada. A opção só controla lembretes; não atualiza o app sozinha.

### Validação (β)
- **Codinho, local:** com `.next` apagado, build sem env 2 de 2 e com env 2 de 2 com exit 0 na primeira tentativa, sem linha de segurança; log do build sem env idêntico ao da 16.4.3 fora o número da versão. `npx next --version` = v16.4.6. Lint e format:check limpos; varredura sem env com 141 arquivos e 0 ocorrências; `test:varredura` nas duas etapas. `next dev` sobe sem aviso e sem oferta de upgrade; Home 200, console limpo.
- **Tela:** método da v0.7.1 (11 páginas × 375 e 1440 px, movimento reduzido, recorte da abertura e posição do texto, tolerância zero): idêntico nas 22 combinações. **TRAP de método:** captura de página inteira não serve para tolerância zero neste projeto; duas passadas da própria `main` divergem entre si (variação do Chrome), e as diferenças mudam de lugar a cada passada.
- **Claude, no disco do Alan:** `git status` com só os dois arquivos; `package.json` com as duas linhas em 16.4.6; `npx next --version` = v16.4.6.

### Pendências reconhecidas
- **`npm audit --omit=dev`: 22 restantes** (19 moderadas, 3 altas; eram 23), todas por dentro do `sanity`: `js-yaml`, `smol-toml` e `undici` (altas), `@sanity/cli`, `@vercel/frameworks`, `@oclif/*` e outras. O conserto do npm é `--force` com troca de major do `sanity`. Rodada própria, que começa por verificar quais desses pacotes chegam ao que é servido ao visitante e quais ficam só na ferramenta do Studio (hipótese do Claude, não conferida).
- **Peer dependency do React:** `@portabletext/editor@8.2.9` (dentro do `sanity@6.21.0`) pede `react@^19.3.1` e o projeto fixa 19.3.0. Aviso anterior ao upgrade; o install passa. Entra na mesma rodada do Sanity ou numa subida do React para 19.3.1.
- **Varredura sobre o build com env: 40 ocorrências** nos três artigos do Sanity, nenhuma no código. Mesma pendência da v0.7.1; é o que falta antes de tirar o `noindex`.
- **Grafo (`graphify-out/`) não atualizado,** por decisão do Alan.
- Demais pendências da v0.7.2 seguem vivas.

---

## v0.7.2 — 2026-11-30

### Revisão 4 da cliente: página da Dra. Mayara encurtada, frase de Emagrecimento, grafismo mais leve no celular, duas fotos do Espaço trocadas

Fecha o documento da gestora de 29/11 ("Revisão site - 3", a quarta rodada), sobre a v0.7.1 em produção. Quatro dos cinco itens entram; o quinto (artigos extensos) é decisão de não mexer, registrada na Decisão 017. Duas instruções ao Codinho na mesma rodada, um commit só, do Alan direto na `main`. Zero dependência nova, zero componente novo. Copy v1.4.2 → v1.4.3.

### Alterado
- **`/dra-mayara-brasil` com o texto novo da gestora, literal** (`components/dra-mayara/conteudo.ts`): "O que atendo" passa a um parágrafo e diz "mulheres e homens" (sem faixa etária; o card da Equipe segue "Atende adultos"); "Como é a primeira consulta" cai de quatro para dois parágrafos; "Por que escolhi essa área" de dois para um. Formação, frase em destaque e chamada final não mudaram. "1h30" continua só nesta página.
- **"O que não faço e não prometo" vira parágrafo + lista de quatro itens.** `BlocoProsa` ganhou `itens?: readonly string[]` e `SecaoProsa` renderiza um `<ul>` depois dos parágrafos, com o marcador de `OQueFazParte`, alinhado à esquerda também no celular. A lista encosta no parágrafo que a introduz (`-mt-3`, 8 px no lugar de 20) e os itens vão em `text-lead`, para ler como uma frase só (escolha do Codinho, conferida pelo Alan). As duas frases em `permitidos` da varredura continuam inteiras no texto novo; `scripts/varredura.config.json` não mudou.
- **`/emagrecimento`:** lead de "Quem pode fazer parte do seu plano" passa a "O acompanhamento pode ser médico e nutricional. A psicologia entra quando fizer sentido para você." e a `description` da metadata acompanha. Motivo da gestora: o texto anterior dava a entender que médico e nutricional vêm sempre juntos. Eram as duas únicas ocorrências de "médico e nutricional" em `app/`, `components/` e `lib/`.
- **Grafismo mais leve no celular:** token novo `--mov-grafismo-opacidade-m: 0.1` em `app/globals.css`, ao lado do `--mov-grafismo-opacidade` (0.17). Abaixo de 64rem (`lg`, o mesmo corte de `alturaMobile`) a `.camada-grafismo` usa o `-m`; de `lg` para cima, o de sempre. Pulso, multiplicador por página e confinamento não mudaram (Decisão 015, item 5: afinar é mudar um número). **TRAP:** o multiplicador por página continua valendo, então no celular a Dra. Mayara fica em 0.09, o 404 em 0.08 e o post em 0.07.
- **`components/clinica/Espaco.tsx`:** `espaco-5.jpg` (sala com mesa e poltronas) vai para a célula grande da esquerda e `espaco-4.jpg` (sala com sofá) para a pequena da direita, conforme print marcado pela gestora em 30/11. Cada foto levou o próprio `alt` e o próprio `object-position` (55% 50% e 50% 60%); `sizes` e layout ficaram na célula. Grade, xícara e fachada iguais.

### Validação (β)
- **Codinho, local:** build sem env, lint, format:check e `test:varredura` verdes nas duas instruções; varredura de 141 arquivos, 0 ocorrências. Opacidade efetiva do grafismo medida nas 11 páginas: 0.10 a 360, 375 e 1023 px e 0.17 a 1024 e 1440 px (com os multiplicadores acima). Sem rolagem horizontal em 360 px. `/dra-mayara-brasil`: um H1, `<ul>` com 4 `<li>`, textos literais no DOM.
- **Claude, no Chrome do Alan (local, 1689 px):** `/dra-mayara-brasil` com um H1, seis H2 na ordem da copy e os quatro itens da lista; `/clinica` com as fotos na ordem `espaco-5`, `clinica-2`, `espaco-4`, `clinica-1` e os `alt` certos; grafismo em 0.17. **O celular não foi visto pelo Claude** (a janela não reduziu); abaixo de `lg` vale a medição do Codinho e a conferência do Alan.
- **Revisão visual do Alan** no navegador, local.
- **Erro da instrução, pego pelo Codinho:** o complemento das fotos chamava a `espaco-5` de "recepção". Não é; a foto mostra a sala com mesa e poltronas. O `alt` do site já estava certo (seguiu o repo); a frase da copy foi corrigida antes do commit.

### Pendências reconhecidas
- **`espaco-4` a 375 px:** o braço direito do sofá encosta na borda da célula quadrada. Legível; ajustar o `object-position` só se a gestora apontar.
- **Opacidade do celular é palpite calibrável:** a gestora disse "muito marcado ainda" e a diferença de 0.17 para 0.10 é sutil a olho. Se voltar, o ajuste é o token.
- **Varredura sobre o build com env: 40 ocorrências** nos três artigos do Sanity (caneta 27, comer emocional 7, efeito sanfona 6), nenhuma no código. Mesma pendência da v0.7.1; a config própria do blog entra antes de tirar o `noindex`.
- **Next com alerta de vulnerabilidade:** o `SecurityFatalError` bloqueou a primeira tentativa dos três builds desta rodada (Next 16.4.3); mesma pendência da v0.7.0. Upgrade em rodada própria.
- **Aviso do editor em `Espaco.tsx`** sobre forma canônica de classes (`aspect-[16/10]` e afins): já existia, ficou como está.
- **Grafo (`graphify-out/`) não atualizado,** por decisão do Alan, como nas duas releases anteriores.
- Demais pendências da v0.7.0 seguem vivas (foto do hero, Lighthouse, iOS Safari, anchor positioning em Firefox, webhook de revalidação).

### Decisões relacionadas
- Decisão 017 — Artigos do blog não são divididos.
- Decisão 015 — Grafismo só na abertura (esta release afina a intensidade no celular pelo item 5).
- Decisão 016 — público da Dra. sem faixa etária (item 5) e exceções por frase exata (item 2), ambos preservados.

---

## v0.7.1 — 2026-11-23

### Grafismo 5 fora das aberturas: Equipe, post, Atendimento on-line e 404 passam ao grafismo 3

Correção sobre a v0.7.0, no mesmo dia do merge. A gestora viu em produção (iOS e desktop) que em `/equipe` e nos posts do blog a abertura mostrava arcos soltos e uma linha terminando no meio da tela, atrás do logo, no lugar de um grafismo da marca. Causa: o grafismo 5 tem 100 a 104svh de altura e, preso a uma abertura curta (Decisão 015), só o topo da arte cabia. Erro da instrução do lote B, que mandou herdar `topo` e `altura` da camada global sem conferir se cada arte cabia na abertura. `/atendimento-online` e o 404 tinham o mesmo defeito e entraram na correção antes de alguém ver.

### Alterado
- **`lib/conteudo/grafismos.ts`:** `equipe`, `atendimento`, `post` e `nao-encontrado` passam de `nome: "5"` para `"3"`, com os valores da abertura de `/blog` (`topo: 8, altura: 88, alturaMobile: 50, sangria: 4`), que é a que a gestora usou como exemplo. Nenhum ajuste por página foi necessário. `opacidade` de cada uma não mudou (1, 1, 0.7, 0.8). Sete das onze páginas usam agora o grafismo 3; as outras quatro (Home, Método, Dra. Mayara, Contato) seguem com o 4.
- **Grafismo 5 sem uso em abertura.** `"5"` continua em `NomeGrafismo` e `public/marca/grafismo-5.svg` continua no repo: é arte da marca. **TRAP:** voltar a usá-lo pede composição própria (escala e posição) para a forma inteira caber na abertura; copiar os valores de outra página repete o defeito.

### Validação (β)
- **Codinho, local:** nas quatro páginas, a 375 e 1440 px, a folha do grafismo 3 aparece como em `/blog` e nada passa da abertura; a mais curta é `/atendimento-online` a 375 px, com 390 px de altura (a de `/blog` tem 525). Post conferido no artigo real `efeito-sanfona-por-que-o-peso-volta`.
- **Sete páginas restantes:** 0 pixel diferente da `main`, tolerância zero, nas duas larguras. Geometria de texto e imagem igual nas 11 páginas; nas quatro alteradas, a diferença de pixel fica só dentro da área do grafismo.
- Lint e format:check limpos; build sem env com varredura de 141 arquivos e 0 ocorrências; `test:varredura` nas duas etapas.
- **Revisão visual do Alan** no navegador, local.

### Pendências reconhecidas
- **Varredura sobre o build com env falha: 40 ocorrências**, todas no HTML dos três artigos do Sanity que esse build gera (nomes de medicamento, "TCC", "psiquiatr", números com kg). Nenhuma está no código. É a pendência da v0.7.0 (Decisão 016, item 6) deixando de ser futura: o CI passa porque roda sem env; quem rodar o gate com env, localmente ou num CI que ganhe as variáveis, vê vermelho. A config própria do blog precisa entrar antes da Fase 7, não só no Lote 3b.
- **Next com alerta de vulnerabilidade:** o `SecurityFatalError` bloqueou a primeira tentativa dos três builds desta rodada; mesma pendência da v0.7.0. Upgrade em rodada própria.
- **Sete de onze aberturas com o mesmo grafismo:** escolha desta correção (o 3 é o único provado em abertura curta). Reavaliar o 4 nas aberturas curtas só com captura.
- **Grafo (`graphify-out/`) não atualizado,** por decisão do Alan, como na v0.7.0.
- Demais pendências da v0.7.0 seguem vivas (foto do hero, Lighthouse, iOS Safari, anchor positioning em Firefox, webhook de revalidação).

### Decisões relacionadas
- Decisão 015 — Grafismo só na abertura (esta release corrige a composição, não a regra).
- Decisão 016 — a pendência da varredura com env decorre do item 6.

---

## v0.7.0 — 2026-11-23

### Revisão v3 da cliente: grafismo só na abertura, página da Dra. Mayara no texto dela, pop-up da Beatriz, blog com os três primeiros artigos

Fecha a rodada pós-prévia 2: os nove itens do `REVISÕES SITE_V3` (gestora, 16/11) e as respostas dela em 19/11. Quatro lotes do Codinho no PR #1 (`revisao-v3`), em sessão remota: A `c816885`, B `e647fe8`, C `ea90e2a` e o fecho D; fotos em `50a0765`. Primeira release por PR, com commit do agente em branch e merge humano. Zero dependência nova. Um client component a menos (`Mundo`). Copy v1.3.2 → v1.4.2.

### Adicionado
- **Pop-up da Beatriz Nietsche:** sétimo pop-up da Equipe, seis blocos e a frase, com `titulos.primeiraConsulta` = "Como são os primeiros encontros" (mesmo mecanismo da Talita). A formação cita a técnica por decisão da gestora (Decisão 016); na varredura é exceção por frase exata.
- **`/dra-mayara-brasil` reescrita no texto da própria Dra.** (`Bio profissional`, 16/11), em primeira pessoa: O que atendo e para quem · Como é a primeira consulta · O que não faço e não prometo · Por que escolhi essa área · Formação · frase em destaque. Componentes novos em `components/dra-mayara/`: `SecaoProsa`, `Frase`, `conteudo.ts`. "1h30" continua existindo só nesta página.
- **FAQ de `/emagrecimento` com oito pares:** retorno, plano de saúde, formas de pagamento e acompanhamento depois da primeira consulta. Primeira informação comercial do site (formas de pagamento), pedida pela cliente.
- **Blog com conteúdo:** quatro categorias, a autora (área Medicina) e três artigos publicados no Sanity da clínica pelo conector, em 19/11, com capa: `caneta-emagrecedora-quando-faz-sentido`, `comer-emocional-e-compulsao-alimentar`, `efeito-sanfona-por-que-o-peso-volta`. Capas em gravura de traço fino, bege sobre `#3F4F4F`, 1920×1080 (padrão dos posts da gestora no Instagram). A tabela comparativa do segundo artigo virou três listas: o `body` do schema aceita bloco e imagem, não tabela. Ficha SEO de cada artigo foi para `seoTitle`, `seoDescription` e `slug`. A seção Blog da Home passou a aparecer sozinha (regra do Lote 1: sem post, não renderiza).
- **Três fotos:** `equipe-arthur.jpg` (substituída, `posicao` "50% 12%"), `espaco-4.jpg` e `espaco-5.jpg` na grade do Espaço de `/clinica` (`object-position` 50% 60% e 55% 50%).
- **Exceções novas em `permitidos` da varredura** (frase exata): "Não prometo resultado garantido nem emagrecimento milagroso", "ou só por estética", "com formação em Terapia Cognitivo-Comportamental (TCC)". Nenhuma regra de `proibidos` saiu.

### Alterado
- **Grafismos: um por página, só na abertura, pulsando devagar** (Decisão 015, substitui a camada global da v0.6.0). `lib/conteudo/grafismos.ts` passa a ter um grafismo por página (o que era `trecho: 0`), sem `trecho` nem `ondas`. O invólucro é `absolute` no `<main>` e termina no topo do elemento seguinte à abertura por **anchor positioning** (`anchor-name` nesse elemento), com `overflow: clip`; a `Secao` segue sem stacking context. Tokens em `app/globals.css`: `--mov-grafismo-opacidade: 0.17` (metade do 0.34 anterior), `--mov-grafismo-pulso-min: 0.7`, `--mov-grafismo-pulso-ciclo: 7s`; o pulso mexe só em `opacity`. Uma cópia só, marrom em `multiply` (as 11 aberturas têm fundo bege). **TRAP:** navegador sem anchor positioning não mostra grafismo; foi escolha (sem a âncora ele vazaria para as seções seguintes), não esquecimento.
- **`Nevoa` só nas aberturas** (8 `Abertura.tsx`, `Hero`, `Post`, 404): saiu de 32 componentes (30 em todo o site e 2 da Dra. Mayara, que foi reescrita) e do `Faq`, sem mudança de geometria.
- **Hover dos cards de Áreas, Manifesto, Diferenciais e Quem faz parte:** sem fragmento de grafismo; passam a mostrar a sombra do `hover-eleva`, que o `overflow: clip` do `hover-acende` recortava. Mesmo hover dos cards da Equipe e do blog.
- **Textos da Equipe:** descrição da área Medicina e resumo do card da Dra. Mayara (itens 7 e 8 do documento).
- **Público da Dra. Mayara é "adultos", sem faixa etária, no site inteiro** (regra global na copy v1.4.1; o texto dela trazia idade mínima).
- **Sprite de grafismos:** cada página emite só o símbolo da própria composição; a prop `sprite` saiu (lote D).

### Removido
- **`components/layout/Mundo.tsx`** e as variáveis `--mx`/`--my`: o cursor só alimentava o drift e o tilt da camada global. O único JavaScript de movimento do site passa a ser o `AoEntrar`.
- **Movimento da camada global:** parallax, tilt por scrub, rotação lenta, drift, tilt do cursor, janelas `sticky`, cópia bege em `screen`.
- **Grafismo do rodapé e `hover-acende`:** `acende`, `recorte-1` a `recorte-5`, `--mov-acende-*`, `MAX_RECORTES`, `footer-grafismo`, `--mov-footer-*` (71 linhas de CSS no lote C); componente `Grafismo` e as props de cor, recorte e inline (ficam `lerSvg`, `ID_SIMBOLO` e `marcacaoSvg`; `NOMES_SVG` saiu no fecho do lote D); prop `indice` do `CardArea`.
- **`components/dra-mayara/Sobre.tsx` e `ComoEAConsulta.tsx`.**

### Validação (β)
- **CI verde** em cada lote (Lint, build e varredura). Varredura: 141 arquivos, 0 ocorrências; `test:varredura` 2/2; lint e format:check limpos.
- **Grafismo só na abertura:** capturas de página inteira com e sem a camada, 10 páginas a 375 e 1440 px; abaixo do limite da abertura, diferença zero nas 20 combinações. Pulso medido: 1,00 → 0,70 → 1,00 em 7 s; com `prefers-reduced-motion`, parado.
- **Geometria dos textos:** zero diferenças contra a base de cada lote em 10 páginas a 375 e 1440 px, fora da página da Dra. Mayara, do FAQ (cresceu) e de um `<p>` do Contato (a caixa alargou sem a `Nevoa`; texto na mesma posição).
- **Círculo Maya:** tirar o disco verde muda cerca de 400 pixels em 1/255 na borda do símbolo; o disco ficou e a captura final é idêntica à base em 375, 768 e 1440 px.
- **Blog em produção** (`clinica-maya-site.vercel.app/blog`, conferido no navegador em 19/11): três cards, cinco chips, "Por Medicina", capas carregando; página de post com H1, autoria, listas e links internos. A lista levou cerca de cinco minutos para sair do estado vazio (ISR de 60 s sem webhook).
- **Revisão visual do Alan** no preview do PR: sem ajuste.

### Pendências reconhecidas
- **Foto do hero da Home (item 4 do documento):** adiada pelo Alan para depois do merge; ele leva as opções à gestora.
- **Varredura não cobre o Sanity** (mesma pendência da Decisão 002, item 5). Os três artigos têm termos que `proibidos` veta no site institucional (nomes de medicamento, "TCC", "psiquiatr", números com kg), liberados pela gestora para o blog (Decisão 016). **A varredura no publicar do Lote 3b precisa de config própria para o blog**, senão recusa os artigos que já estão no ar.
- **Sem webhook de revalidação:** post novo leva até alguns minutos para aparecer (Lote 3b).
- **Next com alerta de vulnerabilidade:** o build local se bloqueia uma vez a cada duas execuções (`SecurityFatalError`) e passa na repetição. Upgrade em rodada própria, antes da Fase 7.
- **Build com credencial real do Sanity** não foi rodado pelo Codinho (sem `.env.local` no ambiente dele); a produção na Vercel é a evidência.
- **Anchor positioning:** comportamento em Firefox não verificado; sem suporte, a página fica sem grafismo.
- **Herdadas da v0.6.0, ainda vivas:** Lighthouse mobile no domínio da Vercel não medido; iOS Safari não conferido; encarregado de dados e revisão jurídica da política; Dra. Beatriz Dalssasso sem dados e sem foto.
- **Fotos sem uso em `public/fotos/`:** `clinica-3.jpg`, `clinica-4.jpg`, `consultorio-1.jpg`, `consultorio-2.jpg`, `home-2.jpg` (esta aguarda a decisão do hero).
- **Mapa de movimento:** recebeu só a nota de status; a reescrita das seções de grafismo fica para quando o movimento voltar à pauta.
- **Grafo (`graphify-out/`) não atualizado nesta release,** por decisão do Alan; ele ajusta a dinâmica do grafo depois do merge.

### Decisões relacionadas
- Decisão 015 — Grafismo só na abertura.
- Decisão 016 — Exceção regulatória é da gestora; blog editorial tem regra própria.

---

## v0.6.0 — 2026-11-11

### Revisão v2 da cliente, grafismos originais em primeiro plano com névoa, pop-ups da Equipe

Fecha a rodada pós-prévia: as mudanças de conteúdo pedidas pela gestora e pela cliente em 09 e 10/11 (`REVISÕES SITE V2.docx`, `CV_EQUIPE.docx`, reunião de 09/11), a afinação 2 do Alan e a nova gramática dos grafismos. Quatro rodadas do Codinho em 10 e 11/11 no mesmo commit: Revisão v2 + camada global + pop-ups; teste A/B (névoa na Home × camada suave no Método); névoa no site inteiro; névoa em balão a 50%. Zero dependência nova; nenhum client component novo. Copy v1.3 → v1.3.2.

### Adicionado
- **`components/layout/CamadaGrafismos.tsx` + `lib/conteudo/grafismos.ts` — camada global:** os três grafismos originais (`grafismo-3/4/5`, sem espelhamento nem `clip-path` deformante) flutuam numa camada única por página, `sticky` dentro de um invólucro recortado ao `<main>`, z `CAMADA.grafismoGlobal` (10) em `lib/camadas.ts`: acima de todos os fundos, abaixo de texto, card e foto. Composição por página em `GRAFISMOS` (Home 4/3/5 a 0/50/100% do curso; A Clínica 3/5/4; Equipe 5/3/4; Método 4/3/5; Emagrecimento 3/4/5; Dra. Mayara 4/5; Atendimento 5/3; Contato 4/3; Blog, post e 404 um só). Duas cópias por grafismo trocam a cor conforme a folha: marrom em `mix-blend-mode: multiply` (`--mov-global-marrom` 0.34, aparece em bege e creme) e bege em `screen` (`--mov-global-bege` 0.27, aparece no verde), acompanhando o canto arredondado pixel a pixel sem repintura. Tokens: parallax 0.3 (0.15 no toque e abaixo de `lg`), curso 160svh, inclinação 4° por scrub (somada aos 6° do cursor), perspectiva 1400px; no máximo dois grafismos por tela. **Regra das pontas:** os três originais têm o corte na borda esquerda da arte, então toda a camada ancora à esquerda; à direita o corte ficaria no meio da tela. TRAP: `position: fixed` faria os grafismos aparecerem sobre o footer na cortina; por isso `sticky` recortado ao `<main>`.
- **`components/ui/Nevoa.tsx` — névoa em balão (Decisão 012):** todo bloco de texto corrido diretamente sobre a folha recebe um balão da cor do fundo (`--fundo-atual`, declarado pela `Secao` por variante de fundo) a 50% (`--nevoa-opacidade`), que atenua o grafismo à metade atrás das letras. Um balão por filho direto, na largura do filho (`fit-content`; 1056 elementos de texto comparados em 11 páginas × 4 larguras, zero mudança de posição, tamanho ou quebra), encostados verticalmente na metade do `gap`/`mt-*` sem sobreposição (duas névoas a 50% somariam 75% e virariam faixa); rampas suaves só nas bordas externas; grupos (`div`/`header` só com texto) repassam a pintura aos filhos até três níveis. Nove camadas de `background`, sem máscara, filtro, sombra ou JavaScript. Tokens: `--nevoa-extravaso` 1.4rem (2.8rem a partir de `lg`), `--nevoa-nucleo` 0.5, `--nevoa-lateral = min(extravaso, folga do Container ou margem lateral)` (1rem < 640px, 1.4rem até 1023, 2.5rem até 1320, 2.8rem acima) para o balão nunca passar da borda da folha. API: `elemento` (`div` padrão; `article`, `ul`, `h1`, `h2`, `p` quando o próprio texto é o bloco). TRAP: o CSS não lê `gap`; o valor vem de uma tabela de classes Tailwind (`gap-*`, `mt-*`) no `globals.css`; **todo `gap` ou margem novo dentro de um bloco com névoa tem que entrar nessa tabela.** TRAP: depende de `:has()` (Firefox < 121, Safari < 15.4 não pintam o balão em blocos; em elemento único funciona).
- **`components/equipe/PopupProfissional.tsx` — pop-ups da Equipe (Decisão 013):** `popover` nativo, mesma casca do modal da política, renderizado na página (server component, conteúdo no HTML): cabeçalho igual ao card, blocos da bio com `<h3>` cujo título vem dos dados (padrão por chave; Talita usa "Como é a primeira sessão"), frase em Lora itálico, rodapé "Agendar consulta" → `/contato#agendar` e "Voltar para a equipe" (`popovertargetaction="hide"`), entrada por `@starting-style` (250ms, 12px). `CardProfissional` com três estados: botão `popovertarget` esticado pelo card por `::after` (seis: Arthur, Tânia, Alexandra, Gabriella, Bianca, Talita), link para `/dra-mayara-brasil` (Dra. Mayara; "1h30" só existe lá) e estático (Beatriz Nietsche, sem bio longa). O `@` fica fora do elemento clicável. Bios em `lib/conteudo/equipe.ts` a partir da copy v1.3.1/v1.3.2, editadas para o tom e para o regulatório.
- **`components/home/Avaliacoes.tsx` + `lib/conteudo/avaliacoes.ts`:** "O que dizem as pacientes", três avaliações do Google (Joice F., Elisa, Marivone M.), sem estrelas, nota ou logotipo, botão em nova aba com `rel="noopener noreferrer"`. A palavra "depoimento" é vetada pela varredura: "avaliação" em código e `aria-label`.
- **`components/emagrecimento/ConhecaDra.tsx`**, **`components/dra-mayara/Sobre.tsx`, `ComoEAConsulta.tsx`, `Formacao.tsx`** (textos da Revisão v2).
- **`lib/conteudo/clinica.ts`:** razão social, CNPJ e inscrição CRM-SC PJ nº 11127; "Inscrição CRM-SC nº 11127" no rodapé das 11 páginas e CNPJ na política (CFM 2.336/2023).
- **`public/fotos/`:** `consultorio-1.jpg`, `consultorio-2.jpg`, `metodo-1.jpg`, `equipe-alexandra.jpg`, `equipe-gabriella.jpg`, `equipe-beatriz.jpg` (HEIC → JPEG, lado maior 2000px). TRAP: o bridge de arquivos injeta manifesto C2PA (APP11 em JPEG, `<metadata>` em SVG); removido antes de entrar.
- **`.prettierignore`:** `.claude/` (escrito pela ferramenta) e `graphify-out/` (gerado); `format:check` passa no repo inteiro (já falhava em `c1a3d1b`).

### Alterado
- **`components/ui/Secao.tsx`:** a `<section>` não recebe mais `transform` nem `opacity` (nem `isolation`): o recuo da folha (0.97/0.9) e a translação de "presa pela borda inferior" vão para o `div` de fundo e para o `Container` separadamente, mesma timeline; `--fundo-atual` por variante; slot `simbolo` só para o Círculo Maya decorativo (o slot de grafismo por seção saiu de todas as páginas). Folhas de pilha viram cartas opacas em z 20. Círculo Maya da Home e de A Clínica com disco verde opaco atrás (regra 9 do mapa). Capa sem `sticky` (criava stacking context): o hero rola com `overflow: clip` e fundo e Container descem por translação; `.capa-esmaece` leva o bloco de texto de 1 a 0 enquanto a próxima folha cobre; com reduced-motion rola normal. Máscara da foto 5:4 no desktop e 4:3 no mobile (fachada `clinica-1.jpg`).
- **Pilhas:** Como começa com trajeto 50svh e folha `min(50svh, 30rem)` (o passo 3 chega em uma viewport); Pilares com 55svh, recuo 0.95/0.85, sombra mais forte, superfícies alternadas (verde / verde com cartão creme), número `--text-display` bege sobre verde e verde sobre creme, nenhum grafismo dentro.
- **Etapas (Método) e Como funciona (Atendimento) — coreografia por tempo (Decisão 014):** antes a linha se desenhava em ~370px de rolagem com a seção ainda entrando e os números faziam pop juntos; agora dispara uma vez a três quartos do trilho na tela: linha em 1,4s (`--mov-linha-dur`), pop quando a linha alcança o número, card desliza 24px 160ms depois; abaixo de `lg` sem linha, por item. **Estado inicial vem do CSS** desde o primeiro paint, sob `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)`; o JavaScript só troca o atributo. Mesma correção nos pops dos passos da Home, pilares, números do trilho abaixo de `lg` e anéis/palavras do Círculo Maya. Carga fria a 1440×900 no Atendimento: antes o trilho aparecia pronto aos 368ms e recomeçava do zero aos 684ms; agora escondido aos 309ms e disparado aos 489ms, sem quadro "pronto".
- **Conteúdo (copy v1.3, seção "Revisão v2"):** Home sem a seção Dores, faixa Emagrecimento com texto novo, hero com a fachada; cards de área sem nomes de profissionais; Espaço de A Clínica com consultório e sala capilar; Equipe com 8 profissionais (Bianca **Folzke**; Dr. Arthur Hank, CRM-SC 18646, RQE 16250; Alexandra, Gabriella e Beatriz com foto; Dra. Beatriz Dalssasso não entra); Método com `metodo-1.jpg`; Emagrecimento com abertura e Porta de entrada novas ("deixar somente" a frase nova, conferido com o documento da gestora) e card "Conheça a Dra. Mayara"; Dra. Mayara com Sobre, Como é a consulta e Formação (substituem Trajetória, Como ela atende e Formação e registro).
- **`components/ui/Grafismo.tsx`:** sem `scaleX(-1)` e sem recorte que altere a forma; `hoverAcende` mantém o fragmento. Footer: grafismo-5 à esquerda (corte fora da tela), círculo à direita.
- **Chamadas finais (Home, A Clínica, Atendimento, Emagrecimento, Equipe, Método):** botão sólido envolto em `div.flex` para o balão não pintar sobre o fundo do botão; `MOV.pulsar` passou para o invólucro (já sobrescrevia o reveal do botão; movimento idêntico na comparação de geometria).

### Removido
- `components/home/Dores.tsx`, `components/ui/CardDor.tsx`, `lib/conteudo/dores.ts`; `components/dra-mayara/Trajetoria.tsx`, `ComoAtende.tsx`, `FormacaoRegistro.tsx`.
- `public/marca/campo-1.svg`, `campo-2.svg` (os "campos de linhas" eram as linhas que a cliente não quis; item 6 da Decisão 011 cai) e `corpo-mente-espirito-*.png` (pendência da v0.5.0).
- Slots de grafismo por seção, espelhamento de grafismos, wipe do hero, fragmento "C4".
- **Plano B** do teste A/B (intensidade da camada por página, `data-grafismos="suave"`, 0.20/0.16 no Método): avaliado pelo Alan em 10/11 e removido inteiro; composição por página continua sendo o ponto de extensão, intensidade por página não.

### Validação (β)
- **Codinho, 4 rodadas (10 e 11/11):** em cada uma `build` com e sem `.env.local`, `lint`, `format:check` (repo inteiro a partir da 2ª), varredura (140 → 141 arquivos, 0 ocorrências, com as bios), `test:varredura`, `graphify update .`. HTML gerado: Home sem Dores e com 3 avaliações; cards de área sem nomes; "Inscrição CRM-SC nº 11127" nas 11 páginas; Equipe com 6 `[popover]`, card da Dra. como link, Beatriz sem botão; "1h30" só em `/dra-mayara-brasil`; CNPJ na política. `getComputedStyle` de toda `<section>` de todas as páginas, a cada 250–300px de rolagem, parada e rolada: `transform: none`, `opacity: 1`, `isolation: auto`. `grep` de `scaleX(-1)`, `campo-`, `corpo-mente-espirito`, `data-grafismos`, `intensidade`, "teste A/B": zero.
- **Névoa:** invisibilidade com a camada oculta por diferença de pixels, 11 páginas × 1440/375: 0 pixel diferente na área da névoa em 10 páginas; Método/Etapas com ≤ 4 níveis por canal (gradiente do fundo) e ~4 pixels de antialiasing no canto arredondado a 375. Perfil de emenda com listras de teste: 0,49–0,50 linha a linha em toda emenda (faixa cairia a ~0,25, buraco subiria a 1,0); camada real deslocada sobre a emenda eyebrow/título do hero: 0,46–0,51 a 1440, 0,48–0,50 a 375. Sobreposições entre balões: 0 em todas as páginas. Contraste do grafismo dentro do balão: 0,49–0,50 do original.
- **Teste A/B (10/11):** Home com névoa × Método com camada a 0.20/0.16; Alan escolheu A ("o B quase não muda nada que valha a pena") e pediu névoa 30% mais discreta; depois, com o hero carregado e parado lendo como card, pediu balão por elemento a 50% (desenho dele). A hipótese de que a transparência ao rolar vinha do recuo da folha estava errada para a Home (é a `.capa-esmaece`) e certa para as demais páginas (0.9 × 0.5).
- **Lighthouse mobile local (Kaspersky), inconclusivo:** controle 66/77/80/80, névoa 66/74/74/75, névoa só fora do hero 74/77/80/74; LCP 4,4–5,4 s em **todas** as variantes, inclusive controle, com a pintura da foto do hero alternando entre ~1,2 e ~2,0 s. Não dá para atribuir custo à névoa; medir na Vercel.
- **Alan, 10 e 11/11:** revisão visual das quatro rodadas; a última "em tudo que revisei ficou perfeito". **Claude, 11/11:** hero da Home carregado e parado conferido no Chrome: balão escalonado, grafismo à metade atrás do texto.
- Página de post conferida com dados de teste numa rota temporária (apagada antes dos builds finais): o dataset do Sanity continua sem post publicado.

### Pendências reconhecidas
- **Lighthouse no preview da Vercel ainda não medido** (gate da Decisão 010; herdada da v0.5.0). Suspeito novo: LCP da foto do hero (`img.capa-foto`), 1,2–2,0 s de pintura local; se confirmar na Vercel, é a primeira correção pós-aprovação.
- **iOS Safari não testado** (herdada): cortina, `100svh`, `mix-blend-mode` da camada e `:has()` da névoa.
- Navegador sem `:has()` fica sem balão em blocos (texto legível, grafismo passa inteiro atrás). Aceito.
- Risco residual da coreografia por CSS: com JavaScript habilitado e o bundle falhando, trilho e números ficam escondidos (a navegação também falharia).
- Tabela de `gap`/`mt-*` da névoa é manutenção manual (TRAP acima).
- `CirculoMaya` e Dra. Mayara: hipótese do piscar corrigida por padrão; só as Etapas tiveram medição antes/depois.
- **Conteúdo (gestora/cliente):** bio longa da Beatriz Nietsche; decisões sobre a Talita (títulos e práticas de terapia, especializações, foco do mestrado, sexualidade, on-line fora da clínica, tudo fora por filtro regulatório; registradas na copy v1.3.2); história da Bianca sem os nomes do diagnóstico, cirurgia e medicamento (confirmar com ela); Dra. Beatriz Dalssasso (dados e foto); ficha do Google ainda se chama "Clínica Maya Saúde Integrativa"; encarregado de dados da política; 3 posts reais; categorias e autoras no dataset (3b); geografia das campanhas; favicon; plano da Vercel (decisão era ~10/11, agora vence com o go-live).

### Decisões relacionadas
- Decisão 008 — Camadas por z-index: estendida com `grafismoGlobal` (10) e seções sem `transform`.
- Decisão 011 — Linguagem de movimento v1: itens 6 (campos de linhas) e 11 (Equipe sem clique) substituídos.
- Decisão 012 — Grafismos originais em camada global com névoa em balão.
- Decisão 013 — Pop-ups da Equipe por `popover` nativo, três estados do card, bios pelo filtro regulatório.
- Decisão 014 — Estado inicial de coreografias vem do CSS (`scripting: enabled`); JavaScript só dispara.

---

## v0.5.0 — 2026-10-30

### Fase 4: o site ganha camadas e movimento, CSS-first, sem biblioteca; afinação 1 incluída

Fecha a Fase 4 (plano v1.6, Decisões 010 e 011) em duas rodadas no mesmo commit: a primeira ligou capa, pilhas, parallax, reveals e hover em todas as páginas; a afinação 1, após revisão visual do Alan em 30/10, pôs folha em toda fronteira de seção, Círculo Maya em SVG que se monta ao vivo, campos de linhas em deriva contínua, CTA em cortina sobre o footer, voltar ao topo e política em modal. Zero dependência nova; dois client components de movimento (`Mundo`, `AoEntrar`).

### Adicionado
- **`lib/movimento.ts` + bloco de tokens `--mov-*` em `app/globals.css`:** durações (reveal 600ms, hover 200, FAQ 250, menu 250, wipe 1200; carga 200 + 80ms), curva `cubic-bezier(0.22, 1, 0.36, 1)`, reveal 24px com janela `entry 10–45%` e stagger de 5% por filho (até 8), mask `entry 0–60%`, parallax mundo 0.3 / frente 0.6 / mídia 0.9, drift 8/14px, tilt 6°, perspectiva 900px, folhas (`--mov-folha-sobre: 14svh`, `--mov-folha-raio: 32px`, recuo 0.97/0.9), pilha (`--mov-stack-trajeto: 65svh`, folha `min(56svh, 32rem)`), capa (foto 0.94), círculo (`--mov-circulo-traco: 7.8`), campos (ciclo 100s), CTA (`--mov-cta-min: 70svh`), voltar ao topo (`--mov-topo-some: 70svh`), header (gatilho 80px, 96 → 72px). Tudo sob `@supports (animation-timeline: view())`; bloco único de `prefers-reduced-motion` no fim.
- **`components/layout/Mundo.tsx` (client, 1,8 KB):** em `pointer: fine` e sem reduced-motion, escreve `--mx`/`--my` amortecidos por rAF; `drift` e `tilt3d` são CSS.
- **`components/layout/AoEntrar.tsx` (client, ~1 KB):** IntersectionObserver a 20%, marca `data-entrou` uma vez; só para pops de tempo (Decisão 011, item 10).
- **`components/ui/CirculoMaya.tsx`:** três `<circle>` em stroke e três `<textPath>` em Lora itálico, um `<svg>` por anel para o 3D; geometria calibrada sobre o PNG (97% dos pixels do traço a menos de 4px a 1000px); monta por tempo (600ms por anel, 150ms entre eles), desmonta por `exit`; sem JS ou sem suporte fica montado. Substitui `corpo-mente-espirito-*.png` em todo o site, footer incluído.
- **`components/ui/LinhaDesenhada.tsx`, `ProximaFolha.tsx`, `TituloDesencontrado.tsx`, `SpriteGrafismos.tsx`, `components/layout/VoltarAoTopo.tsx`, `components/politica/ConteudoPolitica.tsx`.**
- **`public/marca/campo-1.svg`, `campo-2.svg`:** campos de linhas orgânicas gerados em vetor (5,4 e 4,2 KB), linhas que nascem e morrem fora do `viewBox`; aplicados por `mask-image`, deriva ±2%/±1° em 100s, parallax 0.2.
- **Cortina do footer:** footer `sticky; bottom: 0; z-index: -1`, `<main>` opaco com sombra, estendido por trás do header (no mobile o footer é mais alto que a viewport e vazava pela transparência). Grafismo do footer com parallax inverso nos últimos 70svh.
- **Voltar ao topo:** aparece após 100svh e some 70svh antes do fim por `scroll(root)`; `visibility` tira o clique; `id="topo"` no header (o 404 global monta o próprio `<main>`). Textos novos: "Voltar ao topo", "Fechar", "Voltar ao formulário".
- **Política em modal:** `popover` nativo com `role="dialog"`, aberto pelo link do formulário de contato; conteúdo compartilhado com a página; sem suporte, o link leva à página.

### Alterado
- **`components/ui/Secao.tsx`:** toda seção é folha: fundo com canto 32px e sombra para cima; a seção N fica presa pela borda inferior enquanto N+1 sobe 14svh (translação por `view()` própria, range `cover calc(100% - 100dvh)`), recua a 0.97 e o `Container` esmaece a 0.9; primeira seção de cada página não recua; padding inferior +14svh. Variante `folha="pilha" | "capa"`. TRAP: o esmaecer vai no `Container`, não na folha, senão na pilha a folha de trás vaza pela da frente. TRAP: o minificador do Turbopack imprime `exit 100%` como `exit 0%`; usar `exit 99.9%`.
- **Hero (`components/home/Hero.tsx`):** desktop `sticky` real em `100svh` (foto limitada a `100svh − 10rem`), foto recua 0.94 e sobe 5% na máscara, texto esmaece e sobe 24px, grafismo inclina; relógio `--pos-capa` na timeline de Áreas com `timeline-scope` no `<main>`, range `cover 0% → cover 100dvh`. Mobile: translação por borda inferior com parallax da foto. LCP continua a foto, sem `maskReveal`.
- **Pilhas (Como começa; Pilares):** trajeto 65svh por folha, folha `min(56svh, 32rem)` no desktop; grafismo-3 repetido por folha na timeline da pilha, lido como um só.
- **`Grafismo.tsx`:** props `parallax`, `drift`, `tilt`, `scrub`, `wipe`, `recorte` (clip-path 1 a 5 para o `hoverAcende`), `acende`, `inline`; rotação lenta ±1,5° em 40s; pontas cortadas reposicionadas (grafismo-3 espelhado onde ancora à direita; grafismo-4 no canto inferior ou espelhado; grafismo-5 a 128px acima das aberturas).
- **`Header.tsx`/`Navegacao.tsx`:** `sticky`, fundo e borda no `::before` com opacity e `scale-y`, conteúdo em `translate`, logo em `scale` (nada de altura animada); sublinhado do ativo cresce da esquerda; itens do menu mobile em stagger; `scroll-margin-top` 72px com suporte, 80/96 sem.
- **Todas as páginas:** cards com entrada `rotateX` 8°→0 e hover `perspective(800px) rotateX(2°) translateY(-4px)` (sombra em pseudo-elemento), títulos e eyebrows com `rotateX` 10° pela base, números com pop 0.6→1.04→1 via `AoEntrar`, `hoverAcende` em Áreas, Manifesto, Diferenciais e Quem faz parte; chamadas finais como folha de 70svh com `TituloDesencontrado`; Etapas (Método) e Como funciona (Atendimento) como linha do tempo com `LinhaDesenhada`; FAQ com `grid-template-rows` + `@starting-style`; barra de progresso de leitura no post por `scroll()`; Equipe centralizada (trilhas de 22rem), cards sem affordance de clique, ponto de extensão das bios comentado; Método com padding compacto em torno da pilha e card "O que a gente quer entender" ao centro vertical da coluna; Emagrecimento recebeu folhas, profundidade e campos (as classes do mapa §3 já estavam aplicadas; faltava plano, não movimento).
- **`.mascara`** usa `overflow: clip` (`hidden` vira scroll container e zera o `view()` da foto). Borda das seções creme passou da `<section>` para o `div` do fundo.
- `public/marca/grafismo-{3,4,5}.svg` re-traçados com metade dos pontos: 22,6 → 7,2 KB, 50,1 → 17,0 KB, 13,5 → 4,5 KB. `docs/mapa-movimento-v1.md` v0.4.

### Validação (β)
- **Codinho, 30/10 (afinação 1):** `build` com e sem `.env.local` (sem env, só os quatro `console.warn` do Sanity), lint, `format:check`, varredura (139 arquivos, 0 ocorrências), `test:varredura` OK. Nenhuma dependência nova; clients: `Navegacao`, `FormularioContato`, filtro do blog, `Mundo`, `AoEntrar`. Reduced-motion e navegador sem suporte verificados por emulação: nenhuma animação ativa, popover e voltar ao topo funcionam, folhas empilham por fluxo. Geometria do Círculo: 97% dos pixels do traço do PNG a menos de 4px do SVG. Gravações (MP4/GIF) de Home, Método, Equipe e Emagrecimento a 1440 e 375 no build final; capturas do Círculo em quatro momentos, sobreposição SVG × PNG, CTA, popover, Equipe, "O que a gente quer entender", grafismos antes/depois.
- **Lighthouse mobile local (Kaspersky, valores absolutos são da máquina; vale a diferença):** Home 0.78 → 0.77 (LCP 4,5 → 5,0 s), Método 0.80 → 0.77, Equipe 0.81 → 0.82, Emagrecimento 0.97 → 0.94. HTML gz: Home 45,0 → 46,9 KB, Método 39,9 → 41,9, Equipe 38,3 → 40,0, Emagrecimento 38,9 → 40,7 (campos por `mask-image`; inline custavam +10 KB gz pelo payload RSC duplicado). LCP da Home continua `img.capa-foto`. **O gate ≥ 90 só se mede no preview da Vercel** (ver pendências).
- **Alan, 30/10:** revisão visual página a página; aprovou a rodada com "coisinhas" para uma afinação 2.

### Pendências reconhecidas
- **Lighthouse no preview da Vercel ainda não medido** (Fase 4, gate da Decisão 010); medir no domínio de produção após este push, antes do pacote da Fase 6.
- **iOS Safari não testado** (sem dispositivo): cortina do footer, `sticky` da capa e `100svh`.
- `app/not-found.tsx` não recebeu nada da afinação e herda header, cortina e botão pelo CSS global; conferir visualmente.
- Afinação 2: lista do Alan após nova rolagem.
- `corpo-mente-espirito-*.png` continuam em `public/marca/` sem uso; remover no próximo lote que tocar `public/marca/`.
- Herdadas vivas: bios da Equipe (conteúdo da gestora, prazo era 16/10), Dr. Arthur, fotos e registros, Folske × Folks, trajetória e formação da Dra. Mayara, Pix no Atendimento, mapa embutido, jurídico da política, categorias e autoras no dataset (3b), favicon, CRM-SC e prova social, plano da Vercel até ~10/11.

### Decisões relacionadas
- Decisão 010 — Movimento CSS-first, zero biblioteca.
- Decisão 011 — Linguagem de movimento v1 (afinação 1).

---

## v0.4.0 — 2026-10-29

### Lote 3a: o site público fica completo para o preview; blog lê do Sanity e o contato abre o WhatsApp

Fecha o Lote 3a (plano v1.6, Decisão 007): Atendimento on-line, Blog público (lista e post), Contato com formulário que monta a mensagem do WhatsApp, 404 e Política de privacidade. Todas as rotas do menu e do footer agora existem. Nenhum backend, nenhum dado armazenado, nenhum post no dataset: a lista mostra o estado vazio.

### Adicionado
- **`app/(site)/atendimento-online/` + `components/atendimento/`:** cinco seções da copy v1.2; passos em `<ol>`; FAQ sobre o novo `components/ui/Faq.tsx`.
- **`app/(site)/blog/` e `blog/[slug]/` + `components/blog/`:** lista com abertura, chips de categoria e grade de `CardPost` com resumo; `revalidate = 60`; filtro **no cliente** sobre a lista já carregada (`FiltroCategoria.tsx`, provedor de contexto com duas folhas, para as seções continuarem server components com grafismo); a fileira de chips só aparece quando o dataset tem categoria. Post com `generateStaticParams` em try/catch (zero slugs hoje), `dynamicParams`, linha superior com categoria e minutos, data por extenso (`dataExtenso.ts`, `Intl` pt-BR), capa opcional, corpo em Portable Text (`PortableTextPost.tsx`: normal, h1→h2, h2, h3, h4, blockquote, listas, strong, em, underline, strike, code, link externo com `rel` seguro e interno via `next/link`, imagem via `urlFor` com dimensões do `_ref`), bloco de chamada em verde (mock), relacionados (até 3 da mesma categoria, senão recentes). Estado vazio: "Em breve, os primeiros textos da equipe.", frase exata em `permitidos` da varredura. **Dependência nova: `@portabletext/react` 8.0.1** (prevista desde o plano v1.3).
- **`app/(site)/contato/` + `components/contato/`:** dois cards de abertura, "Onde estamos" com link para o Google Maps (sem iframe), redes, e `FormularioContato.tsx`, segundo client component do site: chips como `<input type="radio">` em `<fieldset>`/`<legend>`, `type="tel"`, botão desabilitado sem nome (`aria-invalid` após sair do campo), mensagem literal da copy aberta em `wa.me` com `encodeURIComponent`. Nenhum `fetch`, server action ou `localStorage`.
- **404:** `app/not-found.tsx` compõe Header, `<main>` e Footer em volta do conteúdo de `app/(site)/not-found.tsx`, que também atende `notFound()` dentro de `(site)`. Estático, sem catch-all; `/nao-existe`, `/equipe/x/y` e `/blog/nao-existe` respondem 404 no `curl -I`.
- **`app/(site)/politica-de-privacidade/`:** texto base da copy v1.2 para revisão jurídica; linha "Vigente a partir de" só renderiza quando `politicaPrivacidade.vigenteDesde` (em `lib/conteudo/clinica.ts`, vazio) tiver data.
- **`components/ui/Faq.tsx`:** `<details>`/`<summary>` movido do Emagrecimento para a base; `components/emagrecimento/Faq.tsx` vira seção fina sobre ele.
- **`lib/conteudo/{atendimento,contato,politica,blog}.ts`**; `lib/sanity/queries.ts` com slugs, categorias e relacionados (só acréscimos).

### Alterado
- `components/layout/Footer.tsx`: link "Política de privacidade" na coluna Institucional (comentário "Lote 3" removido). `components/blog/CardPost.tsx`: recebe dados resolvidos, resumo e nível de título opcionais; `components/home/Blog.tsx` só mudou a chamada. `scripts/varredura.config.json`: uma frase em `permitidos`. `docs/copy-site-v1.md` v1.2 (+ bloco de chamada do post em verde, conforme o mock).

### Validação (β)
- **Codinho, 29/10:** `build` com e sem `.env.local` exit 0; `/blog` com revalidate 1m, `/blog/[slug]` SSG com zero slugs; sem env, só os `console.warn` esperados (Home · Blog, Blog · lista, categorias, post, slugs). Lint, `format:check`, varredura (126 arquivos, 0 ocorrências) e `test:varredura` OK. HTML: um `<h1>` por página; estado vazio em `/blog`; `/contato` com `id="agendar"`, 2 `<fieldset>`, 8 radios, `type="tel"`, `required`, botão `disabled`, zero iframe; política no footer de todas as páginas. `curl -I` 404 nas três rotas inexistentes. Formulário no Chrome headless: `href` decodificado = "Olá! Me chamo Maria Teste. Gostaria de agendar (on-line) com: Nutrição. Meu WhatsApp: (48) 99999-0000. Quero começar pelo acompanhamento nutricional."; só com nome = "Olá! Me chamo Ana Paula. Gostaria de agendar (presencial) com: Ainda não sei."; âncora `#agendar` a 80px (375) e 96px (1440) do topo. Auditoria 360 a 1920: sem rolagem horizontal; "viúvas" restantes são títulos de duas ou três palavras balanceados em duas linhas (não há como evitar sem `nowrap`); único ajuste, `whitespace-nowrap` em "on-line" na chamada final do Atendimento.
- **Console de desenvolvimento, lido nas sete rotas com e sem env:** nenhuma mensagem nossa a corrigir. As demais: aviso do Next de cross-origin para `/_next/hmr` e falha de WebSocket **só quando o site é aberto por `127.0.0.1`** (por `localhost` não acontece; solução seria `allowedDevOrigins` no `next.config.ts`); aviso de LCP sobre o círculo decorativo do footer na 404 do blog (única imagem acima da dobra nessa página); 404 do próprio recurso nas rotas inexistentes. `next dev` gera `AGENTS.md` (já ignorado).

### Pendências reconhecidas
- **Imagem do corpo do post sem campo `alt` no schema** (`body` tem `image` sem `alt`; só `mainImage` tem). O Portable Text usa `alt` quando vier e `alt=""` quando não. Correção de schema no Lote 3b (`sanity/**` fora do escopo do 3a).
- **404 de post inexistente** (`/blog/{slug}`) responde 404 com título e `noindex` certos, mas o HTML vem como `__next_error__` e o conteúdo do 404 só aparece via JavaScript; `loading.tsx` como fronteira de Suspense devolve HTML completo mas status 200. Limite do Next; mantido o 404 real.
- Mock × copy: placeholders de campo e avatar da autora no post não estão na copy e não entraram; relacionados usam o `CardPost` completo (mock mostra só categoria e título). Grafismo-3 do Contato sangra 40px (mock: 140px) para não cruzar o footer. "Ver no Google Maps" repete as classes do `LinkTexto` em vez de usá-lo (`LinkTexto` fora do escopo); unificar quando o `LinkTexto` for tocado.
- Mapa embutido fora (link ao Google Maps); entra na Fase 5 com consentimento, se a Amanda quiser. Pix explícito no Atendimento on-line e frase sobre prescrição digital: confirmar no pacote da Fase 6. Política de privacidade: CNPJ/razão social e encarregado de dados pendentes do jurídico.
- Herdadas vivas: peso do HTML com SVG inline (mitigação antes da Fase 4); header `relative` até a Fase 4; Dr. Arthur, fotos e registros da equipe, Folske × Folks, trajetória e formação da Dra. Mayara (clínica); categorias e autoras não existem no dataset (3b); favicon (Fase 5); CRM-SC e prova social (Fase 0); plano da Vercel até ~10/11.

### Decisões relacionadas
- Decisão 007 — Ordem de entrega: preview completo antes do back-office.
- Decisão 009 — Blog público e contato sem backend: filtro no cliente, 404 composto, formulário que só monta a mensagem.

---

## v0.3.0 — 2026-10-29

### Lote 2: quatro páginas internas e as camadas que a Fase 4 vai animar

Fecha o Lote 2 da Fase 3 (plano v1.6). Entram Equipe (com âncoras por área), Método, Emagrecimento e Dra. Mayara, todas estáticas e transcritas de `docs/copy-site-v1.md` v1.1.1, e a estrutura de camadas por z-index global (Decisão 008) em todas as seções do site, Home e A Clínica incluídas. Site segue sem movimento, por desenho: o movimento é a Fase 4, agora antes do preview (Decisão 007).

### Adicionado
- **`lib/camadas.ts` — `CAMADA`:** `fundo` z-0, `grafismo` z-10, `conteudo` z-20, `header` z-30, única fonte dos z-index; importado por `Secao` e `Header`. Seções sem stacking context próprio; auditoria confirmou `overflow visible` e `z-index auto` nas 39 seções a 1440px.
- **`app/(site)/equipe/` + `components/equipe/` (Abertura, SecaoArea, CardProfissional, ChamadaFinal):** abertura com fileira de chips-âncora, cinco seções com `id` (`medicina`, `nutricao`, `psicologia`, `terapia`, `capilar`) alternando creme/bege, card de profissional com foto 4:3 opcional (sem foto, sem imagem nem placeholder), nome, atende, modalidade e Instagram em nova aba. "Dr. Arthur" só com "Cardiologia." e modalidade: a anotação interna do mock não vai ao ar.
- **`app/(site)/metodo/` + `components/metodo/` (Abertura, Pilares, Etapas, Diferenciais, ComoComeca, ChamadaFinal):** pilares em `<ol>` com quatro blocos próprios (viram `stack` na Fase 4), bloco verde com `grafismo-3`, Diferenciais em creme com o símbolo decorativo sobre fundo sólido (regra 9 do mapa), "Como tudo começa" com `home-1.jpg` e `clinica-2.jpg`.
- **`app/(site)/emagrecimento/` + `components/emagrecimento/` (Abertura, PortaDeEntrada, QuemFazParte, OQueFazParte, Programas, Faq, ChamadaFinal):** FAQ com `<details>`/`<summary>` nativos (sem client component, conteúdo sempre no DOM), ícone "+" que vira "×"; cards de programa com nome e uma frase, sem link, preço ou duração.
- **`app/(site)/dra-mayara-brasil/` + `components/dra-mayara/` (Abertura, Trajetoria, ComoAtende, FormacaoRegistro, ChamadaFinal):** única página com "~1h30"; "Formação e registro" mostra só a linha de registro (a anotação "a preencher" do mock não vai ao ar); chamada final com botão sólido bege e botão `contorno-bege`.
- **`lib/conteudo/equipe.ts`, `metodo.ts`, `emagrecimento.ts`:** texto literal da copy; `pilares.ts` ganhou `textoLongo` para o Método sem mexer no texto curto da Home.
- **`public/fotos/equipe-{arthur,bianca,talita,tania}.jpg`**, checksum igual à origem. `object-position`: Mayara `50% 12%`, Arthur `50% 18%`, Bianca `72% 30%` (mock); Tânia `50% 25%`, Talita `50% 22%` (fotos de 29/10, enquadradas pelo Codinho).
- **`Botao` variante `contorno-bege`:** borda via `inset-ring`, não `border`, para dois botões lado a lado terem a mesma altura (54px ambos a 1440, 51px a 375).
- **Itálicos do mock** em Equipe (H1 "você", chamada "começar"), Método ("jornada"), Emagrecimento (H1 "radicalismos", Programas "natural").

### Alterado
- **`components/ui/Secao.tsx`:** fundo como `div` absoluto em z 0 (não `background` da `<section>`), slot de grafismo absoluto em z 10 com `overflow-x: clip`, `Container` em z 20, `scroll-mt-20 menu:scroll-mt-24` para âncoras sob o header. API (`prop grafismo`) inalterada: nenhum arquivo de Home ou A Clínica precisou mudar pela estrutura.
- **`components/ui/Grafismo.tsx`:** strip de `<metadata>` em runtime removido (SVGs limpos na fonte desde a v0.2.0); comentário atualizado.
- **`components/layout/Header.tsx`:** z-index vindo de `CAMADA.header`.
- **`components/home/Metodo.tsx`, `Dores.tsx` — regra 9 do mapa:** o grafismo-4 do Método foi para a base à direita (300px abaixo de `lg`, 380px acima), sem deslocamento negativo embaixo; a sangria do grafismo-4 de Dores caiu de 140px para 48px (o símbolo começa 64px abaixo do topo do bloco). Folga mínima medida: 16px em 375 e 768. TRAP: a regra 9 estava quebrada desde o Lote 1 e ninguém viu até o Alan apontar no responsivo.
- **Sangrias entre seções** (grafismo-4 de Dores no bloco do Método; ponta do grafismo-5 do Manifesto em Espaço) ficam: são o comportamento que a estrutura existe para produzir (Decisão 008, item 4).
- **`docs/copy-site-v1.md` v1.1.1:** atributos visuais do Lote 2 (grafismos, fundos, fotos, itálicos) corrigidos para bater com o mock seção a seção; a v1.1 tinha mapeado imagens pela lista de arquivos, não pela seção (erro do Claude, segundo ciclo seguido).

### Validação (β)
- **Codinho, 29/10 (Lote 2 e fecho):** `build` com e sem `.env.local` OK (sem env, só o `warn` da seção Blog); lint e `format:check` sem avisos; varredura em 94 arquivos com 0 ocorrências; `test:varredura` 2/2. HTML gerado: um `<h1>` por página, cinco `id` em `/equipe`, quatro `<details>` em `/emagrecimento`, zero "a confirmar/a preencher/informações", cinco `<em>` novos. Todos os `href="/equipe#…"` de Home, A Clínica e Emagrecimento resolvem para `id` existente; âncora `/equipe#psicologia` direta, vinda da Home e pelo chip chega com a seção a 80px (375) e 96px (1440) do topo. Auditoria 360 a 1920px nas seis páginas: sem rolagem horizontal, sem viúva, cards de mesma linha com mesma altura. Regra 9 medida por interseção de caixas (símbolo × grafismo) em Home e Método a 375/768/1024/1280/1440: zero interseções após o fecho. Antes/depois de Home e A Clínica pela estrutura de camadas: 0,05% a 0,11% dos pixels, só nas duas sangrias e no tom de bordas de 1px.
- **Claude, 29/10:** texto de `/equipe` lido no DOM de `localhost:3000` e conferido com a copy.

### Pendências reconhecidas
- **Peso do HTML com SVG inline cresce com as páginas:** Equipe 278 KB, Método 250 KB, Emagrecimento 268 KB, Dra. Mayara 175 KB (mesma causa da v0.2.0). Mitigação antes da Fase 4: simplificar os paths na origem e `<symbol>`/`<use>` nas repetições; medir no Lighthouse do preview.
- Header é `relative`; âncoras dependem de `scroll-margin-top` até o header virar sticky na Fase 4.
- Console de desenvolvimento com erros reportados pelo Alan e ainda não lidos; build, lint e varredura limpos. Ler no Lote 3a antes de assumir que são do ambiente.
- Dr. Arthur (sobrenome, CRM, descrição; "Cardiologia" só do mock), fotos de Alexandra, Gabriella e Beatriz, CRN/CRP, modalidade de Talita e Bianca, Folske × Folks, fatos da trajetória e formação da Dra. Mayara ("mais de 10 anos" vem do mock): pendências da clínica, na copy.
- "Para quem não é" (Emagrecimento) e "Origem e significado" (Método) estão no esqueleto v3 e não no mock v3.1; seguimos o mock; Amanda decide no pacote da Fase 6.
- Blog no preview sem post: estado vazio com "em breve", frase exata a entrar em `permitidos` no Lote 3a (Decisão 007, item 5).
- Herdadas vivas: links do header/footer para rotas do Lote 3a (404 até lá); Política de privacidade fora do footer; categorias e autoras não existem no dataset; favicon; Lighthouse Best Practices no preview; CRM-SC da clínica e prova social (Fase 0); plano da Vercel até ~10/11 (Supabase Pro adiado para o 3b).

### Decisões relacionadas
- Decisão 007 — Ordem de entrega: preview completo antes do back-office; admin segue a identidade sem o luxo do front.
- Decisão 008 — Camadas por z-index global; seções sem stacking context próprio.

---

## v0.2.0 — 2026-10-29

### Lote 1: o site deixa de ser placeholder; Sanity encolhe para o blog e a copy vira código

Fecha o Lote 1 da Fase 3 (plano v1.5) e materializa a Decisão 005: o Sanity passa a servir só o blog (`post`, `author`, `category`, campos idênticos aos da Spinhardi) e toda a copy institucional vive em código, com `docs/copy-site-v1.md` como fonte. Entram header, footer, componentes base, Home (8 seções visíveis) e A Clínica (6 seções), mais o Lote 1.1 de responsividade e os grafismos em SVG.

### Adicionado
- **`app/(site)/` — route group do site:** `layout.tsx` com Header, `<main>` e Footer; `page.tsx` (Home) e `clinica/page.tsx` vivem aqui. `/studio` fica fora do grupo, direto sob o layout raiz, ocupando a viewport inteira. Motivo: no primeiro build o Studio renderizou com header e footer do site e o CSS dele deformava o header (achado do Codinho).
- **`lib/conteudo/` — copy estruturada em código:** `clinica.ts` (nome, slogan, WhatsApp, Instagram, endereço, horário, responsável técnica, destino do CTA), `navegacao.ts`, `areas.ts`, `dores.ts`, `pilares.ts`, `passos.ts`, `manifesto.ts`. Arrays tipados, texto literal da copy v1.0.1. É o ponto de troca se a copy institucional um dia for para CMS: muda o módulo, não a página.
- **`components/layout/` — Header, Footer, Navegacao:** `Navegacao.tsx` é o único client component (estado ativo + menu mobile com `aria-expanded`); botão Agendar renderizado no servidor como children. Menu desktop a partir do breakpoint `--breakpoint-menu: 50rem` (800px), menor largura em que os cinco itens e o botão cabem numa linha. Footer sem o link de Política de privacidade até o Lote 3 (comentário no código); títulos de coluna em `h2`.
- **`components/ui/` — base compartilhada:** `Secao` (fundo bege/creme/verde, espaço normal/curto, slot de grafismo), `CabecalhoSecao`, `LinkTexto` (seta decorativa `aria-hidden`), `Grafismo`, `CardArea`, `GradeAreas` (mesmo array nas duas páginas), `CardDor`. `Botao` ganhou variantes verde/bege/contorno, tamanhos normal/pequeno e `next/link` em rota interna.
- **`components/home/` e `components/clinica/` — uma seção por arquivo** (nove e seis), para a Fase 4 animar seção a seção. Prova social não existe no código além de um comentário apontando para a copy §Home 8.
- **`components/blog/CardPost.tsx` + `tempoLeitura.ts`:** card de post e minutos de leitura (palavras dos blocos `block` do `body` ÷ 200, teto, mínimo 1). Seção Blog da Home lê os 3 posts mais recentes via `lib/sanity/queries.ts`; sem env, sem client ou com erro, não renderiza e registra um `console.warn` legível; sem post publicado, não renderiza. `export const revalidate = 60`, padrão do `(public)/blog/page.tsx` da Spinhardi. TRAP herdado da Spinhardi: fetch ao Sanity em build sem try/catch derruba o deploy.
- **`sanity/schemaTypes/author.ts`, `category.ts`:** espelho de `studio/schemas` da Spinhardi (nomes de campo em inglês, títulos em português). `author` ganhou `area` (lista fechada: Medicina, Nutrição, Psicologia, Terapia, Saúde capilar; valor igual ao rótulo), única extensão sobre o espelho, porque o site exibe a área da autora.
- **`public/fotos/` — 7 fotos do Lote 1** (`home-1`, `home-2`, `equipe-mayara`, `clinica-1` a `-4`), checksum igual à origem em `revisao_mock/r20261014/web/`.
- **`public/marca/grafismo-{3,4,5}.svg`:** vetorização dos PNGs (vtracer, linhas engrossadas 3px antes do traçado), um `<path>` por arquivo, `viewBox` próprio, `fill="currentColor"`, `fill-rule="evenodd"`. Fonte única dos grafismos.
- **`docs/copy-site-v1.md` (v1.0.1), `docs/mapa-movimento-v1.md` (v0.2), `docs/instrucao_codinho_lote1.md`.**

### Alterado
- **`app/globals.css` — escala tipográfica fluida:** tokens `--text-display`, `-h1`, `-h2`, `-h3`, `-lead`, `-corpo`, `-nota`, `-legenda`, `-eyebrow` em `clamp()` linear entre mobile e 1440px, cada um com `line-height`; `text-wrap: balance` em títulos e `pretty` em parágrafos; `--breakpoint-menu`. Nenhum degrau `text-4xl sm:text-5xl` sobrou nas páginas.
- **`components/layout/Container.tsx`:** largura máxima de 1240px (valor do mock) com respiro de 16px no mobile, em vez de `max-w-6xl`.
- **`components/ui/Grafismo.tsx` — SVG inline com fonte única:** server component lê `public/marca/grafismo-<n>.svg` no build (`readFileSync` a partir de `process.cwd()`), valida `viewBox` e `<path>`, injeta inline com classes; cor via `currentColor`; `aria-hidden`. Sem svgr, sem duplicar o `d` em TS.
- **`app/layout.tsx`:** só html/body, fontes, metadata e o `robots` temporário; Lora com `style: ["normal", "italic"]` (o `<em>` do H1 saía em itálico sintetizado).
- **`sanity/schemaTypes/post.ts`:** campos renomeados para o contrato da Spinhardi (`title`, `slug`, `author`, `mainImage{alt}`, `categories[]`, `publishedAt`, `excerpt`, `body`, `seoTitle`, `seoDescription`, `ogImage`); `categoria` enum da Decisão 004 (item 6) vira referência a `category`.
- **`sanity/structure.ts`:** Posts, Autoras, Categorias. **`sanity/schemaTypes/index.ts`:** exporta três tipos; `SINGLETONS` apagado. **`sanity.config.ts`:** removidos o import de `SINGLETONS`, o filtro de templates e o filtro de ações.
- **`lib/sanity/queries.ts`:** só o que o blog usa (lista publicada por `publishedAt desc` com `_createdAt` como reserva, post por slug, 3 mais recentes para a Home), com `author->` e `categories[]->`.
- **Fotos:** `object-position` por foto conforme o mock (hero `50% 20%`), proporções por breakpoint, hero no mobile limitado a 60% da altura da viewport, grade do Espaço em 2/4 colunas com proporção fixa; grids que colapsam recentralizam conteúdo.

### Removido
- `sanity/schemaTypes/area.ts`, `dor.ts`, `profissional.ts`, `programa.ts`, `siteConfig.ts` e as queries correspondentes (Decisão 005 supera a 004).
- `public/marca/grafismo-{3,4,5}-{claro,escuro}.png` (substituídos pelos SVGs; originais seguem em `docs/id_visual/`).
- `app/page.tsx` placeholder da v0.1.0 (movido com `git mv` para `app/(site)/page.tsx` e reescrito).

### Validação (β)
- **Lote 1 + fecho (Codinho, 29/10):** `npm run build` com e sem `.env.local`: `/` e `/clinica` estáticas (`/` com revalidate 60 no `prerender-manifest`), `/studio` estática com `force-static` desde o scaffold, `/api/revalidate` dinâmica. Sem env, um único `warn` legível: "[Home · Blog] Sanity não configurado: seção Blog não renderizada". Lint, `format:check`, varredura (57 arquivos, 0 ocorrências, incluindo HTML gerado) e `test:varredura` verdes. HTML gerado: Home com 8 seções, 1 H1, 1 `main`, 1 `header`, 1 `footer`; A Clínica com 6 seções, 1 H1 e "A Clínica" com `aria-current`. Após o route group, `/studio` sem `header`/`main`/`footer` do site. Itálicos (`<em>`) e setas `aria-hidden` presentes no HTML; dois CSS do build com `font-style: italic` na `@font-face` da Lora. Menu mobile a 375px abre e fecha com `aria-expanded` alternando.
- **Copy (Claude, 29/10):** texto da Home lido no DOM de `localhost:3000` e conferido linha a linha com `docs/copy-site-v1.md`.
- **Sanity na nuvem (conector, 29/10):** projeto `04bzsv4z`, dataset `production`, nenhum schema deployado, nenhum documento. Nada do scaffold de seis tipos vazou para a nuvem.
- **Lote 1.1 (Codinho, 29/10):** build com e sem `.env.local` exit 0 (sem env, só o `warn` esperado); lint e `format:check` limpos; varredura em 60 arquivos (app 8, components 29, lib 11, sanity 5, 3 SVGs, 4 HTML) com 0 ocorrências; `test:varredura` 2/2. Grep de `grafismo-[0-9]` em código: 0; grep de `text-[`, `text-xs..9xl`, `leading-[`, `tracking-[` e hex em `components/**` e `app/(site)/**`: 0. Auditoria em 360, 390, 414, 768, 834, 1024, 1180, 1280, 1440 e 1920px, antes e depois: viúvas zeradas (`balance` também em `h3`), botões e blocos recentralizados no mobile, foto do hero a 343×429 em 375px (48% da viewport) e teto de 28rem/60svh, conteúdo crescendo de 944px (1024) a 1240px (1440+), navegação em linha a partir de 834px (largura necessária medida: 755px), sem rolagem horizontal em nenhuma largura. Capturas e `auditoria-antes/depois.json` no scratch do Codinho.

### Pendências reconhecidas
- `corpo-mente-espirito-*.png` continua PNG (tem texto em Lora); vira SVG construído à mão quando o mapa de movimento pedir. Regra nova no mapa (item 9): o símbolo só fica sobre fundo sólido, nunca sobre grafismo (achado do Alan no responsivo).
- Links do header e do footer para `/equipe`, `/metodo`, `/emagrecimento`, `/blog`, `/contato`, `/dra-mayara-brasil`, `/atendimento-online` apontam para rotas dos Lotes 2 e 3; 404 esperado até lá. Link de Política de privacidade só entra no Lote 3.
- Categorias e autoras ainda não existem no dataset; criação única pelo conector antes do Lote 3. `npx sanity schema deploy` só no Lote 3.
- "Dr. Arthur" sem sobrenome e sem CRM (como no mock); Folske × Folks; modalidade de Talita e Bianca: pendências da clínica, registradas na copy.
- Herdadas da v0.1.0 ainda vivas: favicon aponta para o PNG do logo (Fase 5); Best Practices do Lighthouse medir no preview da Vercel; registro da clínica no CRM-SC e prova social seguem na Fase 0; plano do time Vercel (e agora Supabase Pro) até ~10/11.
- `@portabletext/react` entra no Lote 3 com o primeiro corpo de post.
- **Peso do HTML com SVG inline:** Home 389 KB (132 KB gzip) com 5 grafismos, A Clínica 267 KB (93 KB gzip); os paths traçados são densos. Mitigação antes da Fase 4: simplificar os paths na origem (re-traçar com menos pontos) e `<symbol>`/`<use>` para repetições (a Home repete o 4 e o 5). Medir no Lighthouse do preview antes de decidir.
- Dois papéis do mock colapsaram em um token: chamada final (40px) e faixa de emagrecimento (32px) viraram `h2` = 36px; H3 de 20 a 24px viraram 22px. Escala `--text-*` padrão do Tailwind não foi zerada porque a página de fallback do Studio usa `text-3xl`/`text-lg`.
- Movimento e camadas: nada implementado; contrato em `docs/mapa-movimento-v1.md` v0.2, estrutura entra no Lote 2.

### Decisões relacionadas
- Decisão 005 — Escopo do Sanity: só blog; copy institucional em código; back-office com Supabase Auth.
- Decisão 006 — Sistema de layout do front: route group, copy em `lib/conteudo/`, tipografia fluida por tokens, grafismos SVG inline com fonte única.

---

## v0.1.0 — 2026-10-29

### Fundação: o esqueleto técnico existe, builda sem conteúdo e já se fiscaliza sozinho

Fecha a Fase 1 do plano. Nada de página real ainda; o que entrou é o pipeline inteiro provado de ponta a ponta: Next 16 estático, tokens da marca, Sanity com os seis tipos do modelo de conteúdo, Studio embutido, varredura regulatória como teste e CI que bloqueia PR com termo vetado.

### Adicionado
- **`app/` — aplicação Next.js 16 (App Router, TS estrito):** `layout.tsx` com `lang="pt-BR"`, metadata base e fontes Lora + Alegreya Sans via `next/font/google` (self-hospedadas no build, zero request ao Google em runtime). `page.tsx` placeholder: logo `public/marca/logo-vertical-verde.png`, um H1 "Esteja bem com você", botão verde para `wa.me/5548996205000`. Build gera 4 rotas, todas estáticas exceto `/api/revalidate`. Sem `src/`, alias `@/*` na raiz, `cacheComponents` desligado (padrão Spinhardi). TRAP: `npm run dev` no Next 16 gera `AGENTS.md` na raiz; está no `.gitignore` de propósito.
- **`app/globals.css` — tokens Tailwind 4:** `@theme` com a paleta padrão do Tailwind **desligada**; existem só `--color-bege #F7EFDF`, `--color-creme #FFFDF8`, `--color-verde #3F4F4F`, `--color-marrom #755958`, fontes `--font-titulo` e `--font-texto`, raios de pílula e card. Azul `#103552` não existe no projeto e a varredura garante isso.
- **`sanity/` + `sanity.config.ts` + `sanity.cli.ts` — modelo de conteúdo:** seis tipos espelhando o esqueleto v3: `siteConfig` (singleton), `area` (slug = âncora `/equipe#…`), `profissional` (`modalidades[]` + `aConfirmar[]`, `publicavel` default true), `dor`, `programa` (`exibirDetalhes` default false esconde duração/consultas; `ativoNoSite` default true), `post` (categoria enum com as 4 do briefing). Só nome/slug/título obrigatórios. Sem campo `alt` em imagem nesta versão (ver pendências).
- **`lib/sanity/` — cliente:** `useCdn` em produção, `perspective: 'published'`, helper de imagem, arquivo de queries GROQ com uma assinatura por tipo e **nenhum uso em página**. Sem env vars o client não instancia e o build passa.
- **`app/studio/[[...tool]]/` — Studio embutido:** com env renderiza o Studio; sem env, a rota mostra "Sanity não configurado" em vez de quebrar.
- **`app/api/revalidate/route.ts` — ponto de extensão:** valida `SANITY_REVALIDATE_SECRET`; o webhook em si ainda não existe no Sanity.
- **`scripts/varredura.mjs` + `scripts/varredura.config.json` — gate regulatório:** percorre `app/`, `components/`, `lib/`, `sanity/`, `public/**/*.svg` e `.next/server/app/**/*.html`; 33 regex vetadas em config editável; exceção única `sem radicalismos ou soluções milagrosas`; regra de exatamente um `<h1>` por HTML (Studio em `html.ignorar`). Conteúdo de `<script>` é ignorado nos HTML (payload do React, não texto). TRAP: `[0-9]+ ?kg` e `TCC` precisam de `\b` nas bordas, senão ids de build e base64 (`4KG2`, `0KGgo`) casam em todo build.
- **`npm run test:varredura`:** injeta termo vetado em arquivo temporário, exige falha, remove, exige sucesso. Node puro.
- **`.github/workflows/ci.yml`:** Node 22, `npm ci`, lint, build, varredura, test:varredura em PR e push para `main`. Secrets do Sanity opcionais; build passa vazios.
- **`README.md`, `.env.example`, `.nvmrc`, `.gitattributes` (LF), ESLint + Prettier** com scripts `lint:fix` e `format:check`.
- **`docs/`:** esqueleto v3, plano de execução (v1.2), instruções dos mocks e do scaffold, `id_visual/` com os 18 PNGs originais da marca (cópia em `public/marca/` para uso). Este changelog e o `DECISION_LOG.md` nascem aqui.

### Validação (β)
- `npm run build` sem nenhuma env do Sanity: OK, 4 rotas. `npm run lint` e `format:check`: limpos.
- `npm run varredura`: 0 ocorrências em 23 arquivos, incluindo o HTML do build. `npm run test:varredura`: falha com termo injetado, volta a passar.
- Lighthouse mobile em `next start` local: Performance 97, Acessibilidade 100, SEO 100, Best Practices 81. O 81 é o Kaspersky da máquina injetando script HTTP em toda página do Chrome; única penalidade. Medição que vale é no preview da Vercel.
- `/studio` com project id fictício: build inclui o Studio, rota responde 200 com o HTML do Studio. Listagem dos seis tipos depende do projeto Sanity real (ainda não existe).
- `git status`: 81 arquivos novos, mock `.html` e `.next` ignorados, nenhum commit.

### Pendências reconhecidas
- Projeto Sanity ainda não criado (nasce na conta `clinicamaya.digital@gmail.com`); `.env.local` vazio; Studio não validado contra schema real.
- `alt` de imagem: entra como objeto dentro do campo `image` no primeiro uso real (Lote 1/3), não foi inventado agora.
- `@portabletext/react` removido nesta versão; instala no Lote 3, com o primeiro corpo de post.
- Best Practices do Lighthouse medir no preview da Vercel, fora do Kaspersky.
- Favicon aponta para o PNG do logo; conjunto de ícones de verdade é Fase 5.
- Copy da Equipe na Fase 3 não pode citar "Ana" (veto na varredura, decisão da gestora em 14/10); o esqueleto v3 ainda cita e não é varrido.
- Vercel: time `clinica-maya` criado em Pro Trial (14 dias a partir de 29/10). Antes do dia 12, decidir: downgrade para Hobby até a publicação ou manter Pro. Produção comercial exige Pro.
- Registro da clínica no CRM-SC (obrigação de exibição no site, CFM 2.336/2023) e decisão sobre prova social seguem na Fase 0 do plano.

### Decisões relacionadas
- Decisão 001 — Next 16 + Tailwind 4 + Sanity desde o dia 1, no padrão da Spinhardi.
- Decisão 002 — Varredura regulatória como gate automático de CI.
- Decisão 003 — Propriedade e hospedagem: Vercel, Sanity, domínio e DNS.
- Decisão 004 — Modelo de conteúdo no Sanity espelha o esqueleto v3; detalhes de programa existem mas não se exibem.

---
