# Eloan Ferreira — Portfólio Profissional

Portfólio profissional de **Eloan Ferreira | Full Stack Developer**, projetado com foco em clareza, alta performance, tipografia forte e apresentação direta para processos seletivos e oportunidades técnicas de alto impacto.

- **Domínio de produção:** [me.emfsystems.com.br](https://me.emfsystems.com.br/)
- **GitHub:** [github.com/emffor](https://github.com/emffor)
- **LinkedIn:** [linkedin.com/in/eloanferreira](https://linkedin.com/in/eloanferreira)

---

## 🎯 Objetivo

Apresentar de maneira objetiva e estruturada a trajetória profissional iniciada em 2019, destacando competências com ecossistemas **TypeScript/Node.js** e **PHP/Laravel**, decisões de arquitetura e projetos reais em produção.

---

## 🛠️ Stack Tecnológica

- **Framework:** [Next.js](https://nextjs.org/) (App Router, Server Components por padrão)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Package Manager:** [pnpm](https://pnpm.io/)
- **Linter & Qualidade:** [ESLint](https://eslint.org/)
- **SEO & Metadados:** Metadata API nativa, Open Graph, JSON-LD de perfil e cases, `robots.ts` e `sitemap.ts`

---

## 📋 Requisitos Prévios

- **Node.js:** Versão 20.x ou superior (LTS recomendada)
- **pnpm:** Versão 10.x ou superior (`npm install -g pnpm`)

---

## 🚀 Instalação e Execução Local

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/emffor/portfolio.git
   cd portfolio
   ```

2. **Instale as dependências:**
   ```bash
   pnpm install
   ```

3. **Configure as URLs públicas do site e do storage:**
    ```bash
    cp .env.example .env
    ```
    As imagens e o currículo estão no storage público indicado no exemplo.
    Não é necessário configurar credenciais de upload para executar o portfólio.

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   pnpm dev
   ```

5. **Acesse a aplicação no navegador:**
   [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Build e Verificações de Qualidade

Para validar tipagem, linter e gerar o bundle de produção:

```bash
# Gerar tipos das rotas em um clone novo
pnpm exec next typegen

# Verificação estática de tipos
pnpm typecheck

# Análise de linting (ESLint)
pnpm lint

# Compilação e build de produção
pnpm build

# Smoke tests HTTP sobre o build de produção (iniciam e encerram um servidor local)
NODE_ENV=test pnpm test:smoke

# Execução do bundle gerado
pnpm start
```

O workflow `.github/workflows/quality.yml` executa geração de tipos do Next.js,
typecheck, lint, build e smoke tests em pushes e pull requests. Os smoke tests
verificam rotas, metadados, links internos, imagens, acesso à demonstração e 404.
Cada imagem é verificada individualmente; erro HTTP, conteúdo inválido ou timeout
reprova a verificação. O acesso de leitura ao storage público é necessário para
validar imagens e PDF. O servidor local dos testes usa o build de produção.
Interações de teclado, tema, carrossel e galeria também devem ser verificadas no navegador.

## Apresentação dos projetos

- O primeiro projeto em `featuredOrder` recebe destaque editorial na home; os demais formam uma grade equilibrada.
- A home destaca Rastro Florestal, READI e Investidor, nessa ordem. Os outros projetos permanecem
  acessíveis em cards compactos, com seus links de aplicação e código-fonte.
- Os cards principais apresentam contexto, entrega e tecnologias selecionadas;
  a contribuição individual é detalhada no case.
- Cada case inclui resumo, atuação, entregas, contexto, solução e stack. Arquitetura,
  decisões, limites e galeria aparecem conforme os dados disponíveis.
- A navegação por seções fica fixa na lateral em telas grandes.
- O carrossel inicia parado e permite navegação manual ou rotação opcional. A
  preferência de movimento reduzido desabilita a rotação automática.
- As prévias de compartilhamento são geradas em PNG para cada projeto e idioma em
  `/projetos/[slug]/opengraph-image` e `/en/projetos/[slug]/opengraph-image`.
- Competências possuem links para exemplos nos cases e na experiência profissional.
- As orientações de demonstração (`demoAccess` e `accessNote`) aparecem tanto no
  card quanto no case. No Investidor, elas informam o login público de teste
  (e-mail e senha do usuário restrito).
- O currículo está nos menus desktop e mobile. O contato oferece envio e cópia de
  e-mail, com confirmação acessível e orientação caso a cópia não seja permitida.

Ao editar o conteúdo, diferencie produto, case corporativo e estudo técnico.
Descreva entregas verificáveis e sua participação; inclua métricas somente quando
houver contexto e dados que as sustentem. Capturas de demonstração e diagramas
conceituais devem ser identificados nas legendas.

## Currículo

A rota `/curriculo` reúne resumo, competências, experiência, projetos, formação e
contatos. O currículo em inglês fica em `/en/curriculo`, com conteúdo próprio em
inglês. O PDF oficial está disponível somente na versão em português; por isso, o
link de download/impressão aparece apenas em `/curriculo`. O resumo, contato e
competências específicos do currículo ficam em
`src/data/resume.ts`; as experiências reutilizam `src/data/experience.ts`, com
`resumeResponsibilities` para o detalhamento transcrito do PDF.

O documento oficial está em `documentos/EloanFerreira.pdf` no storage configurado.
Em `/curriculo`, **Baixar / Imprimir PDF** abre o documento em uma nova aba, onde é possível salvar
ou imprimir pelo visualizador do navegador. Ao substituir o PDF,
atualize também os dados tipados da página para manter as informações alinhadas.
O layout A4 da página permanece disponível pela impressão nativa do navegador.

---

## 📁 Estrutura do Projeto

```
portfolio/
├── public/                     # Assets estáticos públicos
├── src/
│   ├── app/                    # Rotas e configurações do App Router
│   │   ├── (pt)/               # Rotas em português: /, /curriculo, /projetos/*
│   │   ├── (en)/en/            # Rotas em inglês: /en, /en/curriculo, /en/projetos/*
│   │   ├── (pt)/layout.tsx     # Metadados PT e root layout do grupo
│   │   ├── (en)/layout.tsx     # Metadados EN e root layout do grupo
│   │   ├── globals.css         # Variáveis de tema e estilos globais
│   │   ├── robots.ts           # Configuração programática de robots.txt
│   │   └── sitemap.ts          # Geração dinâmica do sitemap.xml
│   ├── components/
│   │   ├── case/               # Visualizações compartilhadas de cases e currículo
│   │   ├── layout/             # RootShell, Header, Footer, navegação e toggles
│   │   ├── sections/           # Seções da página (Hero, Projetos, Experiência, Techs, Contato)
│   │   └── ui/                 # Componentes de interface reutilizáveis (Button, Badge, ProjectCard)
│   ├── data/                   # Conteúdo tipado e funções de busca desacopladas
│   │   ├── profile.ts          # Dados profissionais, bio e links sociais
│   │   ├── projects.ts         # Catálogo de projetos e queries assíncronas
│   │   └── skills.ts           # Categorização da stack tecnológica
│   ├── i18n/                   # Dicionários e helpers de idioma/rotas
│   ├── lib/                    # Constantes e utilitários
│   │   ├── storage.ts          # URLs dos assets públicos no storage
│   │   ├── constants.ts
│   │   └── utils.ts
│   └── types/                  # Definições estritas de tipos TypeScript
│       ├── navigation.ts
│       ├── profile.ts
│       └── project.ts
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

---

## ➕ Como Adicionar Novos Projetos

A arquitetura foi projetada para separar dados de apresentação. Para adicionar um novo projeto:

1. **Adicione o asset visual:**
   Envie a imagem ou mockup para o MinIO/S3 no bucket `portfolio` (ex.: `projects/seu-projeto/capa.png`).

2. **Cadastre os dados em `src/data/projects.ts`:**
   Adicione um novo objeto ao array `PROJECTS` seguindo a interface `Project`:

   ```typescript
   {
     title: "Nome do Projeto",
     slug: "nome-do-projeto",
     kind: "product", // product, modernization ou technical-study
     category: "SaaS / Mobile / API",
     status: "Descreva a etapa real do projeto",
     featured: true, // true para exibir na seção de destaque
     shortDescription: "Resumo em uma linha para o cabeçalho do card.",
     fullDescription: "Descrição detalhada do propósito e escopo.",
     image: storageUrl("projects/seu-projeto/capa.png"),
     imageAlt: "Descrição do que a captura mostra",
     imageCaption: "Contexto da imagem e identificação de dados de demonstração, se aplicável.",
     technologies: ["TypeScript", "Next.js", "PostgreSQL", "Docker"],
     primaryTechnologies: ["TypeScript", "Next.js", "PostgreSQL"],
     roleLabel: "Arquitetura e desenvolvimento Full Stack",
     outcomeSummary: "Entrega principal em uma frase, sem métricas não verificadas.",
     outcomes: [
       { title: "Entrega verificável", description: "O que foi implementado e qual necessidade atende." },
     ],
     context: "Problema real de negócio ou desafio enfrentado.",
     solution: "Abordagem arquitetural e técnica aplicada.",
     technicalChallenges: [
       "Desafio relevante 1 (ex: concorrência, performance, isolamento)",
       "Desafio relevante 2"
     ],
     myRole: "Responsabilidades técnicas assumidas na construção.",
     projectUrl: "https://exemplo.com", // Opcional
     githubUrl: "https://github.com/emffor/exemplo", // Opcional
   }
   ```

3. **Pronto!** O projeto será automaticamente renderizado no feed de projetos em destaque e incluído nas rotas do `sitemap.xml`.
   *Caso futuramente os projetos sejam migrados para um CMS (Sanity, Strapi) ou Supabase, apenas as funções em `src/data/projects.ts` precisarão ser atualizadas, sem alterar os componentes visuais.*

---

## Propriedade e conteúdo

As informações profissionais e capturas estão publicadas para apresentação do
portfólio. Projetos corporativos e produtos com código privado mantêm os avisos de
propriedade e confidencialidade indicados em seus respectivos cases.
