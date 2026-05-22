# ⚛️ Simulado ENADE — Sistemas de Informação

Aplicação web (Single Page Application) que apresenta 40 questões reais e adaptadas das
provas oficiais do ENADE — Bacharelado em Sistemas de Informação (anos 2014, 2017 e 2021).

---

## 🧱 Stack tecnológico

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Framework UI | React | 19.2.6 |
| Build / Bundler | Vite | 8.0.12 |
| Estilização | Tailwind CSS | 4.3.0 |
| PostCSS | @tailwindcss/postcss + autoprefixer | — |
| Linter | ESLint + react-hooks + react-refresh | 10.3.0 |
| Persistência local | localStorage (Web Storage API) | nativa |
| Hospedagem | **Vercel** | — |
| Gerenciador de pacotes | npm | — |

> Justificativas detalhadas estão na cartilha técnica em [`../cartilha/cartilha_tecnica.pdf`](../cartilha/cartilha_tecnica.pdf).

---

## 📦 Estrutura

```
simulado/
├── index.html                 # HTML raiz (template Vite)
├── package.json               # Dependências e scripts
├── vite.config.js             # Configuração do Vite + plugin React
├── tailwind.config.js         # Cores institucionais customizadas
├── postcss.config.js          # Pipeline @tailwindcss/postcss + autoprefixer
├── eslint.config.js           # Regras de qualidade
├── public/                    # Assets estáticos servidos no /
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.jsx               # Ponto de entrada do React (createRoot)
    ├── App.jsx                # Orquestrador (estado + roteamento entre telas)
    ├── index.css              # Reset + import do Tailwind
    ├── questions.js           # Banco de 40 questões
    └── componentes/
        ├── StartScreen.jsx    # Tela inicial / configuração / histórico
        ├── QuizScreen.jsx     # Tela de aplicação das questões
        └── ResultScreen.jsx   # Tela de resultado + gabarito comentado
```

---

## 🚀 Rodar localmente

### Pré-requisitos
- **Node.js 18+** e **npm** instalados (https://nodejs.org)

### Passo a passo
```bash
# 1. Instalar dependências (cria ./node_modules)
npm install

# 2. Subir servidor de desenvolvimento com HMR
npm run dev
# ↳ abrir http://localhost:5173 no navegador

# 3. (Opcional) Verificar qualidade do código
npm run lint

# 4. Gerar build de produção (saída em ./dist)
npm run build

# 5. (Opcional) Pré-visualizar a build localmente
npm run preview
```

---

## 🌐 Deploy no Vercel

A aplicação foi hospedada na **Vercel** — plataforma especializada em front-end moderno
com integração nativa ao Vite, CDN global, HTTPS automático e plano gratuito generoso.

### Como publicar uma cópia sua

```bash
# 1. Instalar o CLI do Vercel (uma única vez na máquina)
npm install -g vercel

# 2. Fazer login (abre o navegador para autenticar)
vercel login

# 3. Dentro da pasta /simulado, linkar à sua conta
vercel link
# Responder:
#   - Set up and deploy? Y
#   - Which scope? <sua conta>
#   - Link to existing project? N
#   - Project name? quiz-enade-enade
#   - Directory? ./
#   - Build/Output settings? aceitar padrões do Vite

# 4. Subir para produção
vercel --prod
# ↳ retorna a URL pública (ex.: quiz-enade-enade.vercel.app)
```

### O que a Vercel detecta automaticamente
Ao ler o `package.json`, a Vercel identifica que é um projeto **Vite + React** e configura:
- **Build command:** `npm run build`
- **Output directory:** `dist/`
- **Install command:** `npm install`
- **Dev command:** `npm run dev`

Nenhuma configuração manual é necessária — basta `vercel --prod`.

### Deploy contínuo via Git
Se o projeto estiver em um repositório Git (GitHub/GitLab/Bitbucket):
1. No dashboard da Vercel, clique em **Add New → Project**
2. Importe o repositório
3. Cada `git push` na branch principal dispara um deploy de produção automaticamente
4. Cada Pull Request gera um **preview deploy** com URL própria

---

## 🔒 Sobre a pasta `.vercel/`

Quando o Vercel CLI linka um projeto local a um projeto remoto, ele cria uma pasta `.vercel/`
contendo `project.json` com seu **`projectId`** e **`orgId`**. Esses identificadores são
particulares e **não devem ser commitados ou compartilhados**, conforme documentação oficial.

> *"The `.vercel` folder is created when you link a directory to a Vercel project. (...)
>  You should not share the `.vercel` folder with anyone. Upon creation, it will be
>  automatically added to your `.gitignore` file."*
> — `.vercel/README.txt`, gerado pelo CLI do Vercel

Por isso, cada integrante da equipe deve rodar `vercel link` em sua própria máquina; a pasta
`.vercel/` não acompanha esta entrega.

---

## 🎯 Funcionalidades

- ✅ Filtros: nome do usuário, quantidade (5/10/20/40), tema, dificuldade, timer on/off, embaralhamento on/off
- ✅ Embaralhamento aleatório das questões
- ✅ Timer de 2 minutos por questão, com alerta visual no último minuto
- ✅ Barra de progresso e contador
- ✅ Navegação Anterior/Próxima/Finalizar
- ✅ Correção automática + classificação (Excelente ≥90%, Bom ≥70%, Regular ≥50%, Precisa estudar <50%)
- ✅ Círculo SVG animado com o percentual final
- ✅ Gabarito comentado completo (acertos em verde, erros em vermelho)
- ✅ Histórico local das últimas 20 tentativas (localStorage)
- ✅ Botão "Revisar" em cada item do histórico, reabrindo a tentativa passada
- ✅ Layout 100% responsivo (mobile-first)

---

## 📚 Documentação adicional

- **Cartilha técnica do stack:** [`../cartilha/cartilha_tecnica.pdf`](../cartilha/cartilha_tecnica.pdf)
- **Cartilha de estudos do ENADE:** [`../cartilha/cartilha_enade.pdf`](../cartilha/cartilha_enade.pdf)
- **Relatório técnico-acadêmico:** [`../relatorio/relatorio_final.docx`](../relatorio/relatorio_final.docx)
- **Análise estatística:** [`../dados/analise_estatistica.xlsx`](../dados/analise_estatistica.xlsx)

---

## 👥 Equipe

Brenno Garcia Lopes Conzatti de Oliveira · Eduardo Soares Mota · Igor de Aquino e Silva ·
Lais Carneiro Teixeira Mendes · Lucas Gabriel Ferreira Espindula

**Orientador:** Prof. Yassushi Miguel Ávila Okada

Trabalho Final da disciplina de Redes 2 — Maio de 2026.
