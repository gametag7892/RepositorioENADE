# 🎓 Projeto ENADE — Bacharelado em Sistemas de Informação

> **Trabalho Final da disciplina de Redes 2 — Maio de 2026**
>
> Kit completo de preparação para o ENADE de Sistemas de Informação, fundamentado nas provas
> oficiais do INEP/MEC dos anos **2014, 2017 e 2021** (as três últimas aplicações para a área).

---

## 📦 Entregáveis

| # | Artefato | Localização | Formato |
|---|----------|-------------|---------|
| 1 | **Cartilha de Estudos** (conteúdo do ENADE) | [`cartilha/cartilha_enade.pdf`](cartilha/cartilha_enade.pdf) | PDF (~30 páginas) |
| 2 | **Cartilha Técnica** (stack do simulado) | [`cartilha/cartilha_tecnica.pdf`](cartilha/cartilha_tecnica.pdf) | PDF (~19 páginas) |
| 3 | **Simulado Online** | [`simulado/`](simulado/) | React + Vite + Tailwind |
| 4 | **Banco de Questões** | [`simulado/src/questions.js`](simulado/src/questions.js) | JavaScript (40 questões) |
| 5 | **Análise Estatística** | [`dados/analise_estatistica.xlsx`](dados/analise_estatistica.xlsx) | Excel — 8 abas + gráficos |
| 6 | **Relatório Técnico** | [`relatorio/relatorio_final.docx`](relatorio/relatorio_final.docx) | DOCX (~25 páginas) |
| 7 | **Provas e Gabaritos Oficiais** | [`dados/provas_originais/`](dados/provas_originais/) e [`dados/gabaritos/`](dados/gabaritos/) | 8 PDFs do INEP |
| 8 | **Fontes Utilizadas** | [`referencias/fontes_utilizadas.md`](referencias/fontes_utilizadas.md) | Markdown com URLs |

---

## 🗂️ Estrutura de pastas

```
Projeto_ENADE/
├── README.md                        # Este arquivo
│
├── dados/                           # Material bruto e analisado
│   ├── provas_originais/            #   3 PDFs oficiais das provas
│   ├── gabaritos/                   #   5 PDFs (gabaritos + relatórios síntese)
│   ├── categorizacao_questoes.json
│   └── analise_estatistica.xlsx
│
├── cartilha/
│   ├── cartilha_enade.pdf           # Cartilha de conteúdo (estudo do ENADE)
│   └── cartilha_tecnica.pdf         # Cartilha técnica (stack do simulado)
│
├── simulado/                        # Aplicação React + Vite + Tailwind
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── eslint.config.js
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   └── src/
│       ├── main.jsx                 # Ponto de entrada do React
│       ├── App.jsx                  # Orquestrador (estado + roteamento)
│       ├── index.css                # Reset + Tailwind imports
│       ├── questions.js             # Banco de 40 questões
│       └── componentes/
│           ├── StartScreen.jsx      # Tela inicial / configuração
│           ├── QuizScreen.jsx       # Tela de aplicação das questões
│           └── ResultScreen.jsx     # Tela de resultado + gabarito
│
├── relatorio/
│   └── relatorio_final.docx         # Relatório técnico-acadêmico (ABNT)
│
└── referencias/
    └── fontes_utilizadas.md         # URLs e metadados das fontes oficiais
```

---

## ⚡ Como rodar o simulado

**Pré-requisitos:** Node.js 18+ e npm.

```bash
cd simulado
npm install        # instala dependências (~150MB em node_modules)
npm run dev        # servidor de desenvolvimento → http://localhost:5173
```

Para gerar a build de produção (HTML+JS minificados em `/dist`):

```bash
npm run build
npm run preview    # opcional: pré-visualiza a build local
```

Para verificar qualidade do código:

```bash
npm run lint
```

> 📖 **Documentação completa do simulado** (estrutura, scripts, deploy na Vercel passo a passo): [`simulado/README.md`](simulado/README.md).

---

## 🌐 Deploy

A aplicação está hospedada na **Vercel**, plataforma com integração nativa ao Vite (detecta o
projeto automaticamente, faz `npm install` + `npm run build` e distribui em CDN global).

Para publicar uma cópia em sua conta:

```bash
cd simulado
npm install -g vercel       # apenas na primeira vez
vercel login                # autenticar com a conta
vercel link                 # vincular pasta ao projeto Vercel
vercel --prod               # subir para produção
```

⚠️ A pasta `.vercel/` (gerada pelo `vercel link`) **não é versionada** — contém IDs privados da
sua conta. Está corretamente listada no `.gitignore` do simulado. Cada integrante linka à
própria conta.

Passo a passo completo, incluindo integração contínua via Git, na seção *Deploy no Vercel* do
[`simulado/README.md`](simulado/README.md) e no capítulo 8 da [`cartilha/cartilha_tecnica.pdf`](cartilha/cartilha_tecnica.pdf).

---

## 🏆 Top 5 — Temas mais cobrados (3 anos consolidados)

| Posição | Tema | % do CE |
|---------|------|---------|
| 🥇 1º | Engenharia de Software | 13,1% |
| 🥈 2º | Banco de Dados | 9,5% |
| 🥉 3º | Sistemas de Informação Gerenciais | 8,3% |
| 4º | Governança e Gestão de TI | 7,1% |
| 5º | Análise e Projeto de Sistemas (UML) | 7,1% |

> Esses 5 temas concentram **~45% das questões** do Componente Específico.

---

## 🛠️ Stack tecnológico do simulado

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Framework UI | React | 19.2.6 |
| Build/Bundler | Vite | 8.0.12 |
| Estilização | Tailwind CSS | 4.3.0 |
| Linter | ESLint + react-hooks | 10.3.0 |
| Persistência | localStorage (Web Storage API) | nativa |
| Deploy | Vercel | — |
| Gerenciador | npm | — |

> Justificativas detalhadas estão na [`cartilha/cartilha_tecnica.pdf`](cartilha/cartilha_tecnica.pdf).

---

## 📜 Fontes oficiais

Todas as fontes foram coletadas em **12 de maio de 2026** diretamente dos servidores do INEP (download.inep.gov.br). Lista completa em [`referencias/fontes_utilizadas.md`](referencias/fontes_utilizadas.md).

---

## ⚠️ Observação metodológica

As provas de 2014 e 2017 foram publicadas pelo INEP com fontes embutidas **sem mapeamento Unicode CMap**, impedindo a extração textual automática direta. A categorização desses anos combina:
- gabaritos oficiais (integralmente legíveis);
- Relatórios Síntese de Área publicados pelo INEP;
- as Diretrizes Curriculares Nacionais (DCN/SI — Resolução CNE/CES nº 5/2016).

Para 2021, todas as questões foram lidas diretamente do PDF oficial. Detalhes na aba `0_Metodologia` da planilha e na seção 3.3 do relatório técnico.

---

## 👥 Equipe

**Integrantes:**
- Brenno Garcia Lopes Conzatti de Oliveira
- Eduardo Soares Mota
- Igor de Aquino e Silva
- Lais Carneiro Teixeira Mendes
- Lucas Gabriel Ferreira Espindula

**Orientador:** Prof. Yassushi Miguel Ávila Okada

Trabalho Final da disciplina de Redes 2 — Bacharelado em Sistemas de Informação — Maio de 2026.

---

## 📄 Licença

Material de uso acadêmico. As provas e gabaritos do INEP são públicos e estão disponíveis no portal Gov.br/INEP.
