# Proposta Rondave — Contexto Completo

> **Backup integral da conversa de criação.** Salve este arquivo. Se compactar a sessão Claude, esse documento permite reconstruir contexto sem perda.
> Última atualização: 2026-04-26

---

## 1. Visão geral

| Item | Valor |
|---|---|
| **Path local** | `c:\Users\eduar\OneDrive\Área de Trabalho\IA\projects\propostas\rondave` |
| **Repo GitHub** | https://github.com/eduvektoz/Treinamentos (root) |
| **URL pública** | https://proposta-rondave.vercel.app |
| **Hospedagem** | Vercel (deploy automático via push pra branch `main`) |
| **Status** | Produção, validado em viewport 1440x900 |
| **Total de slides** | 12 |

### Como rodar localmente
```bash
cd "c:\Users\eduar\OneDrive\Área de Trabalho\IA\projects\propostas\rondave"
npm run dev          # dev server hot-reload na porta 3000
npm run build        # build production
npm start            # serve build em :3000 (offline-ready)
```

### Como atualizar a versão pública
```bash
git add .
git commit -m "<msg>"
git push
# Vercel re-deploya automaticamente em ~1min
```

---

## 2. Briefing original (Rondave)

**Empresa**: Rondave — locação e terceirização de frota B2B, diferencial em **4×4**.

**ICP (público comprador)**:
- Mineradoras (ex: Vale)
- Energia Elétrica (ex: Eletrobras Furnas)
- Setor Público

**Situação que Rondave atravessa**:
- Caixa baixo por causa do aumento da Selic (15%)
- Equipe enxuta
- Diretor comercial sobrecarregado
- Não consegue prospectar ativamente
- Não entendem de marketing
- Faturamento abaixo do esperado, margem comprimida

**Ciclo vicioso identificado**: equipe enxuta → sem tempo pra prospectar → poucas vendas → caixa baixo → menos investimento em pessoas → equipe segue enxuta.

**Time Vektoz no projeto**:
- **Eduardo Salles** — CMO — eduardo@vektoz.com.br — (31) 99303-2184
- **Lucas Veiga** — CEO — lucas@vektoz.com.br — (31) 99671-2184

---

## 3. Stack técnica

```json
{
  "next": "16.2.0",
  "react": "19.0.0",
  "react-dom": "19.0.0",
  "framer-motion": "11.15.0",
  "tailwindcss": "3.4.17",
  "typescript": "5.7.3"
}
```

- **Compiler**: Turbopack (default no Next.js 16.2)
- **Fontes**: Inter (sans), Space Grotesk (display), IBM Plex Mono (mono) — via `next/font/google`
- **Estilo**: Tailwind 3 + classes utilitárias custom no `globals.css` (`.glass`, `.glass-hero`, `.noise`, `.grid-bg`, `.caret`, etc.)

### Paleta de cores (em `tailwind.config.ts`)
```
brand: {
  blue: "#2B5FFF",        // primário
  blueSoft: "#5B82FF",
  violet: "#7C3AED",      // secundário
  violetSoft: "#A78BFA",
  copper: "#E08B63",      // terciário (cards e notas)
  mint: "#7ED4B8",        // sucesso (payback, "ideal")
}
ink: { 1000: "#05070E", 950: "#080C18", ..., 100: "#EDEFF3" }
```

### Easing universal
`[0.22, 1, 0.36, 1]` — cubic-bezier custom, sensação ease-out-quart

---

## 4. Arquitetura do app

### Sistema de slides (`app/page.tsx`)
- 12 slides numa única view, navegação por **setas do teclado** (← →)
- Cada slide ocupa 100% da viewport (`fixed inset-0 overflow-hidden`)
- Indicador `01/12` + dots clicáveis no rodapé central
- Transição entre slides: `slideVariants` com `opacity + x: 60 + blur(12px)`, duration 0.55s

### `handlerRef` pattern (interceptação de setas)
Slides 4 (ViciousCycle) e 11 (Investimento) registram um handler em `handlerRef.current = { next, prev }`. O page.tsx chama esse handler primeiro:
- Se retorna `true` → consumiu a tecla (avançou estado interno)
- Se retorna `false` → libera pra navegação global mover slide

```tsx
function onKey(e: KeyboardEvent) {
  if (e.key === "ArrowRight") {
    const consumed = handlerRef.current.next();
    if (!consumed) goNext();
  }
  // similar p/ ArrowLeft
}
```

### Estrutura de arquivos
```
app/
  layout.tsx          # fonts + suppressHydrationWarning no body
  page.tsx            # roteador de slides + nav UI
  globals.css         # tailwind + .glass, .glass-hero, animations
components/
  Cover.tsx           # slide 1
  PlanoAcao.tsx       # slide 2
  Diagnostico.tsx     # slide 3
  ViciousCycle.tsx    # slide 4 (interativo)
  Calculator.tsx      # slide 5 (interativo)
  CustoOportunidade.tsx  # slide 6
  SolutionOverview.tsx   # slide 7
  Consultoria.tsx     # slide 8
  AgenteLicitacao.tsx # slide 9
  AgenteLinkedIn.tsx  # slide 10
  Investimento.tsx    # slide 11 (interativo)
  ProximosPassos.tsx  # slide 12
  MeshBackground.tsx  # blobs animados de fundo
  Slide.tsx           # wrapper genérico (não usado no fluxo final, mantido)
public/
  rondave-logo.png    # logo Rondave (alta res, 4.4MB)
```

---

## 5. Conteúdo literal dos 12 slides

### Slide 1 — Cover
- **Topbar esquerda**: `🔵 aguardando início` + topbar direita: `2026`
- **Logos lado a lado**: Rondave (PNG) ◊ Vektoz (texto: `Vektoz.` com ponto azul)
- **Frase ambiente** (mono uppercase): `── reunião de apresentação ──`
- **Hint inferior**: `→ para iniciar`

### Slide 2 — Plano de Ação
- **Tag**: `// o que vamos apresentar`
- **H1**: `Plano de Ação Rondave.` (Rondave em gradient)
- **Divider**: barra 96px gradient azul→violeta
- **Subtítulo**: `Eficiência operacional, estruturação de marketing e vendas.`
- **Pills**: diagnóstico → estratégia → execução → **resultado** (em azul)

### Slide 3 — Diagnóstico
- **Tag**: `// diagnóstico`
- **H2**: `O que identificamos.` (identificamos em gradient)
- **Subtítulo**: `Pontos críticos que mapeamos na operação atual da Rondave.`
- **6 itens** (grid 2 colunas, cards com numeração 01-06):
  1. Cenário Econômico Brasileiro Difícil: Aumento da Taxa de Juros a 15%
  2. Faturamento abaixo do esperado e custos altos
  3. Margem comprimida e caixa apertado
  4. Equipe sobrecarregada e falta de tempo
  5. Falta de estratégia de marketing e comercial bem definidas
  6. Volume de leads e vendas abaixo do desejado
- **Footer hint**: `▊ mas o que tudo isso gera juntos?`

### Slide 4 — Ciclo Vicioso ⚡ INTERATIVO
- **Tag**: `// ciclo vicioso`
- **H2**: `Como esses problemas se conectam.` (se conectam em gradient)
- **Centro**: `CICLO VICIOSO Rondave EM LOOP`
- **9 nodes** (revelação por clique ou seta direita):
  1. Equipe enxuta
  2. Sobrecarga de demandas operacionais
  3. Falta de tempo pra prospectar ativamente
  4. Baixo volume de vendas
  5. Faturamento abaixo do esperado
  6. Margem de lucro comprimida
  7. Redução da competitividade no mercado
  8. Mais sensível a oscilações de mercado
  9. Redução da capacidade de investir em pessoas e infraestrutura
- **Quando completo**: 3 luzes orbitam a circunferência (CSS `offset-path: circle()`), texto `▊ EM LOOP`, seta direita avança pro próximo slide

**Constantes críticas (não alterar sem rodar debug script)**:
```tsx
const SIZE = 1000;          // viewBox SVG
const CENTER = 500;
const RADIUS = 225;
const LABEL_OFFSET = 58;    // distância card → curva (escala 5/10)
const RADIUS_PCT = 22.5;    // % do container, p/ orbit lights
const CARD_W = 175;         // largura fixa dos cards
```

**Bug crítico evitado**: usar `transformTemplate` no motion.div, NÃO `style.transform` (Framer Motion sobrescreve com transform da animação `scale`).
```tsx
transformTemplate={(_, generated) =>
  `translate(${xTransform}, ${yTransform}) ${generated}`
}
```

### Slide 5 — Calculadora ⚡ INTERATIVO
- **Tag**: `/ calculadora de custo oculto`
- **H2**: `Quanto custa o seu tempo de verdade?` (tempo de verdade em gradient)
- **Subtítulo**: `Ajuste os parâmetros. O cálculo compara o custo atual de ler licitações manualmente com o mesmo processo executado por IA em 5 minutos.`
- **3 sliders** (Salário 3k-25k, Pessoas 1-10, Minutos/dia 10-120)
- **Card resultado**: `economia anual com automação` + valor BRL grande
- **3 metrics**: horas/mês recuperadas, economia mensal, custo atual/ano

**Fórmula** (em `Calculator.tsx`):
```
hourCost = salary / 176                  // 22 dias × 8h
hoursPerMonth = (minsPerDay × 22) / 60
costPerMonth = hourCost × hoursPerMonth × people
aiHoursPerMonth = (5 × 22) / 60          // IA leva 5min/dia
savedPerYear = (costPerMonth - aiCostPerMonth) × 12
```

### Slide 6 — Custo de Oportunidade
- **Tag**: `// custo de oportunidade`
- **H2**: `Não é sobre trabalhar mais.` (trabalhar mais em gradient)
- **Subtítulo**: `É sobre fazer mais em menos tempo.`
- **Card definição** ("eficiência"): `Capacidade de realizar tarefas ou atingir objetivos utilizando o mínimo de recursos possível — tempo, dinheiro, energia, materiais — evitando desperdícios.`
- **5 itens** (lista vertical numerada):
  1. Prospecção Ativa (e-mails, ligações, mensagens, rede social)
  2. Renegociação de Contratos
  3. Recuperação de oportunidades
  4. Pedidos de indicação
  5. Aceleração do braço de Semi-novos
- **Card destaque "Vender."** (glass-hero com checkmark, glow azul/violeta) — `destino final · onde tudo converge`

### Slide 7 — Solution Overview
- **Tag**: `// a solução`
- **H2**: `Três frentes integradas.` (integradas em gradient)
- **Subtítulo**: `Cada uma resolve um ponto do ciclo. Juntas, quebram a estagnação.`
- **3 cards**:
  - **A** (azul): Consultoria de Marketing & Comercial — `Pensar no que fazer e como fazer para atingir os resultados.`
  - **B** (violeta): Agente de Licitação — `Otimização de tempo e foco nas licitações que realmente têm maior chance de retorno.`
  - **C** (cobre): Agente do LinkedIn — `Postagens estratégicas com foco em atração de leads qualificados e conversão.`
- **CTA inferior**: `Como quebramos o ciclo vicioso?` + seta animada (loop infinito 1.6s)

### Slide 8 — Consultoria de Marketing
- **Tag**: `// entregável a`
- **H2**: `Consultoria de marketing.` (marketing em gradient)
- **Badge**: `🔵 6 encontros` (dot pulsante)
- **Subtítulo**: `Pensar no o quê e como fazer para destravar a máquina comercial da Rondave.`
- **Card objetivo** (glass-hero): `Prospecção e presença de marca.`
- **7 etapas numeradas**:
  1. Diagnóstico situacional
  2. Compilação de informações internas e de mercado
  3. Identificação de gargalos
  4. Identificação de oportunidades e definição de meta
  5. Estruturação de estratégias de marketing
  6. Planejamento e cronograma de atividades
  7. Execução e acompanhamento de resultados → `→ resultado`

### Slide 9 — Agente de Licitação
- **Tag**: `// entregável b`
- **H2**: `Agente de Licitação.`
- **Objetivo (lateral)**: `Focar no que realmente pode virar oportunidade e liberar o time para gerar receita.`
- **Fluxo de 5 etapas**: Inbox → Parse → Regras → Classifica → Relatório
- **3 mockups de relatório**:

| Badge | Órgão | Objeto | Valor / Prazo | Município | Matches |
|---|---|---|---|---|---|
| **ideal** (mint) | Vale S.A. | Locação de 25 veículos 4×4 para operação na mina de Carajás | R$ 2,8M / 24 meses | Parauapebas / PA | ✓ frota 4×4, ✓ região atendida, ✓ ticket alto |
| **conferir** (azul) | Eletrobras Furnas | 12 veículos para manutenção de linhas de transmissão | R$ 1,2M / 12 meses | Itutinga / MG | ✓ tipo de cliente, ✓ frota mista (4×4 + utilitário) |
| **descartar** (cinza, riscado) | Pref. Municipal de Maceió | 60 carros populares 1.0 para frota administrativa | R$ 800k / 18 meses | Maceió / AL | ✗ fora do perfil |

- **Nota destaque (cobre)**: `No início, todas as licitações passam por validação humana para identificar possíveis erros e evitar perda de oportunidades. À medida que o agente é calibrado, a triagem ganha autonomia.`

### Slide 10 — Agente do LinkedIn
- **Tag**: `// entregável c`
- **H2**: `Agente do LinkedIn.` (LinkedIn em gradient)
- **Subtítulo**: `Postagens estratégicas para atrair decisores de mineradoras, energia e setor público — e converter visualizações em conversas no inbox.`
- **Fluxo**: tema → 3 pautas → copy + cta → isca
- **4 features**:
  1. Busca de temas (relevantes para o ICP definido na consultoria)
  2. 3 opções de pauta (para você escolher o ângulo que mais conversa)
  3. Post completo (copy de persuasão + CTA pronto para publicar)
  4. Material de isca (quando o post pede entregável, opcional)
- **Objetivo**: `Atração e conversão de leads qualificados.`
- **Mockup post LinkedIn (perfil Rondave)**:

> **Sua mineradora não perde produção pela mina.**
> Perde pela frota que insiste em manter no balanço.
>
> Um dado da operação de um cliente nosso me fez entender a gravidade disso.
>
> **14 dias** de paralisação por veículo, em média, quando o 4×4 quebra a 380km da concessionária mais próxima.
>
> Multiplique isso pela sua frota. Pelo seu turno. Pela sua meta.
>
> **Como resolvemos isso?**
> Montamos um guia rápido com os 5 critérios para decidir entre **comprar ou alugar 4×4** em operação remota:
> → Custo real por km rodado em terreno crítico
> → Tempo de reposição em caso de pane
> → Impacto contábil de imobilizar capital
> → Compliance de segurança veicular
> → Quando alugar é mais barato que comprar
>
> Comente **`FROTA`** e te envio no direct.
>
> *— 187 reações · 43 comentários · 12 reposts*

### Slide 11 — Investimento ⚡ INTERATIVO
- **Tag**: `// investimento`
- **H2**: `Investimento.` (em gradient)
- **Badge**: `🟢 pagamento único · à vista`
- **3 cards de preço**:
  - Entregável A: Consultoria de Marketing — **R$ 7.000** (azul)
  - Entregável B: Agente de Licitação — **R$ 10.000** (violeta)
  - Entregável C: Agente do LinkedIn — **R$ 6.000** (cobre)
- **Card total** (glass-hero): `investimento total · R$ 23.000 · pagamento único · à vista (Pagamento extra apenas em caso de manutenção dos agentes.)`
- **Estado revelado** (após clique/seta direita) — Card payback (glass-hero mint):
  - `── payback`
  - `um projeto pequeno na rondave`
  - `R$ 20.000`
  - `Cobre 87% do investimento.`
  - `A partir do segundo contrato fechado pelo agente, tudo é lucro.`
  - Barra de progresso animada (87% mint→blueSoft, glow)

**Constantes**:
```tsx
const PRICES = [{A: 7000, blue}, {B: 10000, violet}, {C: 6000, copper}];
const TOTAL = 23000;
const PROJECT_TICKET = 20000;
const COVERAGE_PCT = 87;  // Math.round(20000/23000 * 100)
```

### Slide 12 — Próximos Passos
- **Tag**: `// próximos passos`
- **H2**: `De agora até o início.` (até o início em gradient)
- **3 cards timeline** (com setas conectoras):
  - **01** — Aprovação da proposta — `Confirmação dos entregáveis e do escopo deste plano de ação.`
  - **02** — Criação do contrato — `Formalização das condições, prazos e responsabilidades.`
  - **03** — Diagnóstico da consultoria — `Primeiro encontro agendado e início do plano em execução.`
- **CTA gigante** (com glow radial): `Vamos construir o futuro da Rondave juntos?` (futuro da Rondave em gradient)
- **Rodapé**:
  - `Vektoz.`
  - **Eduardo Salles** · CMO (azul) · eduardo@vektoz.com.br · (31) 99303-2184
  - **Lucas Veiga** · CEO (violeta) · lucas@vektoz.com.br · (31) 99671-2184
  - Dividers verticais entre Vektoz / Eduardo / Lucas

---

## 6. Decisões de design (resumo cronológico)

77 decisões documentadas em mensagem anterior. Principais agrupadas:

**Conceito**:
- Apresentação web interativa, não Google Slides nem PDF
- Identidade do "site" (azul/violeta + glassmorphism), não Vektoz puro
- 12 slides em sequência única, navegação por setas
- Slides 4 e 11 são interativos (revelação progressiva)

**Visual**:
- Glassmorphism intenso (`.glass` e `.glass-hero` com backdrop-blur 32-40px + multi-shadow + 1px border gradient)
- Animações fade+blur+slide horizontal entre slides
- Easing universal `[0.22, 1, 0.36, 1]`
- Mesh background animado (3 blobs flutuando)

**Conteúdo (escolhas críticas)**:
- Cover é slide ambiente (não informativo), com logos lado a lado
- Diagnóstico = 6 tópicos solto (sem subtítulo), Selic 15% destacado
- Ciclo vicioso = 9 nodes circulares revelados 1 por 1
- Custo de oportunidade tem "Vender." destacado como destino final
- Solution overview tem 3 entregáveis com cores diferentes (A azul / B violeta / C cobre)
- Consultoria = 7 etapas + badge "6 encontros" + objetivo destacado
- Agente Licitação = mockups REAIS (Vale, Furnas, Maceió)
- Agente LinkedIn = post mockado seguindo Formato 2 (Prova+Desejo)
- Investimento = R$23k total, payback "1 projeto = 87%"
- Próximos passos = 3 cards sem datas + Eduardo + Lucas

---

## 7. Bugs críticos resolvidos (lições para futuro)

### Bug #1 — Framer Motion sobrescreve `style.transform`
**Sintoma**: cards do ciclo vicioso eram posicionados pelo top-left em vez do canto correto (alignX/alignY ignorados).

**Causa**: `motion.div` com prop `animate={{ scale: 1 }}` gera `transform: scale(1)` que sobrescreve `style.transform` inline.

**Fix**: usar `transformTemplate`:
```tsx
transformTemplate={(_, generated) =>
  `translate(${xTransform}, ${yTransform}) ${generated}`
}
```

### Bug #2 — Race condition de measure com `useEffect`
**Sintoma**: posicionamento incorreto no primeiro render, corrigido só no segundo.

**Fix**: coordenadas fixas em viewBox SVG + HTML overlay em `%` calculados sobre as mesmas coords.

### Bug #3 — Hydration mismatch por extensões de browser
**Sintoma**: warning "server HTML didn't match client" + atributos `bis_skin_checked`.

**Fix**: `<body suppressHydrationWarning>` em `app/layout.tsx`.

### Bug #4 — Push git pendurado em background
**Sintoma**: `git push` no background sem output, esperando GCM auth dialog.

**Fix**: `$env:GIT_TERMINAL_PROMPT = "0"` antes do push, ou rodar síncrono pra confirmar credentials cached.

### Bug #5 — `git config --global` proibido
**Sintoma**: `commit` falha sem identidade.

**Fix**: `git -c user.name="X" -c user.email="Y" commit -m ...` (não persiste).

---

## 8. Padrões de erro identificados

1. **Aumentei valor sem diagnosticar (3x)** — quando ajuste marginal não resolve, há bug binário escondido. Pare de tunar, investigue.
2. **Validei "no olho" em vez de medir (2x)** — alinhamento geométrico exige `getBoundingClientRect()` + cálculo, não thumbnail.
3. **Inflei copy sem questionar concisão (3x)** — slide ≠ documento, cortar 30% antes de mostrar.
4. **Interpretei pedido genericamente em vez de literalmente (3x)** — em ambiguidade, escolher minimalista por default e perguntar.
5. **Background task git/auth sem `GIT_TERMINAL_PROMPT=0`** — comandos git em bg sempre com env var, ou sync.
6. **Assumi shell stateless quando era stateful (2x)** — sempre `Push-Location <abs>` + `Pop-Location`.

---

## 9. Metodologia de debug que funcionou

**Para alinhamento geométrico** — script Puppeteer que extrai geometria real do DOM:

```js
// debug-cycle.js
const puppeteer = require("puppeteer");
(async () => {
  const browser = await puppeteer.launch({ headless: "new", defaultViewport: { width: 1440, height: 900 } });
  const page = await browser.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1500));
  await page.click('button[aria-label="Ir para slide 4"]');
  await new Promise((r) => setTimeout(r, 1200));
  for (let i = 0; i < 9; i++) { await page.mouse.click(720, 450); await new Promise((r) => setTimeout(r, 400)); }

  const geo = await page.evaluate(() => {
    const svg = document.querySelector("svg").getBoundingClientRect();
    const labels = Array.from(document.querySelectorAll(".absolute.z-10"))
      .map(el => el.getBoundingClientRect());
    return { svg, labels };
  });
  // calcular folga = distância(canto mais próximo, centro) - radius
  // FALHAR se folga < 5px
  await browser.close();
})();
```

Instalação one-shot: `npm install --no-save puppeteer` (não persiste).

---

## 10. Arquivos importantes (ler antes de editar)

| Arquivo | Função | Cuidados |
|---|---|---|
| `app/layout.tsx` | Fonts + suppressHydrationWarning | Não remover suppressHydrationWarning |
| `app/page.tsx` | Roteador slides + handlerRef pattern | Cuidado ao alterar handlerRef logic — afeta slides 4 e 11 |
| `app/globals.css` | `.glass`, `.glass-hero`, `cycleOrbit` | Mudanças em `.glass` afetam TODOS os slides |
| `tailwind.config.ts` | Paleta brand-* | Cores referenciadas em ~50 lugares |
| `components/ViciousCycle.tsx` | Slide mais complexo | NÃO mudar `transformTemplate`. Validar com debug script após qualquer ajuste de offset. |
| `components/Investimento.tsx` | Slide interativo de preços | `PRICES` e `PROJECT_TICKET` são constantes — atualizar se preços mudarem |

---

## 11. Pendências e ideias futuras

- [ ] Domínio custom (ex: `proposta.vektoz.com.br`) — Settings → Domains na Vercel
- [ ] Proteção por senha (Vercel Deployment Protection) — caso queira enviar pré-reunião
- [ ] Versão estática `out/` (npm run build com `output: 'export'`) — backup em pendrive
- [ ] PDF de alta resolução dos 12 slides — para anexar em emails

---

## 12. Recovery — se essa apresentação for referência para futuras propostas

**Para clonar a estrutura para outro cliente** (ex: "Proposta Empresa X"):

1. Copiar pasta `projects/propostas/rondave/` → `projects/propostas/empresa-x/`
2. Substituir conteúdo de cada slide (textos em arrays no topo de cada componente)
3. Substituir logo em `public/`
4. Ajustar preços em `Investimento.tsx`
5. Atualizar contatos em `ProximosPassos.tsx`
6. Ajustar mockups em `AgenteLicitacao.tsx` e `AgenteLinkedIn.tsx` para o ICP do cliente
7. Init git separado, push para repo novo, deploy Vercel novo

**Componentes reutilizáveis sem mudança**: `MeshBackground`, sistema de navegação em `page.tsx`, padrão `handlerRef`, easing/animation patterns.

---

*Backup criado em 2026-04-26. Mantenha este arquivo em sync com mudanças significativas.*
