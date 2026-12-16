# Copy do site: Clínica Maya · v1.4.4 (Lotes 1, 2, 3a, Revisão v2, pop-ups da Equipe, Revisão v3, Revisão 4 e foto do hero)

**16/12/2026** (v1.4.4: foto do hero da Home, a Dra. Mayara na recepção; v1.4.3: Revisão 4 da gestora (página da Dra. Mayara encurtada, frase de Emagrecimento, grafismo mais leve no celular, ordem das fotos do Espaço); v1.4.2: Revisão v3, lote C (formação da Beatriz, grafismo fora do rodapé e do hover); v1.4.1: Revisão v3, lote B (grafismos só na abertura, Dra. Mayara reescrita, FAQ); v1.4.0: Revisão v3 da gestora, lote A; v1.3.2: pop-up da Talita Porto, a partir do documento dela de 16/10; v1.3.1: pop-ups da Equipe; v1.3: Revisão v2 da gestora e da cliente, seção final deste arquivo, que **prevalece** sobre as seções anteriores onde houver conflito; v1.2: Atendimento on-line, Blog, Contato, 404 e Política de privacidade; v1.1.1: atributos visuais do Lote 2 alinhados ao mock após o relatório do Codinho: grafismos, fundos, fotos e itálicos; v1.1: Equipe, Método, Emagrecimento e Dra. Mayara; v1.0.1: correções após o relatório do Codinho; itálicos, grafismos e fundos de A Clínica alinhados ao mock). Fonte única da copy institucional que vai para os `.tsx` (Decisão 005, item 2). Origem: mock v3.1 aprovado em 29/10 (`Clinica Maya - Site Completo v20261014.html`; páginas desempacotadas em `mock-v3.1-*.html` na raiz, gitignored) e esqueleto v3. O Codinho transcreve **literal**; correção de texto é edição aqui primeiro, depois no código.

Convenções: `[PENDÊNCIA: ...]` é nota para humanos e **nunca vai para o código**. Itálico marcado com `*palavra*` é ênfase do mock e vai para o código. Links de texto terminam com seta "→" decorativa (`aria-hidden`), como no mock; botões não têm seta. Travessão não existe no site (varredura); use vírgula, dois-pontos ou ponto. Tom feminino para a paciente ("acompanhada"), neutro para a equipe.

Cobertura desta versão: global, header, footer, Home, A Clínica (Lote 1); Equipe, Método, Emagrecimento, Dra. Mayara (Lote 2); Atendimento on-line, Blog, Contato, 404, Política de privacidade (Lote 3a).

Regra geral para texto do mock que é anotação interna ("a confirmar", "a preencher", "informações a confirmar"): **não vai para o código**; o campo fica vazio e a pendência fica aqui.

---

## Global

- Nome: Clínica Maya
- Slogan (sempre com ponto final quando isolado): Esteja bem com você.
- Descrição curta (metadata padrão): Clínica de saúde integral em Antônio Carlos, Santa Catarina, com atendimento presencial e on-line.
- WhatsApp: `https://wa.me/5548996205000` · exibição: (48) 99620-5000
- Instagram da clínica: `https://instagram.com/clinicamaya.ac` · exibição: @clinicamaya.ac
- Endereço: Av. João Antônio Besen, 265 · Centro, Antônio Carlos/SC · CEP 88180-211
- Horário: Seg. a sex., 8h às 18h
- Responsável técnica: Dra. Mayara Brasil · CRM SC 21112 · RQE 22484
- Destino de todo CTA "Agendar": `/contato#agendar` (página do Lote 3). Ícone de WhatsApp no rodapé vai direto ao `wa.me`.

`[PENDÊNCIA: inscrição da clínica (pessoa jurídica) no CRM-SC. Fase 0, dono: cliente. Quando vier, entra na linha final do rodapé ao lado da responsável técnica.]`

---

## Header (todas as páginas)

- Logo: `public/marca/logo-vertical-verde.png`, alt "Clínica Maya", link para `/`, `aria-label` "Clínica Maya, página inicial". Altura 56px no desktop.
- Navegação (`aria-label` "Principal"), nesta ordem: A Clínica `/clinica` · Equipe `/equipe` · Método `/metodo` · Emagrecimento `/emagrecimento` · Blog `/blog`
- Página atual: peso 700 e sublinhado verde de 2px; demais: peso 400, sublinhado transparente.
- Botão pílula verde no fim da navegação: Agendar → `/contato#agendar`
- Mobile: botão com rótulo "Menu" abre a mesma lista; o botão Agendar permanece visível.

---

## Footer (todas as páginas)

Fundo verde, texto bege. Grafismos `grafismo-5-claro.png` (canto inferior direito, opacidade 0.18) e `corpo-mente-espirito-claro.png` (canto inferior esquerdo, opacidade 0.10), decorativos, `alt=""`.

Coluna 1
- Logo: `public/marca/logo-tagline-vertical-bege.png`, alt "Clínica Maya, Esteja bem com você", largura 150px
- Texto: Saúde integral com acompanhamento multiprofissional: medicina, nutrição, psicologia e saúde capilar. Presencial em Antônio Carlos/SC e on-line para todo o Brasil.

Coluna 2 · título: Onde estamos
- Av. João Antônio Besen, 265 / Centro, Antônio Carlos/SC / CEP 88180-211
- Seg. a sex., 8h às 18h
- (48) 99620-5000
- Ícones circulares: WhatsApp (`aria-label` "WhatsApp da clínica", `title` "WhatsApp (48) 99620-5000") e Instagram (`aria-label` "Instagram da clínica, @clinicamaya.ac", `title` "@clinicamaya.ac", nova aba)

Coluna 3 · título: Institucional
- Dra. Mayara Brasil → `/dra-mayara-brasil`
- Equipe → `/equipe`
- Atendimento on-line → `/atendimento-online`
- Política de privacidade → `/politica-de-privacidade` (entra no footer no Lote 3a, junto com a página)

Linha final
- © 2026 Clínica Maya · Todos os direitos reservados
- Responsável técnica: Dra. Mayara Brasil · CRM SC 21112 · RQE 22484

---

## Home · `/`

Metadata: título "Clínica Maya" (padrão do layout, sem template); descrição = descrição curta global.

Ordem das seções do mock: Hero · Áreas de cuidado · Dores · Método e Círculo Maya · Como começa · Faixa emagrecimento · Dra. Mayara · Prova social · Blog · Chamada final. **Prova social não é renderizada** (ver nota na seção).

### 1. Hero (fundo bege; grafismo `grafismo-3-escuro.png` no canto superior direito, opacidade 0.35)
- Eyebrow (caixa alta): Clínica de saúde integral
- H1: Esteja bem com você  ·  a palavra "você" em itálico
- Subtítulo: Medicina, nutrição, psicologia e mais especialidades num só lugar, com uma equipe que trabalha junta e um cuidado que começa pela escuta.
- Botões: Agendar consulta → `/contato#agendar` · Conhecer a equipe → `/equipe`
- Nota abaixo dos botões: Atendimento presencial em Antônio Carlos/SC e também on-line.
- Foto: `public/fotos/home-2.jpg`, alt "Dra. Mayara Brasil", proporção 4:5, cantos superiores arredondados em arco (180px), inferiores 24px.

### 2. Áreas de cuidado (fundo creme)
- H2: Uma clínica, várias formas de cuidar de você
- Lead: Cada área tem profissionais próprias, e todas conversam entre si para que o seu cuidado seja um só.
- Link: Conhecer a equipe → `/equipe`
- 5 cards (nome · texto · quem · modalidade · link):
  1. Medicina · Avaliação e acompanhamento médico, com atuação em emagrecimento e saúde. · Dra. Mayara Brasil e Dr. Arthur · Presencial e on-line · `/equipe#medicina`
  2. Nutrição · Alimentação que cabe na sua rotina, sem terrorismo nutricional. · Tânia Guesser · Presencial e on-line · `/equipe#nutricao`
  3. Psicologia · Espaço seguro para tratar ansiedade, autoestima e relação com a comida. · Alexandra Invitti, Gabriella Sponton e Beatriz Nietsche · Presencial · `/equipe#psicologia`
  4. Terapia · Terapias voltadas à saúde mental, promovendo qualidade de vida e bem-estar. · Talita Porto · Presencial · `/equipe#terapia`
  5. Saúde capilar · Cuidado com o couro cabeludo e com os fios, como parte do bem-estar e da saúde. · Bianca Folske · Presencial · `/equipe#capilar`

`[PENDÊNCIA: "Dr. Arthur" sem sobrenome e sem CRM; o mock está assim. Bio e dados completos do Dr. Arthur Hank são item da Fase 2. Até lá, transcrever como está.]`
`[PENDÊNCIA: grafia Folske × Folks, dono: clínica. O mock e a varredura assumem Folske.]`
`[PENDÊNCIA: modalidade de Talita e Bianca "a confirmar" pela clínica; o mock exibe "Presencial" sem ressalva e assim vai para o código.]`

### 3. Dores (fundo bege; grafismo `grafismo-4-escuro.png`)
- H2: Talvez você se reconheça *aqui*
- Lead: Cada uma dessas histórias pede um olhar diferente. Veja quem na clínica pode ajudar.
- 6 cards (título · texto · "Quem pode ajudar: ..." · link):
  1. Ansiedade e comida · Quando comer vira válvula de escape e a culpa vem logo depois. · Psicologia e Medicina · `/equipe#psicologia`
  2. Efeito sanfona · Dietas que funcionam por um tempo, até tudo voltar. · Nutrição e Medicina · `/equipe#nutricao`
  3. Autoestima · Evitar o espelho, as fotos e as roupas que você gostava. · Psicologia e Terapia · `/equipe#psicologia`
  4. Menopausa e climatério · Um corpo que muda e pede um cuidado diferente. · Medicina e Nutrição · `/equipe#medicina`
  5. Cansaço constante · Dormir mal, acordar sem energia e não saber por onde começar. · Medicina e Terapia · `/equipe#medicina`
  6. Queda de cabelo · Fios mais frágeis ou uma queda que preocupa e ainda não tem explicação. · Saúde capilar · `/equipe#capilar`

### 4. Método e Círculo Maya (bloco verde, texto bege; grafismo `grafismo-4-claro.png`; imagem `public/marca/corpo-mente-espirito-claro.png`, alt "Círculo Maya: corpo, mente e espírito")
- H2: O Método Maya
- Lead: Corpo, mente e espírito são três dimensões de um mesmo cuidado. No Círculo Maya, ninguém caminha sozinha.
- 4 pilares, uma linha cada, no formato "Nome. Texto":
  - Acolher. Escuta ativa e sem julgamentos, antes de qualquer plano.
  - Cuidar. Um plano feito para você, com base em evidências científicas.
  - Transformar. Mudanças de hábito construídas passo a passo, no seu ritmo.
  - Consolidar. Acompanhamento próximo para o novo jeito de viver permanecer.
- Link: Conhecer o método → `/metodo`

### 5. Como começa (fundo bege; `corpo-mente-espirito-escuro.png` decorativo em baixa opacidade; foto `public/fotos/home-1.jpg`, alt "Recepção da Clínica Maya")
- H2: Toda jornada começa com uma *conversa*
- Lead (duas frases, quebra de linha entre elas): Você não precisa saber de antemão qual área procurar. / A gente ajuda a encontrar o caminho.
- 3 passos (número · título · texto):
  1. Você agenda · Nossa recepcionista cuida da agenda de toda a equipe e ajuda a escolher com quem começar.
  2. A primeira consulta · Um encontro para escutar a sua história, a sua rotina e o que você precisa neste momento.
  3. O caminho é desenhado · Com uma ou mais áreas da clínica, no seu ritmo, e com acompanhamento próximo depois.

### 6. Faixa emagrecimento (fundo creme, faixa curta)
- H2: Emagrecimento saudável, sem radicalismos
- Texto: Acompanhamento médico e nutricional, com apoio emocional quando fizer sentido. A Dra. Mayara indica o caminho depois da primeira consulta.
- Botão: Saiba mais → `/emagrecimento`

### 7. Dra. Mayara (fundo bege; foto `public/fotos/equipe-mayara.jpg`, alt "Dra. Mayara Brasil")
- H2: Dra. Mayara Brasil
- Texto: Médica de família, com atuação em emagrecimento, e fundadora da Clínica Maya. Reuniu na clínica profissionais que compartilham o mesmo jeito de cuidar: com ciência, escuta e sem julgamentos.
- Linha de registro: Médica de Família · CRM SC 21112 · RQE 22484
- Link: Conhecer a Dra. Mayara → `/dra-mayara-brasil`

### 8. Prova social
**Não renderizar.** O mock traz um espaço reservado com aviso interno; aviso interno não vai ao ar. A seção entra quando a Fase 0 decidir rota (a) ou (b). No código, apenas um comentário apontando para esta nota.

### 9. Blog (fundo creme)
- H2: Para ler com calma
- Link: Ver o blog → `/blog`
- 3 cards, do mais recente ao mais antigo: imagem de capa · "Categoria · N min" · título · "Por {área da autora}"
- Fonte dos dados: Sanity (`post`, com `author` e `categories` resolvidos). **Sem post publicado, a seção inteira não é renderizada.** Os três títulos do mock são exemplo de layout, não conteúdo: não vão para o código.

### 10. Chamada final (bloco verde; grafismo `grafismo-5-claro.png`)
- H2: Que tal começar por uma *conversa*?  ·  correção sobre o mock, que tinha espaço antes do "?"
- Texto: Conte com a nossa equipe para encontrar o melhor primeiro passo para você.
- Botão: Agendar presencial ou on-line → `/contato#agendar`

---

## A Clínica · `/clinica`

Metadata: título "A Clínica" (template do layout acrescenta "| Clínica Maya"); descrição: Acolher, compreender e transformar: a essência da Clínica Maya, em Antônio Carlos/SC e on-line.

Seções do mock: Abertura · Manifesto · Espaço · Círculo Maya · Quem faz a clínica · Chamada final.

### 1. Abertura (fundo bege; grafismo `grafismo-3-escuro.png`)
- H1: Acolher, compreender e *transformar*
- Texto: Essa é a essência da Clínica Maya: um atendimento personalizado e humanizado, onde cada pessoa é tratada de forma única, com respeito às suas particularidades, e toda transformação se constrói de maneira sustentável, com base em evidências científicas.

### 2. Manifesto (fundo creme; grafismo `grafismo-5-escuro.png`)
- H2: O nosso manifesto
- Lead: Por que existimos, como cuidamos e o que oferecemos.
- 3 blocos (eyebrow · título · texto):
  1. Por quê · Toda pessoa merece ser vista como única · Acreditamos que toda pessoa merece um espaço onde seja compreendida, acolhida e tratada com respeito às suas singularidades. A verdadeira transformação começa quando a pessoa é vista como única, além de abordagens padronizadas ou radicais.
  2. Como · Ciência, empatia e proximidade · Respeito pela vida e pelo contexto de cada pessoa, sem julgamentos. Escuta ativa e atenção plena, acompanhamento próximo também fora da consulta, atuação multiprofissional integrada e mudanças sustentáveis, sem radicalismos ou soluções milagrosas.
  3. O quê · Uma jornada completa de saúde · Consultas individualizadas, programas de acompanhamento, sessões de psicoterapia, consultas de nutrição e cuidado com a saúde capilar, integrando corpo, mente e bem-estar em uma jornada de transformação sustentável.

Nota de varredura: "sem radicalismos ou soluções milagrosas" é a única exceção cadastrada em `permitidos`; manter a frase exatamente assim.

### 3. Espaço (fundo bege; sem grafismo)
- H2: O nosso espaço
- Lead: Um ambiente pensado para você se sentir em casa, em Antônio Carlos/SC.
- 4 fotos em grade: `clinica-1.jpg` alt "Fachada da Clínica Maya" · `clinica-2.jpg` alt "Detalhe da recepção" · `clinica-3.jpg` alt "Detalhe do consultório" · `clinica-4.jpg` alt "Sala de espera da Clínica Maya"

### 4. Círculo Maya (bloco verde; imagem `corpo-mente-espirito-claro.png`, alt "Círculo Maya: corpo, mente e espírito"; grafismo `grafismo-4-claro.png`)
- H2: O Círculo Maya
- Texto: Corpo, mente e espírito, três dimensões de um mesmo cuidado, que só se transformam quando caminham juntas.
- Citação: "No Círculo Maya, ninguém caminha sozinha."

### 5. Quem faz a clínica (fundo bege, cards creme)
- H2: Quem faz a clínica
- Lead: Medicina, nutrição, psicologia, terapia e saúde capilar, com profissionais que se falam entre si.
- Link: Conhecer a equipe → `/equipe`
- Os mesmos 5 cards de áreas da Home, seção 2, mesmo conteúdo e mesma ordem (um só componente, uma só fonte de dados).

### 6. Chamada final (fundo creme, botão verde)
- H2: Venha conhecer a Clínica Maya
- Botão: Agendar presencial ou on-line → `/contato#agendar`

---

## Equipe · `/equipe`

Metadata: título "Equipe"; descrição: Medicina, nutrição, psicologia, terapia e saúde capilar em Antônio Carlos/SC e on-line: conheça quem cuida de você na Clínica Maya.

Seções do mock: Abertura · uma seção por área (5, com âncora) · Chamada final. Fundos alternam creme/bege por área, começando em creme; o card usa a cor oposta ao fundo.

### 1. Abertura (fundo bege; grafismo `grafismo-5`; fileira de chips com os nomes das áreas, cada um âncora para a seção)
- H1: Uma equipe, um plano, *você* no centro
- Texto: Medicina, nutrição, psicologia, terapia e saúde capilar trabalhando de forma integrada: a equipe conversa entre si para que o seu cuidado seja um só.

### 2 a 6. Áreas (H2 = nome da área; `id` = âncora; descrição; cards de profissional)

Card de profissional: foto (quando existir) · nome · para quem atende / foco · modalidade · Instagram (quando existir, link em nova aba). **Sem foto: card sem imagem**, nada de silhueta ou caixa vazia. Grafismo `grafismo-3` só na seção de Psicologia, como no mock.

**`#medicina` · Medicina** · Avaliação e acompanhamento médico de toda a jornada, com base em evidências científicas.
- Dra. Mayara Brasil · Médica de família, com atuação em emagrecimento e saúde. Atende adultos. CRM SC 21112 · RQE 22484. · Presencial e on-line · @dramayarabrasilm · foto `equipe-mayara.jpg`, `object-position: 50% 12%`
- Dr. Arthur · Cardiologia. · Presencial · sem Instagram · foto `equipe-arthur.jpg`, `object-position: 50% 18%`

`[PENDÊNCIA: Dr. Arthur: sobrenome (Hank, segundo o plano), CRM, RQE e descrição. O mock traz "Descrição e registro: informações a confirmar", que é anotação interna e não vai ao ar. Até vir, o card mostra só nome, "Cardiologia." e modalidade. "Cardiologia" está no mock aprovado; confirmar com a clínica junto com o registro.]`

**`#nutricao` · Nutrição** · Alimentação que cabe na sua vida, sem terrorismo nutricional.
- Tânia Guesser · Nutrição com foco em emagrecimento, gestação e fertilidade. · Presencial e on-line · @taniagnutri · foto `equipe-tania.jpg`

**`#psicologia` · Psicologia** · Espaço seguro para cuidar da relação com a comida, com o corpo e com você mesma.
- Alexandra Invitti · Psicologia com orientação familiar. Atende homens, mulheres, jovens e crianças. · Presencial · @alexandrainvitti.psico · sem foto
- Gabriella Sponton · Psicologia para mulheres adultas. · Presencial · @gabriellaspontonpsi · sem foto
- Beatriz Nietsche · Psicologia com foco em infância e adolescência. · Presencial · @beatriznietchepsi · sem foto

**`#terapia` · Terapia** · Cuidado voltado à saúde mental e ao bem-estar.
- Talita Porto · Terapeuta de saúde mental. Atende homens e mulheres. · Presencial · @talitaportoterapias · foto `equipe-talita.jpg`

**`#capilar` · Saúde capilar** · Cuidado com os fios e com o couro cabeludo como parte do bem-estar integral.
- Bianca Folske · Saúde capilar, com tratamento de condições do couro cabeludo. · Presencial · sem Instagram · foto `equipe-bianca.jpg`, `object-position: 72% 30%`

`[PENDÊNCIA: fotos de Alexandra, Gabriella e Beatriz (clínica). CRN/CRP das demais profissionais (clínica). Modalidade de Talita e Bianca "a confirmar" (clínica); o site mostra "Presencial" sem ressalva. Folske × Folks. object-position de Tânia e Talita: fotos novas (29/10), o Codinho define pelo enquadramento e registra.]`

### 7. Chamada final (bloco verde; grafismo `grafismo-4`)
- H2: Não sabe com quem *começar*?  ·  correção sobre o mock, que tinha espaço antes do "?"
- Texto: Nosso atendimento ajuda a encontrar quem faz mais sentido para o seu momento.
- Botão: Agendar consulta → `/contato#agendar`
- Nota: Antônio Carlos/SC e on-line para todo o Brasil

---

## Método Maya · `/metodo`

Metadata: título "Método Maya"; descrição: Humanização e ciência caminhando juntas: os quatro pilares e as quatro etapas da jornada na Clínica Maya.

Seções do mock: Abertura · Pilares · Etapas · Diferenciais · Como tudo começa · Chamada final. Página conceitual, sem conteúdo comercial. É a página do momento de cena do site (mapa de movimento: `stack` nos pilares).

### 1. Abertura (fundo bege; grafismo `grafismo-4`; foto `clinica-3.jpg`, alt "Detalhe do consultório")
- H1: Método Maya
- Texto: Humanização e ciência caminhando juntas: um jeito de cuidar que combina evidências científicas com escuta ativa, empatia e respeito pelo seu ritmo.

### 2. Pilares (bloco verde; grafismo `grafismo-3`; sem símbolo)
- H2: Os quatro pilares
- Lead: O que sustenta cada jornada dentro da clínica.
- 4 itens (número · nome · texto):
  - 01 · Acolher · Escuta ativa, respeito e ausência de julgamentos: compreender a sua história antes de qualquer plano.
  - 02 · Cuidar · Condutas individualizadas, com base em evidências científicas e atenção à saúde como um todo.
  - 03 · Transformar · Mudanças sustentáveis de hábitos, de comportamento e da relação com a comida e com o autocuidado.
  - 04 · Consolidar · Manutenção do que foi conquistado e prevenção de recaídas, com acompanhamento próximo.

### 3. Etapas (fundo bege)
- H2: As quatro etapas da *jornada*
- Lead: Da primeira conversa à consolidação dos novos hábitos.
- 4 itens (número · nome · texto):
  - 1 · Descoberta · A primeira consulta: sua história, seus objetivos e o ponto de partida.
  - 2 · Planejamento · O plano individual, construído com você e com a equipe.
  - 3 · Acompanhamento · Consultas, reavaliações e suporte também entre os encontros.
  - 4 · Consolidação · Os novos hábitos viram o seu novo jeito de viver.

### 4. Diferenciais (fundo creme; símbolo `corpo-mente-espirito-escuro.png` decorativo sobre fundo sólido, sem grafismo, regra 9 do mapa; sem fotos)
- H2: O que torna o método diferente
- 4 cards (título · texto):
  - Humanização e ciência · Evidências científicas aplicadas com escuta e sensibilidade.
  - Personalização · Nenhum plano é igual ao outro, porque nenhuma história é.
  - Corpo, mente e emoções · As três dimensões cuidadas juntas, por uma equipe integrada.
  - Comunidade · Você caminha acompanhada, pela equipe e por quem vive a mesma jornada.

### 5. Como tudo começa (fundo bege; fotos `home-1.jpg` alt "Recepção da clínica" e `clinica-2.jpg` alt "Detalhe da recepção")
- H2: Como tudo começa
- Parágrafo 1: Tudo começa com uma conversa, com tempo de verdade para escutar você antes de qualquer plano.
- Parágrafo 2: É a partir dela que o caminho é desenhado, com quem faz mais sentido para o seu momento e, quando for o caso, com outras áreas da clínica trabalhando junto.
- Subtítulo (H3): O que a gente quer entender
- Lista: Sua história e o que você já tentou · Rotina e contexto de vida · Qualidade do sono · Ansiedade e saúde emocional · Relação com a comida

### 6. Chamada final (bloco verde; grafismo `grafismo-5`)
- H2: A sua jornada começa com uma conversa
- Botão: Agendar a primeira consulta → `/contato#agendar`
- Nota: Antônio Carlos/SC e on-line para todo o Brasil

`[PENDÊNCIA: "Origem e significado" do nome Maya existe no esqueleto v3 como seção a validar pela cliente; o mock v3.1 não a tem. Fica fora até a cliente mandar o texto.]`

---

## Emagrecimento · `/emagrecimento`

Metadata: título "Emagrecimento saudável"; descrição: Acompanhamento médico e nutricional, com apoio emocional quando fizer sentido. A porta de entrada é a consulta com a Dra. Mayara.

Seções do mock: Abertura · Porta de entrada · Quem faz parte · O que faz parte · Programas · FAQ · Chamada final. **Proibido:** tabela ou comparativo, duração, número de consultas, preço, Maya Exclusivo, Maya Presença, "protocolo".

### 1. Abertura (fundo bege; grafismo `grafismo-3`)
- H1: Emagrecimento saudável, sem *radicalismos*
- Texto: Acompanhamento médico e nutricional, com apoio emocional quando fizer sentido. Cada plano nasce da sua história.

### 2. Porta de entrada (fundo creme; foto `equipe-mayara.jpg`, alt "Dra. Mayara Brasil")
- H2: A porta de entrada é a consulta
- Texto: Se você ainda não sabe qual caminho faz sentido, comece por uma consulta com a Dra. Mayara. É nela que vocês desenham juntas o próximo passo, com ou sem programa. Ninguém precisa escolher nada antes.
- Botão: Agendar consulta → `/contato#agendar` · Link: Conhecer a Dra. Mayara → `/dra-mayara-brasil`

`[PENDÊNCIA: o esqueleto v3 prevê um bloco "Para quem não é" nesta seção; o mock v3.1 não o tem. Segue o mock; registrar para a Amanda decidir no pacote da Fase 6.]`

### 3. Quem faz parte (fundo bege; sem grafismo)
- H2: Quem pode fazer parte do seu plano
- Lead: O acompanhamento é médico e nutricional. A psicologia entra quando faz sentido para você e para a equipe.
- 3 cards (nome · texto · link "Conhecer →"):
  - Medicina · Avaliação, condução e reavaliações do tratamento, com a Dra. Mayara Brasil. Presencial e on-line. · `/equipe#medicina`
  - Nutrição · Alimentação possível para a sua rotina, sem terrorismo nutricional, com Tânia Guesser. Presencial e on-line. · `/equipe#nutricao`
  - Psicologia · Espaço seguro para cuidar da ansiedade, da autoestima e da relação com a comida. Presencial em Antônio Carlos/SC. · `/equipe#psicologia`

### 4. O que faz parte (fundo creme; grafismo `grafismo-4`)
- H2: O que costuma fazer parte do acompanhamento
- Lead: Cada plano é individual, mas alguns cuidados aparecem em toda a jornada.
- Lista (6): Plano de ação por escrito ao final dos encontros, para aplicar no dia a dia · Suporte próximo entre as consultas · Acolhimento emocional, sem julgamentos · Reavaliações periódicas do plano · Olhar além da balança: energia, ansiedade, sono, autoestima e comportamento · Acesso ao Círculo Maya, comunidade de pacientes ativas com dicas, receitas e motivação

### 5. Programas (fundo bege; sem grafismo)
- H2: Depois da consulta, um caminho *natural*
- Lead: Para quem precisa de mais do que uma consulta, a clínica tem programas de acompanhamento. A Dra. Mayara indica qual faz sentido para o seu momento.
- 3 cards (nome · uma frase), sem link, sem preço, sem duração:
  - Maya Essencial · Uma estrutura de tratamento completa e individualizada, para começar com acompanhamento próximo.
  - Maya Evolução · Um programa mais abrangente, para jornadas que pedem acompanhamento mais prolongado ou mais complexas.
  - Maya Contínuo · Voltado à continuidade do cuidado, para manter o que já foi conquistado.

### 6. FAQ (fundo creme; perguntas abertas por clique, uma por vez ou livres, escolha do Codinho; conteúdo sempre no DOM)
- H2: Perguntas frequentes
- 4 pares:
  - Preciso escolher um programa antes de agendar? · Não. Você começa pela consulta, e a Dra. Mayara indica o caminho que faz sentido depois de conhecer a sua história.
  - Posso fazer só a consulta? · Pode. A consulta avulsa é uma porta de entrada, e o acompanhamento em programa é uma possibilidade, sem obrigação.
  - Posso ser acompanhada on-line? · Sim. Medicina e nutrição atendem on-line para todo o Brasil. A psicologia, por enquanto, é presencial em Antônio Carlos/SC.
  - A psicologia faz parte do acompanhamento? · Pode fazer, conforme a sua necessidade e a indicação da equipe. Ela também pode ser procurada separadamente.

### 7. Chamada final (fundo creme; grafismo `grafismo-5`; botão verde)
- H2: O primeiro passo é sempre o mesmo: uma conversa
- Botão: Agendar consulta → `/contato#agendar`
- Nota: Antônio Carlos/SC e on-line para todo o Brasil

---

## Dra. Mayara Brasil · `/dra-mayara-brasil`

Metadata: título "Dra. Mayara Brasil"; descrição: Médica de família, com atuação em emagrecimento, e fundadora da Clínica Maya, em Antônio Carlos/SC. Consultas presenciais e on-line.

Seções do mock: Abertura · Trajetória · Como ela atende · Formação e registro · Chamada final. **Única página onde a duração de ~1h30 aparece.** Nunca "especialista em emagrecimento".

### 1. Abertura (fundo bege; grafismo `grafismo-4`; foto `equipe-mayara.jpg`, alt "Dra. Mayara Brasil")
- Eyebrow: Medicina · Responsável técnica
- H1: Dra. Mayara Brasil
- Texto: Médica de família, com atuação em emagrecimento, e fundadora da Clínica Maya. Uma trajetória guiada pela escuta.
- Linha de registro: Médica de Família · CRM SC 21112 · RQE 22484
- Botão: Agendar consulta → `/contato#agendar` · Link externo: @dramayarabrasilm → `https://instagram.com/dramayarabrasilm` (nova aba)

### 2. Trajetória (fundo creme)
- H2: Trajetória
- Parágrafo 1: Médica de família e comunidade, com mais de 10 anos de experiência médica, a Dra. Mayara fundou a Clínica Maya em Antônio Carlos, na Grande Florianópolis, para cuidar de cada paciente com ciência e com tempo de escuta.
- Parágrafo 2: Hoje, sua principal área de atuação é o tratamento médico do sobrepeso e da obesidade, sempre de forma individualizada e sem promessas fáceis. Atende adultos, presencialmente e on-line.

`[PENDÊNCIA: "mais de 10 anos" e os fatos da trajetória vêm do mock aprovado, não de material da cliente; confirmar com a Dra. Mayara no pacote da Fase 6 (Apêndice B do plano: fatos da trajetória, dono cliente).]`

### 3. Como ela atende (fundo bege)
- H2: Como ela atende
- Texto: Consultas de aproximadamente 1h30, que olham além da balança: sono, rotina, história, ansiedade e relação com a comida fazem parte da conversa. Quando faz sentido, o cuidado é integrado com nutrição, psicologia e outras áreas da clínica.

### 4. Formação e registro (fundo creme)
- H2: Formação e registro
- Linha: Médica de Família · CRM SC 21112 · RQE 22484

`[PENDÊNCIA: o mock traz "Graduação e demais formações: a preencher com a Dra. Mayara." Anotação interna; não vai ao ar. A seção mostra só a linha de registro até a cliente mandar a formação.]`

### 5. Chamada final (bloco verde)
- H2: A primeira consulta é o começo da jornada
- Botões: Agendar presencial (sólido bege) → `/contato#agendar` · Agendar on-line (contorno bege) → `/contato#agendar`

---

## Atendimento on-line · `/atendimento-online`

Metadata: título "Atendimento on-line"; descrição: Consultas on-line de medicina e nutrição para todo o Brasil, com a mesma escuta do atendimento presencial. Como funciona, passo a passo.

Seções do mock: Abertura · Como funciona · O que muda / Quem atende · FAQ · Chamada final. **Sem 1h30** (só na página da Dra. Mayara).

### 1. Abertura (fundo bege; grafismo `grafismo-5`)
- H1: O mesmo cuidado, onde você *estiver*
- Texto: Consultas on-line de medicina e nutrição para todo o Brasil, com a mesma escuta e a mesma atenção do atendimento presencial.

### 2. Como funciona (fundo creme)
- H2: Como funciona, passo a passo
- 6 passos (número · título · texto):
  1. Agende · Pelo WhatsApp da recepção, você escolhe data e horário.
  2. Formulário pré-consulta · Algumas perguntas para a consulta começar mais funda.
  3. Confirmação · O pagamento por Pix confirma o seu horário.
  4. Link da sala · Você recebe o link da videochamada antes da consulta.
  5. Sua consulta · Tempo de verdade para ouvir a sua história.
  6. Receitas digitais · Prescrições e pedidos de exame chegam no seu WhatsApp.

### 3. O que muda e quem atende (fundo bege; duas colunas)
- H2: O que muda em relação ao presencial
- Parágrafo 1: Na consulta on-line não há exame físico: peso e medidas são informados por você, e a avaliação se adapta a isso com segurança.
- Parágrafo 2: Receitas e pedidos de exame chegam em formato digital.
- H2: Quem atende on-line
- Parágrafo 1: Medicina e nutrição atendem on-line para todo o Brasil.
- Parágrafo 2: A psicologia, a terapia e a saúde capilar, por enquanto, são apenas presenciais em Antônio Carlos/SC.

### 4. FAQ (fundo creme; mesmo componente `<details>` do Emagrecimento)
- H2: Perguntas frequentes
- 4 pares:
  - Preciso instalar algum aplicativo? · Não. A consulta acontece pelo navegador, em um link seguro.
  - A consulta on-line tem a mesma qualidade? · Sim, com a mesma escuta e o mesmo cuidado do atendimento presencial.
  - Receitas digitais valem na farmácia? · Sim, prescrições digitais têm validade em todo o território nacional.
  - E se eu preferir migrar para o presencial? · Você pode alternar entre as modalidades ao longo do acompanhamento.

### 5. Chamada final (bloco verde)
- H2: Sua consulta on-line começa com uma mensagem
- Botão: Agendar consulta on-line → `/contato#agendar`

`[PENDÊNCIA: o passo 3 (Pix) e a frase sobre validade de prescrição digital vêm do mock aprovado; confirmar com a Amanda no pacote da Fase 6 se a clínica quer o Pix explícito no site.]`

---

## Blog · `/blog` e `/blog/[slug]`

Metadata da lista: título "Blog"; descrição: Textos da equipe da Clínica Maya sobre emagrecimento, saúde mental, saúde da mulher e saúde capilar, sem alarmismo e sem promessas. Metadata do post: `seoTitle` ou `title`; `seoDescription` ou `excerpt`.

### Lista (fundo bege na abertura com `grafismo-3`; grade de cards em creme)
- H1: Blog da Clínica *Maya*
- Lead: Conteúdo escrito pela nossa equipe, para você entender o próprio corpo sem alarmismo e sem promessas.
- Filtro por categoria, chips: Todos · Emagrecimento · Saúde mental · Saúde da mulher · Saúde capilar (os nomes vêm dos documentos `category`; "Todos" é fixo).
- Card: capa · "Categoria · N min" · título · resumo (`excerpt`) · "Por {área da autora}". Mesmo `CardPost` da Home, com resumo.
- **Estado vazio** (sem post publicado, ou categoria sem post): frase única, sem botão: Em breve, os primeiros textos da equipe.  ·  frase exata a entrar em `permitidos` da varredura (Decisão 007, item 5)
- Os títulos de post do mock são exemplo de layout e **não vão para o código**.

### Post
- Linha superior: Blog · {Categoria} · {N} min de leitura
- H1: {title}
- Linha de autoria: {área da autora} · Clínica Maya
- Data: {publishedAt} por extenso em pt-BR (ex.: 12 de agosto de 2026)
- Capa: `mainImage` com `alt` do documento; sem imagem, sem bloco de capa
- Corpo: Portable Text (`body`), com títulos, parágrafos, listas, negrito, itálico, links e imagens com `alt`
- Bloco de chamada após o corpo (bloco verde, como no mock): H2: Que tal conversar sobre isso com a nossa equipe? · Texto: A primeira consulta é o espaço certo para essa conversa, sem julgamentos. · Botão: Agendar consulta → `/contato#agendar`
- Posts relacionados: H2: Posts relacionados · até 3 cards da mesma categoria (ou os mais recentes, se não houver), sem o post atual; sem nenhum outro post, a seção não aparece

---

## Contato · `/contato`

Metadata: título "Contato e agendamento"; descrição: Agende presencial em Antônio Carlos/SC ou on-line para todo o Brasil. Fale com a Clínica Maya pelo WhatsApp.

Seções do mock: Abertura com dois cards · Onde estamos / Redes / Formulário (`id="agendar"`). **Único destino de agendamento do site:** WhatsApp (48) 99620-5000 com mensagem montada.

### 1. Abertura (fundo bege; grafismo `grafismo-4`)
- H1: Vamos *conversar*?  ·  correção sobre o mock, que tinha espaço antes do "?"
- Card Presencial: H2: Presencial · Texto: Na clínica, em Antônio Carlos/SC, um espaço pensado para você se sentir em casa. · Botão: Agendar pelo WhatsApp → `#agendar`
- Card On-line: H2: On-line · Texto: Por videochamada, para todo o Brasil, com medicina e nutrição. · Link: Como funciona → `/atendimento-online` · Botão: Agendar pelo WhatsApp → `#agendar`

### 2. Onde estamos, Redes e Formulário (fundo creme; grafismo `grafismo-3`)
- H2: Onde estamos
- Av. João Antônio Besen, 265 / Centro, Antônio Carlos/SC · CEP 88180-211 / WhatsApp (48) 99620-5000 / Segunda a sexta, 8h às 18h
- Link: Ver no Google Maps → URL de busca do Google Maps com o endereço, nova aba (sem iframe, sem chave, sem cookie de terceiro)
- H2: Redes
- @clinicamaya.ac → `https://instagram.com/clinicamaya.ac` · @dramayarabrasilm → `https://instagram.com/dramayarabrasilm` (nova aba)
- H2 (`id="agendar"`): Prefere que a gente chame você?
- Lead: Deixe seu contato e retornamos pelo WhatsApp.
- Campos: Nome (texto) · WhatsApp (telefone) · Com quem você quer agendar? (chips: Ainda não sei · Medicina · Nutrição · Psicologia · Terapia · Saúde capilar; padrão "Ainda não sei") · Como prefere ser atendida? (chips: Presencial · On-line; padrão Presencial) · Mensagem (opcional) (textarea)
- Botão: Enviar pelo WhatsApp → abre `https://wa.me/5548996205000?text=` com a mensagem montada
- Mensagem montada, literal do mock: `Olá! Me chamo {nome}. Gostaria de agendar ({modalidade em minúsculas}) com: {área}.` + (se houver WhatsApp) ` Meu WhatsApp: {whatsapp}.` + (se houver mensagem) ` {mensagem}` · sem nome, o botão fica desabilitado e o campo mostra que é obrigatório
- Nota sob o botão: Ao enviar, você concorda com a nossa política de privacidade. (link para `/politica-de-privacidade`)
- **Nada é armazenado pelo site**: o formulário só monta o texto e abre o WhatsApp da pessoa.

`[PENDÊNCIA: mapa. O mock tem um retângulo "mapa"; o esqueleto diz "Mapa → dev". Decisão desta copy: link para o Google Maps em vez de iframe (sem cookie de terceiro antes do banner de consentimento da Fase 5). Se a Amanda quiser mapa embutido, entra na Fase 5 com o consentimento.]`

---

## 404 · `not-found`

Metadata: título "Página não encontrada".

- Eyebrow: Erro 404
- H1: Essa página não existe
- Texto: O endereço pode ter mudado ou ter sido digitado errado. Os caminhos abaixo levam de volta.
- Links: Página inicial → `/` · Equipe → `/equipe` · Contato → `/contato`
- Fundo bege; grafismo `grafismo-5` em baixa opacidade.

---

## Política de privacidade · `/politica-de-privacidade`

Metadata: título "Política de privacidade"; descrição: Como a Clínica Maya trata os dados de quem visita o site e entra em contato.

Texto base para **revisão jurídica no pacote da Fase 6** (Fase 2 do plano). Tom direto, sem juridiquês onde não precisa. Fundo bege; sem grafismo; largura de prosa.

- H1: Política de privacidade
- Linha: Vigente a partir de {data do go-live}  ·  o Codinho usa um placeholder de data em `lib/conteudo/`, preenchido na Fase 7

### Quem somos
Este site é da Clínica Maya, clínica de saúde integral com sede na Av. João Antônio Besen, 265, Centro, Antônio Carlos/SC, CEP 88180-211. Responsável técnica: Dra. Mayara Brasil, CRM SC 21112. Quando esta política fala em "nós", fala da Clínica Maya.

`[PENDÊNCIA jurídico: razão social e CNPJ da clínica; nome e e-mail do encarregado de dados (LGPD, art. 41). Sem e-mail no domínio hoje, o contato do encarregado fica pendente.]`

### Quais dados tratamos
O site não pede cadastro e não guarda dados pessoais em banco próprio. O que acontece em cada situação:
- **Formulário de contato.** Os campos que você preenche (nome, WhatsApp, área, modalidade e mensagem) são usados apenas para montar uma mensagem que é enviada pelo seu próprio aplicativo de WhatsApp para a recepção da clínica. O site não armazena esses dados. A partir daí, a conversa segue pelo WhatsApp, sob a política de privacidade do WhatsApp e sob o sigilo da clínica.
- **Navegação.** Nesta versão do site não usamos cookies de análise nem de publicidade. Se passarmos a usar ferramentas de medição de audiência ou de anúncios, isso só acontecerá com o seu consentimento, pedido por um aviso no próprio site, e esta política será atualizada antes.
- **Hospedagem.** O site é servido por provedores de infraestrutura que registram dados técnicos de acesso (endereço IP, data e hora, navegador) pelo tempo necessário à segurança e ao funcionamento do serviço.

### Prontuário e dados de saúde
Dados de consulta, exames e prontuário não passam por este site. Eles são tratados nos sistemas da clínica, sob sigilo profissional e sob as normas do Conselho Federal de Medicina e dos demais conselhos profissionais.

### Para que usamos os dados
Para responder ao seu contato, agendar e confirmar consultas e manter o site seguro e funcionando. Não vendemos nem cedemos dados pessoais a terceiros para fins de marketing.

### Com quem compartilhamos
Com os provedores que fazem o site funcionar (hospedagem e gestão de conteúdo), com o WhatsApp quando você envia a mensagem, e com autoridades quando a lei exigir. Cada provedor trata os dados segundo a própria política e sob contrato conosco.

### Seus direitos
A Lei Geral de Proteção de Dados (Lei 13.709/2018) garante a você confirmar se tratamos seus dados, acessá-los, corrigi-los, pedir anonimização ou exclusão, revogar consentimento e obter informações sobre compartilhamentos. Para exercer qualquer direito, fale com a clínica pelo WhatsApp (48) 99620-5000 ou pessoalmente no endereço acima.

### Mudanças nesta política
Quando algo mudar, publicaremos a nova versão aqui, com a data de vigência atualizada.

---

## Fotos necessárias para os Lotes 1, 2 e 3a (origem: `clinica_maya\revisao_mock\r20261014\web\`, destino: `public/fotos/`)

Lote 1: `home-1.jpg` · `home-2.jpg` · `equipe-mayara.jpg` · `clinica-1.jpg` · `clinica-2.jpg` · `clinica-3.jpg` · `clinica-4.jpg`
Lote 2: `equipe-arthur.jpg` · `equipe-bianca.jpg` · `equipe-talita.jpg` · `equipe-tania.jpg` (todas já em `public/fotos/`, 29/10)

`[PENDÊNCIA: confirmar que os sete nomes existem na pasta de origem com essa grafia; se divergirem, renomear na cópia, não no código.]`

---

# Revisão v2 (10/11/2026): deltas que prevalecem sobre as seções acima

Fonte: `REVISÕES SITE V2.docx` (Amanda, com os pedidos da Dra. Mayara), reunião de 09/11, certificado do CRM-SC e avaliações públicas do Google. Onde um item abaixo contradiz uma seção anterior, **vale o item abaixo**.

## Global

- **Rodapé, linha final:** © 2026 Clínica Maya · Todos os direitos reservados  ·  Clínica Dra. Mayara Brasil Ltda · Inscrição CRM-SC nº 11127 · Responsável técnica: Dra. Mayara Brasil Machado · CRM-SC 21112 · RQE 22484
- **Política de privacidade, "Quem somos":** Este site é da Clínica Maya (Clínica Dra. Mayara Brasil Ltda, CNPJ 52.845.958/0001-87, inscrita no CRM-SC sob o nº 11127), clínica de saúde integral com sede na Av. João Antônio Besen, 265, Centro, Antônio Carlos/SC, CEP 88180-211. Responsável técnica: Dra. Mayara Brasil Machado, CRM-SC 21112. Quando esta política fala em "nós", fala da Clínica Maya.  ·  `[PENDÊNCIA: encarregado de dados continua sem nome e sem e-mail.]`
- **Grafismos:** só os três originais da marca (3, 4, 5), sem espelhar, sem esticar fora de proporção; escala uniforme é permitida. Os "campos de linhas" saem de todas as páginas.
- **Cards de área (Home e A Clínica):** só nome da área e texto; **sem nomes de profissionais e sem modalidade**. Nome e modalidade existem só na Equipe.

## Home

- **Hero:** foto passa a ser a fachada, `public/fotos/clinica-1.jpg`, alt "Fachada da Clínica Maya". Grafismo do hero é o maior do site, `grafismo-4` (o de várias folhas), ao fundo.
- **Áreas de cuidado:** cards sem nomes e sem modalidade (regra global).
- **Dores ("Talvez você se reconheça aqui"): seção removida.** A cliente acha que confunde; a identificação virá pelos posts do blog.
- **Faixa emagrecimento, texto novo:**
  - H2: Emagrecimento saudável, sem radicalismos
  - Texto: Na primeira consulta, a Dra. Mayara conhece a sua história e indica o programa de acompanhamento que faz mais sentido para você. Além das consultas médicas, pode contar com o apoio de nutrição, psicologia e outras áreas da clínica. A decisão é sempre compartilhada: nada é imposto ou obrigatório.
  - Botão: Saiba mais → `/emagrecimento`
- **Avaliações (seção nova, entre Dra. Mayara e Blog; substitui o espaço reservado de prova social):**
  - H2: O que dizem as pacientes
  - Lead: Avaliações públicas deixadas no Google.
  - 3 depoimentos, transcritos literalmente, nome com inicial do sobrenome:
    1. "Ótimo espaço, atendimento maravilhoso na recepção e a Dra. Mayara é ótima, cuidadosa em cada detalhe e sempre atenciosa e prestativa nas diferentes necessidades dos pacientes." · Joice F.
    2. "Uma clínica acolhedora, organizada e com profissionais muito atenciosos e competentes. É muito bom ser atendida em um lugar onde somos tratados com carinho, respeito e profissionalismo." · Elisa
    3. "Desde a recepção até o atendimento com a doutora Mayara. Ela é muito atenciosa comigo e a nutri também." · Marivone M.
  - Botão: Ver todas as avaliações no Google → `https://share.google/nynv1xQtxqTvIDMBR` (nova aba)
  - Regra: sem nota numérica fixa no site (muda), sem depoimento que cite peso, quilos, prazo ou resultado (CFM 2.336/2023). Depoimentos de Fernanda e Carla ficam fora por isso.

## A Clínica

- **Espaço:** terceira foto passa a ser o consultório médico, `consultorio-1.jpg`, alt "Consultório médico da Clínica Maya"; quarta foto passa a ser a sala de saúde capilar, `consultorio-2.jpg` (provisória; a gestora fotografa de novo), alt "Sala de saúde capilar da Clínica Maya". Primeira e segunda continuam `clinica-1.jpg` e `clinica-2.jpg`.
- **Quem faz a clínica:** cards sem nomes e sem modalidade (regra global).

## Equipe (substitui integralmente os cards da seção Equipe acima)

Card: foto (quando houver) · nome · título e registro · resumo · modalidade · Instagram (nova aba). Textos literais da gestora.

**`#medicina` · Medicina**
- Dra. Mayara Brasil · Médica de Família · CRM SC 21112 · RQE 22484 · Médica de família e fundadora da clínica, com atuação em emagrecimento e saúde. Atende adultos com escuta e tempo, cuidando de cada história de forma individualizada. · Presencial e on-line · @dramayarabrasilm · foto `equipe-mayara.jpg`
- Dr. Arthur Hank · Cardiologista · CRM SC 18646 · RQE 16250 · Cardiologista, com foco na prevenção e no tratamento de doenças do coração. Atende adultos e idosos com escuta atenta e orientações claras, baseadas em evidências. · Presencial · @dr.arthurhank_cardiologista · foto `equipe-arthur.jpg`
- `[PENDÊNCIA: Dra. Beatriz Dalssasso, nova médica: aguardando dados e foto; não entra até vir.]`

**`#nutricao` · Nutrição**
- Tânia Guesser · Nutricionista · CRN-10 11976 · Nutricionista com foco em emagrecimento e performance esportiva. Atende mulheres com escuta e estratégias que cabem na rotina, sem dietas impossíveis de manter. · Presencial e on-line · @taniagnutri · foto `equipe-tania.jpg`

**`#psicologia` · Psicologia**
- Alexandra Invitti · Psicóloga · CRP 12/09797 · Psicóloga que atende crianças, adolescentes, adultos e casais, com orientação familiar, avaliação neuropsicológica e apoio ao comportamento alimentar. · Presencial · @alexandrainvitti.psico · foto `equipe-alexandra.jpg`
- Gabriella Sponton · Psicóloga · CRP 32348 · Psicóloga que atende mulheres com ansiedade, depressão, maternidade e mudanças de vida. Oferece um espaço de acolhimento, sem julgamentos, para entender a própria mente. · Presencial e on-line · @gabriellaspontonpsi · foto `equipe-gabriella.jpg`
- Beatriz Nietsche · Psicóloga · CRP 12/7482 · Psicóloga que atende crianças e adolescentes, auxiliando no desenvolvimento emocional e no enfrentamento de desafios relacionados à infância e à adolescência. Oferece um espaço de acolhimento e escuta, respeitando a singularidade de cada criança e sua família. Também realiza orientação parental. · Presencial e on-line · @beatriznietchepsi · foto `equipe-beatriz.jpg`

**`#terapia` · Terapia**
- Talita Porto · Enfermeira · COREN-SC 243287 · Enfermeira e terapeuta, com mestrado em Saúde Mental e Atenção Psicossocial. Acompanha pessoas a partir de 11 anos em processos de autoconhecimento, autoestima e relações. · Presencial · @talitaportoterapias · foto `equipe-talita.jpg`

**`#capilar` · Saúde capilar**
- Bianca Folzke · Fisioterapeuta · CREFITO 294907-F · Fisioterapeuta tricologista que atende pessoas com queda de cabelo e afinamento dos fios. Avalia o couro cabeludo em detalhes. · Presencial e on-line · @biancamelofolzke · foto `equipe-bianca.jpg`

Resolve a pendência Folske × Folks: a grafia é **Folzke**. Bios longas (`CV_EQUIPE.docx`) ficam para os pop-ups de cada profissional, depois da publicação.

## Método

- **Abertura:** foto passa a ser `metodo-1.jpg` (convertida do HEIC da pasta), alt "Ambiente da Clínica Maya".

## Emagrecimento

- **Abertura, texto:** Na primeira consulta, a Dra. Mayara conhece a sua história e indica o programa de acompanhamento que faz mais sentido para você. Além das consultas médicas, pode contar com o apoio de nutrição, psicologia e outras áreas da clínica. A decisão é sempre compartilhada: nada é imposto ou obrigatório.
- **Porta de entrada, texto:** É nela que vocês decidem como será o seu tratamento e sua jornada de emagrecimento.  ·  botão e link permanecem
- **Card novo "Conheça a Dra. Mayara"**, entre Porta de entrada e Quem faz parte, fino, com foto pequena (`equipe-mayara.jpg`), eyebrow "Medicina · Responsável técnica", texto: Médica de família e fundadora da clínica. Conheça a trajetória, como é a consulta e a formação. · Link: Conheça a Dra. Mayara → `/dra-mayara-brasil`
- **Quem faz parte:** o card Medicina continua levando a `/equipe#medicina` (lá estão a Dra. Mayara e o Dr. Arthur).

## Dra. Mayara (substitui as seções 2, 3 e 4 acima)

### Sobre a Dra. Mayara
- Parágrafo 1: A Dra. Mayara Brasil é médica de Família e Comunidade, com mais de 10 anos de experiência. Ela fundou a Clínica Maya, em Antônio Carlos, na Grande Florianópolis, com um propósito claro: oferecer um cuidado baseado em ciência, com tempo para ouvir cada paciente de verdade.
- Parágrafo 2: Hoje, seu foco é o tratamento médico do sobrepeso e da obesidade, sempre individualizado e sem julgamentos. Atende adultos presencialmente e on-line.

### Como é a consulta
- Parágrafo 1: A consulta dura cerca de 1h30. Esse tempo existe para conhecer a fundo a sua história, a sua rotina e o que tem dificultado o seu emagrecimento até aqui, com escuta atenta e sem pressa.
- Parágrafo 2: O olhar vai além da balança. Sono, ansiedade, comer emocional, compulsão alimentar e a sua relação com a comida fazem parte da conversa, assim como a investigação de metabolismo, alterações hormonais e deficiências de vitaminas.
- Parágrafo 3: Na consulta presencial, além do exame físico e das medidas corporais, é feita a bioimpedância, que mostra a sua composição corporal e ajuda a acompanhar sua evolução com mais precisão do que o peso sozinho.
- Parágrafo 4: A partir disso, vocês constroem juntas um plano de tratamento individualizado, pensado para caber na sua vida e ser sustentável a longo prazo.

### Formação
- Graduação em Medicina · Universidade do Sul de Santa Catarina (UNISUL) · 2014
- Título de Especialista em Medicina de Família e Comunidade · SBMFC/AMB
- Membra da ABESO · Associação Brasileira para o Estudo da Obesidade e da Síndrome Metabólica
- Linha de registro: Dra. Mayara Brasil Machado · CRM-SC 21112 · RQE 22484 · Medicina de Família e Comunidade

`[PENDÊNCIA: universidade e ano vieram entre colchetes no doc da gestora; confirmar com a Dra. antes da publicação. "Mais de 10 anos" agora é texto da própria cliente.]`

## Fotos novas (origem: pasta "site" do Google Drive → `revisao_mock\r20261014\web\` → `public/fotos/`)

`consultorio-1.heic` → `consultorio-1.jpg` · `consultorio-2.heic` → `consultorio-2.jpg` · `método-1.heic` → `metodo-1.jpg` · `equipe-gabriella.jpeg` → `equipe-gabriella.jpg` · `equipe-beatriz.jpg` · `equipe-alexandra.jpg` (todas convertidas e em `public/fotos/` em 10/11; HEIC via pillow-heif, lado maior 2000px, JPEG q85)

## Pop-ups da Equipe (v1.3.1 e v1.3.2, 10/11): bios longas

Fonte: `CV_EQUIPE.docx` (respostas das próprias profissionais à gestora), editadas para o tom da casa e para o filtro regulatório: sem nome de técnica de psicoterapia, sem duração de consulta fora da página da Dra. Mayara, sem promessa, sem medicamento. Respostas sobre vida pessoal fora do consultório não entram (nem todas responderam; o pop-up é profissional). Estrutura de cada pop-up: cabeçalho igual ao card (foto, nome, título e registro, modalidade, @) e os blocos abaixo; bloco sem texto não aparece.

**Quem tem pop-up ativo:** Alexandra, Bianca, Tânia, Gabriella, Dr. Arthur e Talita (v1.3.2). **Dra. Mayara:** o card leva à página `/dra-mayara-brasil` (o texto dela tem "1h30", que só pode existir lá). **Sem pop-up (card estático, sem clique):** Beatriz Nietsche, até mandar a versão longa.

### Alexandra Invitti
- **Formação:** Graduação em Psicologia. Orientação familiar e educação parental. Neuropsicologia pelo Hospital Albert Einstein.
- **O que atende e para quem:** Atendo crianças, adolescentes, adultos e casais. Realizo avaliação neuropsicológica e, no acompanhamento em equipe, auxilio as pacientes nas questões relacionadas ao comportamento alimentar. Meus atendimentos são presenciais.
- **Como é a primeira consulta:** Recebo a paciente e os familiares com um sorriso, acolhimento e disponibilidade para ouvir. Busco compreender o que ela sente e conhecer sua história de vida: é nesse momento que começamos a construir o vínculo. Espero que ela saia com as emoções mais aliviadas, com pensamentos e ações para refletir e com esperança de melhora.
- **O que não faço e não prometo:** Na minha consulta você não encontrará julgamentos, críticas, imposições ou respostas prontas. Não estabeleço prazos para a melhora, porque cada pessoa tem o próprio tempo, que precisa ser respeitado. Não decido por você, não diminuo a sua dor e não desconsidero a sua história. Caminho ao lado da paciente, com conhecimento científico, técnica e sensibilidade, para ajudá-la a compreender seus sentimentos, desenvolver recursos emocionais e encontrar os próprios caminhos.
- **Por que escolhi essa área:** Escolhi ser psicóloga para ajudar as pessoas a cuidar da saúde mental, enfrentar dificuldades, aliviar emoções e encontrar caminhos para uma vida mais feliz. Acompanhar o desenvolvimento de alguém, perceber suas mudanças e conquistas, é uma das grandes realizações da minha profissão.
- **Frase:** "Eu acredito que cuidar de alguém é ser empático com os sentimentos e as necessidades do ser humano."

### Bianca Folzke
- **Formação:** Fisioterapeuta, pós-graduada em Tricologia e em Saúde da Mulher. Terapeuta capilar pela Academia Brasileira de Tricologia.
- **O que atende e para quem:** Atendo mulheres de todas as idades que estejam passando por queda de cabelo e afinamento dos fios. Meu atendimento é principalmente presencial; para mulheres de outros estados ou que moram mais longe, também atendo on-line.
- **Como é a primeira consulta:** Começa com uma avaliação detalhada. Além de conversar e entender toda a sua história, uso um tricoscópio para analisar o couro cabeludo e os fios. Depois dessa análise, conversamos sobre os objetivos e sobre o que faz sentido para o seu momento. Eu escuto muito. Procuro entender de verdade a dor daquela mulher, validar o que ela está vivendo e nunca julgar o que ela já tentou antes de chegar até mim.
- **O que não faço e não prometo:** Não indico o que a pessoa não precisa. Não comercializo produtos capilares e não realizo procedimentos sem respaldo científico. Meu trabalho é baseado em ciência.
- **Por que escolhi essa área:** Minha história com a tricologia começou de um lugar muito pessoal: depois de uma cirurgia, meu cabelo começou a cair e, mais tarde, a afinar. Passei pelo que muitas das minhas pacientes passam antes de chegar a um diagnóstico e a um cuidado adequado. Foi estudando para cuidar de mim que encontrei a terapia capilar, e foi uma amiga que me perguntou por que eu não atendia. Continuei estudando, me aprofundando, e me tornei tricologista.
- **Frase:** "Eu também já vi meu cabelo cair. Ali, tudo começou."

`[PENDÊNCIA: a versão original da Bianca cita o diagnóstico, a cirurgia e um medicamento; a edição acima deixa a história sem esses nomes. Confirmar com ela se prefere assim ou com mais detalhe.]`

### Tânia Guesser
- **Formação:** Pós-graduada em nutrição clínica, esportiva e materno-infantil. Atendimento voltado ao emagrecimento e à performance esportiva.
- **O que atende e para quem:** Atendo presencialmente e on-line, principalmente mulheres entre 20 e 45 anos que desejam emagrecer, melhorar a performance nos treinos e construir uma relação mais leve com a comida. Mulheres que já tentaram muitas dietas e ainda não encontraram um caminho que funcione de verdade; que treinam, mas não percebem a evolução que gostariam; ou que sentem falta de força e energia para concluir os treinos. A alimentação precisa fazer sentido para o corpo, os objetivos e a vida de cada mulher.
- **Como é a primeira consulta:** É um momento de escuta, acolhimento e compreensão da sua história. Busco conhecer rotina, hábitos, dificuldades, experiências anteriores com dietas e objetivos. A partir dessa conversa, construo uma estratégia individualizada, considerando a sua realidade, sem propor mudanças que não cabem no seu dia a dia. Quero que você saia entendendo os próximos passos e percebendo que é possível cuidar da alimentação sem abrir mão da sua rotina.
- **O que não faço e não prometo:** Não acredito em uma única estratégia alimentar que sirva para todas, nem que emagrecer precise ser marcado por restrições extremas e sofrimento. Não proponho rotinas impossíveis de seguir nem ignoro as dificuldades de cada paciente. Mais do que entregar uma lista de alimentos, quero contribuir para uma relação melhor com a comida e para caminhos possíveis de cuidar da saúde.
- **Por que escolhi essa área:** Sempre tive vontade de cuidar das pessoas antes que elas precisassem chegar ao hospital. Alimentação e exercício são grandes aliados na prevenção e na construção de uma vida com mais saúde. Foi essa visão de cuidado e prevenção que me aproximou da Nutrição.
- **Frase:** "Por você, com você."

### Gabriella Sponton
- **Formação:** Psicologia pela Universidade Paulista (UNIP) e pós-graduação em Psicopatologia pela Universidade Focus.
- **O que atende e para quem:** Você não precisa dar conta de tudo sozinha. Atendo mulheres que enfrentam ansiedade, depressão, desafios da maternidade e mudanças de vida. Acredito que a terapia pode ser um espaço de acolhimento, respeito e autoconhecimento, onde você possa falar sobre o que sente sem medo de julgamentos.
- **Como é o acompanhamento:** Com reflexões, exercícios práticos e psicoeducação, gosto de ajudar cada paciente a compreender melhor a própria mente, reconhecer seus padrões e encontrar novas formas de lidar com o que vive.
- **Frase:** "Entender a mente é o primeiro passo em direção ao bem-estar."

### Dr. Arthur Hank
- **Formação:** Médico pela Universidade Regional de Blumenau (2012) e cardiologista pelo Instituto de Cardiologia de Santa Catarina, em São José (2018).
- **O que atende e para quem:** Atendo adultos e idosos que buscam cuidar melhor da saúde, com foco na promoção da saúde e na prevenção e no tratamento de doenças cardiovasculares. Avalio pacientes com hipertensão, colesterol elevado, insuficiência cardíaca, palpitações, arritmias, queixas de cansaço e também quem passou por infarto, angioplastia ou cirurgia cardíaca. Meu objetivo é ajudar cada paciente a entender melhor a própria saúde, prevenir problemas futuros e encontrar o melhor caminho para cuidar do coração.
- **Como é a primeira consulta:** Gosto de ouvir com cuidado e atenção, entendendo não só as queixas, mas também aspectos da vida, da família e do trabalho que influenciam o bem-estar. Reviso o histórico de saúde, os medicamentos em uso e suas indicações; quando necessário, solicito exames complementares para avaliar a saúde cardiovascular e identificar oportunidades de prevenção. Reforço a importância da atividade física. Faço questão de deixar o paciente à vontade para perguntar, com respostas claras, acessíveis e fundamentadas em evidências científicas.
- **O que não faço e não prometo:** Não prometo resultados fáceis nem acredito em soluções iguais para todos. Cada paciente tem sua história, suas necessidades e seus objetivos. Meu papel é orientar com clareza, usar as melhores evidências disponíveis e construir, junto com o paciente, o caminho mais adequado. Um bom atendimento começa com confiança e expectativas realistas.
- **Por que escolhi essa área:** Escolhi a Cardiologia pela relevância da especialidade e pela forma como ela se relaciona com diversos sistemas do corpo. Gosto de atuar em diferentes etapas da vida do paciente: da prevenção de um infarto ao cuidado e à reabilitação de quem passou por um evento cardiovascular ou por uma cirurgia. Também me identifico com o acompanhamento de pacientes com insuficiência cardíaca, buscando melhorar sintomas, qualidade de vida e prognóstico.
- **Frase:** "Cuidar de alguém é olhar o mundo através dos seus olhos e ter empatia pelas suas angústias."

### Talita Porto (v1.3.2)

Fonte: `Bio clínica Talita Porto.doc` (16/10/2026, respostas dela ao mesmo roteiro). Filtro mais apertado da equipe: o briefing veta divulgar a terapia dela como serviço da clínica e o regulatório veta práticas sem respaldo científico no site de uma clínica médica. O pop-up fica no que a gestora já validou no card (enfermeira, mestrado, escuta, autoestima e relações). Título do terceiro bloco é "Como é a primeira sessão" (ela não usa "consulta").

- **Formação:** Enfermeira pela Universidade Federal de Santa Catarina, com especialização em Saúde da Família e mestrado em Saúde Mental e Atenção Psicossocial pela mesma universidade. Doze anos de trabalho no Sistema Único de Saúde, onde construiu a escuta e o acolhimento de pessoas de realidades muito diferentes. Estudos posteriores em relações familiares e desenvolvimento humano.
- **O que atende e para quem:** Acompanho processos de autoconhecimento e travessias de transformação, com pessoas a partir de 11 anos, presencialmente. Acolho quem quer compreender melhor as próprias emoções, os relacionamentos e a maneira como vem vivendo a própria vida: autoestima, identidade, vínculos afetivos, conflitos emocionais, transições de vida e dificuldades nas relações. Atendo individualmente, casais e grupos, e meu atendimento é aberto a diferentes histórias, identidades, orientações sexuais, configurações familiares e formas de existir.
- **Como é a primeira sessão:** A primeira sessão é, antes de tudo, um encontro. Você pode chegar como está, sem organizar as emoções antes e sem procurar as palavras certas. Começamos pela escuta da sua história, do momento que você vive e do que a trouxe até aqui; não parto de respostas prontas. Também me interessa compreender como as experiências aparecem no corpo, nas relações e no dia a dia. Depois conversamos sobre suas necessidades, suas expectativas e as possibilidades de acompanhamento. Quero que você saia se sentindo respeitada e ouvida, sem a obrigação de ter compreendido ou resolvido tudo no primeiro dia.
- **O que não faço e não prometo:** Não ofereço fórmulas prontas, respostas universais ou garantias de resultado. Não acredito que exista uma única maneira correta de viver, sentir ou se relacionar, e não defino quem a pessoa deveria ser nem quais escolhas precisa fazer. Algumas situações pedem o acompanhamento de outros profissionais, e nesses casos o trabalho é compartilhado com a equipe e com outros serviços de saúde. O cuidado não substitui a autonomia: ele ajuda a pessoa a reconhecer os próprios recursos e a participar, de forma mais consciente, das decisões da sua vida.
- **Por que escolhi essa área:** Comecei na Enfermagem, mas meu interesse pelas pessoas sempre foi além do corpo que adoece. Com o tempo entendi que, por trás de uma queixa, existe alguém atravessado por histórias, relações e valores próprios. A saúde pública aprofundou essa percepção e me levou a estudar o corpo, as emoções e a subjetividade. Me interessa compreender não só o que acontece com alguém, mas como essa pessoa vive aquilo que lhe acontece. Cuidar não é só acompanhar a dor: é também abrir espaço para outras possibilidades de viver.
- **Frase:** "Sou porto, mas não sou cais; sou travessia."

`[PENDÊNCIA (gestora): ficaram fora do pop-up, pelo filtro acima, os títulos e práticas de terapia que ela lista no documento, as especializações fora da enfermagem, o foco temático do mestrado e os temas de sexualidade. A versão curta do card segue a do documento da gestora. Ela pergunta no documento se pode constar atendimento on-line fora da clínica; o card diz presencial, como a gestora mandou. Blocos "O que as pessoas comentam" e "Fora do consultório" não entram, como nas demais.]`

### Textos de interface dos pop-ups (autorizados)
- Botão do card ativo: `aria-label` "Ver mais sobre {nome}"; indicação visual discreta: "Ver mais →" no rodapé do card.
- Botão de fechar: "Fechar". Rodapé do pop-up: botão "Agendar consulta" → `/contato#agendar` e link "Voltar para a equipe" (fecha).

---

# Revisão v3 (19/11/2026), lote A: deltas que prevalecem sobre as seções acima

Fonte: `REVISÕES SITE_V3` (Google Docs da gestora, 16/11) e `CV EQUIPE` (bio da Beatriz Nietsche). Itens 4, 5, 6 e 9 do documento ficam para os lotes seguintes.

## Equipe

- **`#medicina`, descrição da área:** Avaliação e acompanhamento médico, com base em evidências científicas.
- **Dra. Mayara Brasil, resumo do card:** Médica de família e fundadora da clínica, com atuação em emagrecimento e saúde. Atende adultos e cuida de cada história de forma individualizada.
- **Dr. Arthur Hank:** foto nova, mesmo arquivo `equipe-arthur.jpg`.
- **Beatriz Nietsche passa a ter pop-up ativo.** O card curto não muda.

### Beatriz Nietsche (pop-up)

Fonte: `CV EQUIPE` (texto dela à gestora), editado pelo mesmo filtro das demais: sem nome de técnica de psicoterapia, sem "o que comentam" e sem vida fora do consultório. Título do terceiro bloco é "Como são os primeiros encontros".

- **Formação:** Psicóloga, atualmente cursando Neuropsicologia.
- **O que atende e para quem:** Atendo crianças e adolescentes e ofereço também orientação parental, nas modalidades presencial e on-line.
- **Como são os primeiros encontros:** Meu trabalho é pautado pelo acolhimento, pela escuta e pelo respeito à individualidade de cada criança e adolescente. Nos primeiros encontros, busco acolher as dúvidas, dificuldades e preocupações da família, compreender a história e as necessidades da criança e construir, em conjunto, os objetivos do acompanhamento psicológico.
- **Como é o acompanhamento:** Ao longo do processo, utilizo recursos lúdicos, brincadeiras e histórias infantis, escolhidos de acordo com as preferências e necessidades de cada criança. Acredito que esses recursos são ferramentas importantes para favorecer a expressão, o desenvolvimento emocional e a construção de novas habilidades.
- **O que não faço e não prometo:** Procuro respeitar o tempo e a individualidade de cada paciente, sem trabalhar com fórmulas prontas ou expectativas de resultados imediatos. Entendo que o desenvolvimento emocional é um processo gradual, construído com acolhimento, parceria e participação da família.
- **Por que escolhi essa área:** O que me encanta na psicologia infantojuvenil é acompanhar o desenvolvimento e o florescer de cada criança. Acredito no potencial que cada uma carrega e na importância de oferecer um espaço de acolhimento, cuidado e oportunidades para que possa descobrir suas capacidades, desenvolver recursos emocionais e construir sua própria história.
- **Frase:** "Acredito que cuidar de alguém é acolher sua história, respeitar sua individualidade e oferecer caminhos para que possa desenvolver suas potencialidades."

`[PENDÊNCIA (gestora): a formação em uma técnica específica de psicoterapia, citada por ela, ficou fora pelo filtro. Confirmar com a Beatriz o texto editado.]`

## A Clínica · Espaço

Grade de quatro fotos, mesma disposição de hoje:

- Foto maior, à esquerda: `espaco-4.jpg`, alt "Sala de atendimento da Clínica Maya, com sofá e poltrona"
- Foto do detalhe com a xícara: continua a mesma
- Foto que hoje mostra a mesa com computador: passa a ser `espaco-5.jpg`, alt "Sala de atendimento da Clínica Maya, com mesa e poltronas"
- Fachada: continua a mesma

`[PENDÊNCIA (gestora): nome correto das duas salas, para afinar os alt. Os alt acima só descrevem o que a foto mostra.]`

---

# Revisão v3 (19/11/2026), lote B: deltas que prevalecem sobre as seções acima

Fonte: respostas da gestora em 19/11, `Bio profissional · Dra. Mayara Brasil Machado` (16/11, texto da própria Dra.) e o documento de perguntas frequentes da Dra.

## Global

- **Público da Dra. Mayara: "adultos".** Sem faixa etária em nenhum lugar do site (decisão da gestora, 19/11; o texto da Dra. trazia uma idade mínima, que não entra).
- **Grafismos (substitui a regra de camada global da Revisão v2):** um grafismo por página, só na seção de abertura, bem suave, de fundo, pulsando devagar. Não acompanha a rolagem: fica na abertura e sai de cena com ela. Nenhum grafismo nas demais seções, nos blocos verdes ou no rodapé. Continuam valendo: só os três originais (3, 4, 5), sem espelhar, sem recortar, só escala uniforme.

## Dra. Mayara (substitui as seções "Sobre a Dra. Mayara", "Como é a consulta" e "Formação" da Revisão v2)

A Abertura e a Chamada final não mudam. Texto em primeira pessoa, da própria Dra. Ordem das seções:

### O que atendo e para quem
Atendo adultos que desejam emagrecer, com sobrepeso ou obesidade. Cuido também de quem convive com compulsão alimentar, ansiedade e outras doenças que vêm junto com o excesso de peso ou são causadas por ele. Muitos chegam depois de já terem tentado emagrecer várias vezes e buscam um acompanhamento médico para emagrecer e manter o peso. Atendo presencialmente em Antônio Carlos/SC e on-line.

### Como é a primeira consulta
- Parágrafo 1: A primeira consulta dura cerca de 1h30. Começo conhecendo você: sua história com o peso, o que te motiva a emagrecer, sua alimentação, sua rotina, seus hábitos, suas doenças, os medicamentos e suplementos que usa e suas queixas de hoje. Depois faço um exame físico completo, com peso, medidas, bioimpedância, pressão arterial e avaliação das pernas e da circulação.
- Parágrafo 2: Em seguida, explico cada resultado da bioimpedância e já vamos alinhando juntos os objetivos. Com um cafezinho especial, conversamos sobre o plano de tratamento: explico as opções indicadas para você e decidimos juntos. Tiro todas as dúvidas e, se o tratamento incluir as canetas, ensino a usar e envio um vídeo explicativo depois.
- Parágrafo 3: No final, apresento o programa de acompanhamento que mais combina com os seus objetivos. Quem entra em um programa tem um WhatsApp exclusivo comigo: recebe as informações do programa, me envia o peso toda semana e conta com meu suporte para dúvidas e receitas durante todo o acompanhamento.
- Parágrafo 4: Meus pacientes saem motivados a mudar seus hábitos e confiantes de que estão fazendo o melhor pela sua saúde.

### O que não faço e não prometo
Não prometo resultado garantido nem emagrecimento milagroso, e não trabalho com dietas restritivas. Meu acompanhamento não é para quem busca só acesso à medicação, usa canetas de origem duvidosa (importadas ou manipuladas), quer emagrecer rápido ou só por estética, ou procura reposição hormonal para performance.

Nota de varredura: duas exceções novas em `permitidos`, frases exatas: "Não prometo resultado garantido nem emagrecimento milagroso" e "ou só por estética". Manter as frases exatamente assim.

### Por que escolhi essa área
- Parágrafo 1: Foi tratando mulheres com ansiedade no consultório. Muitas tinham, como consequência, o comer emocional e o excesso de peso. Comecei a me interessar, fui estudar obesidade e me apaixonei.
- Parágrafo 2: Eu acredito que cuidar de alguém é ser instrumento de Deus na vida dessa pessoa. Poder ajudá-la a transformar a sua vida por meio do emagrecimento é uma satisfação enorme.

### Formação
- Graduação em Medicina · Universidade do Sul de Santa Catarina (UNISUL) · 2014
- Título de Especialista em Medicina de Família e Comunidade · SBMFC/AMB · 2022
- Cursos de tratamento de sobrepeso e obesidade
- Membra da ABESO · Associação Brasileira para o Estudo da Obesidade e da Síndrome Metabólica
- Linha de registro: Dra. Mayara Brasil Machado · CRM-SC 21112 · RQE 22484 · Medicina de Família e Comunidade

Resolve a pendência de universidade e ano: agora é texto da própria Dra.

### Frase em destaque (entre Formação e a Chamada final)
"Emagrecer não precisa ser sofrido!"

`[PENDÊNCIA (gestora): ficaram fora, como nos pop-ups da equipe, os blocos "O que meus pacientes comentam" e "Fora do consultório". A decisão da gestora foi manter os demais trechos como a Dra. escreveu.]`

## Emagrecimento · FAQ

Quatro pares novos, depois dos quatro atuais, nesta ordem:

- A consulta tem retorno? · Não há retorno gratuito. Quando precisar mostrar exames ou ajustar o tratamento, você marca uma nova consulta ou faz isso dentro do acompanhamento.
- Vocês aceitam plano de saúde? · O atendimento é particular. Emitimos nota fiscal para você pedir reembolso, se o seu plano oferecer.
- Quais são as formas de pagamento? · Pix, dinheiro ou cartão de crédito sem juros.
- Como é o acompanhamento depois da primeira consulta? · No fim da consulta, a Dra. Mayara apresenta um acompanhamento personalizado. Ele inclui consultas periódicas, suporte pelo WhatsApp e a comunidade do Círculo Maya. A nutrição entra quando for indicada.

---

# Revisão v3 (19/11/2026), lote C: deltas que prevalecem sobre as seções acima

## Equipe

- **Beatriz Nietsche, pop-up, Formação:** Psicóloga, com formação em Terapia Cognitivo-Comportamental (TCC), atualmente cursando Neuropsicologia.

Decisão da gestora em 19/11: a formação da Beatriz pode citar a técnica. Resolve a pendência do lote A. Na varredura é exceção por frase exata em `permitidos`: "com formação em Terapia Cognitivo-Comportamental (TCC)". As regras continuam valendo para o resto do site institucional.

## Global

- **Grafismos:** a regra do lote B vale sem exceção. Saem o grafismo do rodapé e os fragmentos de grafismo que acendiam no hover dos cards (Áreas, Manifesto, Diferenciais, Quem faz parte). O hover dos cards continua existindo, sem a arte.

---

# Revisão 4 (30/11/2026): deltas que prevalecem sobre as seções acima

Fonte: documento da gestora de 29/11 ("Revisão site - 3"), com o texto da página da Dra. Mayara para entrar "exatamente como está".

## Global

- **Público da Dra. Mayara:** continua sem faixa etária em todo o site. A página dela passa a dizer "mulheres e homens"; o card da Equipe segue "Atende adultos".
- **Grafismos:** no celular, a opacidade-base é menor que no desktop (pedido da gestora: "muito marcado ainda").

## Dra. Mayara (substitui os quatro blocos de prosa da Revisão v3, lote B)

Abertura, Formação, frase em destaque e Chamada final não mudam.

### O que atendo e para quem
Atendo mulheres e homens com sobrepeso ou obesidade que desejam emagrecer. Cuido também de quem convive com compulsão alimentar, ansiedade e outras doenças que acompanham o excesso de peso.

### Como é a primeira consulta
- Parágrafo 1: A consulta dura cerca de 1h30. Começo conhecendo sua história com o peso, sua rotina, alimentação, hábitos, doenças, medicamentos e queixas atuais. Depois faço um exame físico completo com avaliação da composição corporal (bioimpedância).
- Parágrafo 2: Explico cada resultado da bioimpedância e alinhamos juntos os objetivos e o plano de tratamento. No final, apresento o programa de acompanhamento mais adequado para você. No programa, você conta com benefícios exclusivos do Método Maya.

### O que não faço e não prometo
- Parágrafo: Não prometo resultado garantido nem emagrecimento milagroso, e não trabalho com dietas muito restritivas. Meu acompanhamento não é para quem quer:
- Lista (4 itens, com a pontuação abaixo):
  - apenas acesso à medicação;
  - usar canetas de origem duvidosa;
  - emagrecer rápido ou só por estética;
  - reposição hormonal para performance.

### Por que escolhi essa área
Parágrafo único: Tudo começou no consultório, tratando mulheres com ansiedade. Muitas delas tinham comer emocional e excesso de peso. Fui estudar obesidade e me apaixonei. Para mim, cuidar de alguém é ser instrumento de Deus na vida dessa pessoa. Ajudar alguém a transformar a própria vida por meio do emagrecimento me traz uma satisfação enorme.

## Emagrecimento

- **Quem pode fazer parte do seu plano, lead:** O acompanhamento pode ser médico e nutricional. A psicologia entra quando fizer sentido para você.
- **Metadata, descrição da página:** Acompanhamento médico, com nutrição e apoio emocional quando fizer sentido. A porta de entrada é a consulta com a Dra. Mayara.

Motivo (gestora): o texto anterior dava a impressão de que o acompanhamento é sempre médico e nutricional juntos; a pessoa pode fazer só o médico, com ou sem nutrição, com ou sem psicologia.

## Blog

- **Os artigos não serão divididos** (decisão do Alan, 30/11, sobre a observação da gestora de que estão extensos): o artigo longo cumpre papel de busca, presença e autoridade digital.

## Clínica

- **O nosso espaço, ordem das fotos** (print marcado pela gestora, 30/11): a foto da sala com mesa e poltronas (`espaco-5`) vai para a posição grande da esquerda e a da sala com sofá (`espaco-4`) para a pequena da direita. Xícara e fachada não mudam.

---

# Foto do hero da Home (16/12/2026): delta que prevalece sobre as seções acima

Fonte: duas opções da gestora na pasta FOTOS (`home-opcao1`, `home-opcao2`, 07/12); o Alan escolheu a opção 2 em 16/12. Fecha o item 4 da Revisão v3.

- **Hero:** a foto passa a ser a Dra. Mayara sentada ao lado do balcão da recepção, com a placa "Clínica Maya · Esteja bem com você" inteira: `public/fotos/home-mayara.jpg`, alt "Dra. Mayara Brasil na recepção da Clínica Maya". Substitui a fachada (`clinica-1.jpg`) definida na Revisão v2; a fachada continua em A Clínica, no Espaço.
- **Moldura:** retrato 4:5 em todas as larguras, com o mesmo arco no topo; foco vertical em 30%, para a placa, o rosto e as mãos caberem inteiros.
