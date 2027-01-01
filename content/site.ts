// Single source of truth for all site copy. pt-BR. Source: user content file + public GitHub data.
// Do not add claims that are not in those sources.

export type IconKey =
  | "python" | "javascript" | "typescript" | "rust" | "sql" | "postgresql"
  | "nodejs" | "fastify" | "prisma" | "zod" | "docker" | "linux"
  | "debian" | "ubuntu" | "githubactions" | "ssh"
  | "oracle" | "java" | "react" | "elixir" | "github" | "youtube"
  | "linkedin" | "discordjs" | "vitest" | "openapi" | "email"
  | "fastapi" | "mysql" | "aws" | "nginx" | "sqlalchemy" | "rocky" | "books" | "c" | "kotlin" | "go"
  | "vite" | "reactrouter" | "tanstackquery" | "reacthookform" | "tailwind" | "shadcn"
  | "proxmox" | "podman" | "ansible" | "cloudflare";

/** E-mail stays split so the address never appears whole in the static HTML; EmailLink joins it in the browser. */
export type Link = { label: string; icon: IconKey } & (
  | { href: string; email?: never }
  | { email: { user: string; domain: string }; href?: never }
);

export type Project = {
  slug: string;
  title: string;
  summary: string;
  details?: string[];
  stack: string[];
  status?: string;
  repo?: string;
  /** Extra repos shown next to the main link (e.g. a separate frontend). Kept by the update bot. */
  links?: { label: string; href: string }[];
  featured?: boolean;
};

export type StackGroup = {
  /** Stable id for layout; never translated. */
  id: "languages" | "backend" | "frontend" | "infra" | "studying";
  title: string;
  items: { label: string; icon: IconKey }[];
};

export const site = {
  locale: "pt",
  name: "Arthur Duarte",
  role: "Backend e arquitetura de sistemas",
  location: "Porto Alegre, Brasil",
  avatar: "/avatar.jpg",

  // Interface labels (not content claims).
  ui: {
    skipLink: "Pular para o conteúdo",
    navLabel: "Principal",
    menuLabel: "Menu",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    languageLabel: "Idioma",
    avatarAlt: "Foto de Arthur Duarte",
    languagesTitle: "Idiomas",
    stackListLabel: "Tecnologias",
    viewCode: "Ver código",
    viewCodeOf: "Ver código de {title} no GitHub",
    viewChannel: "Ver canal",
    specSheet: "Ficha técnica",
    backToTop: "Voltar ao topo",
    notFoundTitle: "Página não encontrada.",
    notFoundCta: "Voltar ao início",
    sheet: "Folha",
    detailA: "Detalhe A · o autor",
    lensHint: "Passe o mouse ou toque no desenho para ver a foto.",
    lensLabel: "Escala 2:1",
  },

  meta: {
    title: "Arthur Duarte | Backend e arquitetura de sistemas",
    description: "Projeto sistemas e participo da implementação. Entusiasta de Linux e infraestrutura.",
  },

  nav: [
    { label: "Sobre", href: "#sobre" },
    { label: "Stack", href: "#stack" },
    { label: "Projetos", href: "#projetos" },
    { label: "Canal", href: "#canal" },
    { label: "Contato", href: "#contato" },
    { label: "Estante", href: "https://estante.arthur-duarte-portfolio.com.br/" },
  ],

  hero: {
    headline: "Backend e arquitetura de sistemas",
    sub: "Backend e infraestrutura, aprendidos construindo: um servidor HTTP em C, um homelab com Proxmox e o deploy deste site.",
    ctaPrimary: { label: "Ver projetos", href: "#projetos" },
    ctaSecondary: { label: "GitHub", href: "https://github.com/ad2486" },
    title: "Projeto *sistemas* e participo da _implementação_.",
    tagline: "Do desenho ao deploy",
  },

  homelab: {
    figure: "Fig. 1 · Homelab",
    view: "Vista lógica · sem escala",
    hint: "Passe o mouse ou toque num bloco para ver a ficha.",
    note: "Rocky 9 e não 10: o Rocky 10 exige AVX2, e o i5-3450 não tem.",
    stamp: "Homelab · rev. 1",
    nodes: {
      host: { title: "Proxmox VE", sub: "i5-3450 · 16 GB", spec: "PC de mesa antigo com SSD de 240 GB, rodando Proxmox VE.", cmd: "qm list" },
      template: { title: "Template 9000", sub: "Rocky 9 · cloud-init", spec: "Imagem cloud do Rocky Linux 9. Os nós são linked clones dele, então ele nunca é apagado.", cmd: "qm clone 9000 101 --name no1" },
      no1: { title: "no1", sub: "VM 101", spec: "2 vCPU e 4 GB de RAM. É o nó que roda os containers.", cmd: "ssh no1" },
      no2: { title: "no2", sub: "VM 102", spec: "2 vCPU e 4 GB de RAM, configurado pelos mesmos playbooks.", cmd: "ssh no2" },
      no3: { title: "no3", sub: "VM 103", spec: "2 vCPU e 4 GB de RAM, configurado pelos mesmos playbooks.", cmd: "ssh no3" },
      containers: { title: "Postgres 19 + Portainer", sub: "Podman rootless", spec: "Containers sem root no no1, gerenciados pelo systemd via Quadlet.", cmd: "podman ps" },
    },
  },

  sims: {
    label: "Simulação",
    note: "Roda no navegador; não chama a API de verdade.",
    tickets: {
      title: "10 compras simultâneas, 5 ingressos",
      run: "Disparar 10 compras",
      lock: "Lock no evento (SELECT ... FOR UPDATE)",
      sold: "Vendidos",
      locked: "Com o lock, as compras fazem fila: 5 vendem e as outras recebem 409.",
      unlocked: "Sem o lock, as 10 leram \"5 livres\" ao mesmo tempo e venderam além da capacidade. No projeto, o constraint sold_tickets <= capacity ainda barraria isso.",
    },
    queue: {
      title: "8 workers, fila de 128 conexões",
      run: "Mandar 200 conexões",
      workers: "Workers",
      queue: "Fila",
      served: "Atendidas",
      refused: "503",
      result: "{served} atendidas e {refused} recusadas com 503: a fila encheu antes dos workers darem conta.",
    },
  },

  about: {
    title: "Sobre",
    paragraphs: [
      "Estudante no Colégio Militar de Porto Alegre, com conclusão em 2027.",
      "Meu foco é backend e arquitetura de sistemas: quero projetar sistemas e também participar da implementação.",
      "Entusiasta de Linux e infraestrutura.",
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "C1" },
      { name: "Alemão", level: "A1, em estudo" },
    ],
  },

  stack: {
    title: "Stack",
    groups: [
      {
        id: "languages",
        title: "Linguagens",
        items: [
          { label: "Python", icon: "python" },
          { label: "JavaScript", icon: "javascript" },
          { label: "TypeScript", icon: "typescript" },
          { label: "SQL", icon: "sql" },
          { label: "Rust", icon: "rust" },
          { label: "C", icon: "c" },
        ],
      },
      {
        id: "backend",
        title: "Backend",
        items: [
          { label: "Node.js", icon: "nodejs" },
          { label: "Fastify", icon: "fastify" },
          { label: "FastAPI", icon: "fastapi" },
          { label: "Prisma", icon: "prisma" },
          { label: "SQLAlchemy", icon: "sqlalchemy" },
          { label: "Zod", icon: "zod" },
          { label: "PostgreSQL", icon: "postgresql" },
          { label: "MySQL", icon: "mysql" },
        ],
      },
      {
        id: "frontend",
        title: "Frontend",
        items: [
          { label: "React", icon: "react" },
          { label: "Vite", icon: "vite" },
          { label: "React Router", icon: "reactrouter" },
          { label: "TanStack Query", icon: "tanstackquery" },
          { label: "React Hook Form", icon: "reacthookform" },
          { label: "Tailwind CSS", icon: "tailwind" },
          { label: "shadcn/ui", icon: "shadcn" },
        ],
      },
      {
        id: "infra",
        title: "Infra",
        items: [
          { label: "Debian", icon: "debian" },
          { label: "Ubuntu Server", icon: "ubuntu" },
          { label: "Rocky Linux", icon: "rocky" },
          { label: "Proxmox VE", icon: "proxmox" },
          { label: "Docker", icon: "docker" },
          { label: "Podman", icon: "podman" },
          { label: "Ansible", icon: "ansible" },
          { label: "nginx", icon: "nginx" },
          { label: "SSH", icon: "ssh" },
          { label: "Oracle Cloud", icon: "oracle" },
          { label: "AWS", icon: "aws" },
          { label: "Cloudflare", icon: "cloudflare" },
          { label: "GitHub Actions", icon: "githubactions" },
        ],
      },
      {
        id: "studying",
        title: "Estudando",
        items: [
          { label: "Java", icon: "java" },
          { label: "Kotlin", icon: "kotlin" },
          { label: "Go", icon: "go" },
        ],
      },
    ] satisfies StackGroup[],
  },

  projects: {
    title: "Projetos",
    items: [
      {
        slug: "backend-ticketeira",
        title: "Sistema de bilheteria de eventos",
        summary:
          "API de bilheteria de eventos, projeto de estudo com foco em regras de negócio e concorrência. No MVP tem cadastro e login de usuários, criação, edição, publicação e cancelamento de eventos, listagem pública e compra de ingresso.",
        details: [
          "Fastify com validação via Zod, documentação OpenAPI em /docs e senhas com argon2.",
          "Login com JWT e refresh token em cookie httpOnly, com rotação e detecção de reuso: reusar um token já usado revoga todas as sessões do usuário. Rate limit de 5 tentativas por minuto no login. A rotação do refresh token é um UPDATE condicional.",
          "Cada usuário só cria um número limitado de eventos ativos (rascunho ou publicado) conforme o tier (free, verified, pro): 2, 5 e 8. A contagem roda numa transação com lock no usuário.",
          "O criador edita, publica e cancela os próprios eventos. A listagem pública mostra só eventos publicados que ainda não começaram, com filtro por cidade e estado e paginação.",
          "Compra de ingresso limitada a um por CPF em cada evento, com lock no evento (SELECT ... FOR UPDATE) para respeitar a capacidade. Compras simultâneas fazem fila. Valida a idade mínima (no fuso de São Paulo) e se o evento já começou. O preço fica registrado no pedido na hora da compra. Rate limit de 10 pedidos por minuto. Os ingressos do usuário ficam em /tickets/mine.",
          "Modelo de dados em Prisma 8 (contract-first) e PostgreSQL, com usuários, eventos, pedidos e ingressos.",
          "Constraints no banco, como sold_tickets <= capacity, protegem a capacidade do evento.",
          "CORS liberado para a origem do frontend. As variáveis de ambiente são validadas na inicialização (DATABASE_URL e JWT_SECRET são obrigatórias). Em desenvolvimento, o Postgres 18 sobe via Docker Compose, em Node 26.",
          "Testes de integração com Vitest, inclusive de compra concorrente (10 compras simultâneas para 5 lugares).",
          "Limitações conhecidas: o access token (JWT) não é revogável e vale até expirar, no máximo 15 minutos após o logout; o refresh token é revogado na hora. O PATCH de evento ainda não bloqueia mudanças em eventos com ingressos vendidos: a regra decidida (minAge só pode descer; startsAt e location não mudam depois da primeira venda, com 409) ficou de fora.",
          "Fora do escopo: pagamento (PIX), check-in e transferência de ingresso.",
          "Frontend em Vite, React 19 e TypeScript, com React Router, TanStack Query, React Hook Form + Zod, Tailwind CSS v4 e shadcn/ui. O cliente HTTP (openapi-fetch) usa tipos gerados do OpenAPI do backend com openapi-typescript.",
          "Telas do frontend: login e cadastro; vitrine em formato de cartaz, com filtro por cidade e estado na URL; detalhe do evento e compra; meus ingressos, com o código único de cada um; meus eventos, para publicar e cancelar; e criação de evento em rascunho. Sem sessão, as rotas protegidas redirecionam para o login e voltam depois. Visual de cartaz de show colado no muro, com uma cor só e só tema claro. Edição de evento, pagamento (PIX) e check-in ficaram de fora.",
          "No frontend, o access token fica só em memória, nunca no localStorage. Num 401 o cliente renova o token uma vez (requisições simultâneas compartilham a renovação) e repete a original. Os componentes leem o estado de login com useSyncExternalStore, sem Context. Datas sempre no fuso de São Paulo e preço enviado em centavos.",
        ],
        stack: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "Prisma", "Zod", "OpenAPI", "JWT", "Vitest", "Biome", "Docker Compose", "React", "TanStack Query", "Tailwind CSS"],
        status: "Encerrado no MVP",
        repo: "https://github.com/ad2486/backend-ticketeira",
        links: [{ label: "Ver código do frontend", href: "https://github.com/ad2486/frontend-ticketeira" }],
        featured: true,
      },
      {
        slug: "raw-clang-crud",
        title: "Servidor HTTP em C",
        summary:
          "Servidor HTTP com CRUD de usuários escrito em C, direto em cima de sockets POSIX, sem framework. Persistência em SQLite.",
        details: [
          "Parser de HTTP/1.1 feito à mão: lê até o fim dos headers, respeita o Content-Length e monta a resposta.",
          "Thread pool fixo com 8 workers e fila circular de 128 conexões, protegida por mutex e variável de condição. Fila cheia responde 503.",
          "SQLite em modo WAL com busy timeout e prepared statements; cada requisição abre a própria conexão.",
          "Timeout de 5 s na leitura, SIGPIPE ignorado e encerramento por SIGINT que espera os workers esvaziarem a fila.",
          "Build padrão com ASan e UBSan, alvo separado com ThreadSanitizer e teste da camada de banco com assert.",
          "Endpoints: POST /users e GET /users; GET, PUT e DELETE em /users/:id. Respondem 201, 200, 400 e 404 conforme o caso.",
        ],
        stack: ["C", "POSIX sockets", "pthreads", "SQLite", "cJSON", "Make"],
        repo: "https://github.com/ad2486/raw-clang-crud",
        featured: true,
      },
      {
        slug: "min-shell",
        title: "Mini shell em C",
        summary:
          "Shell Unix mínimo escrito em C, feito para entender como um shell funciona por baixo: processos, file descriptors, pipes, sinais e job control.",
        details: [
          "Busca os programas no PATH na mão, sem execvp. Builtins: cd, pwd, exit, export, unset, jobs, fg, bg e kill.",
          "Pipes com até 16 comandos, redirecionamentos (>, >>, <, 2> e 2>&1), inclusive nos builtins, e listas com ;, &&, || e &. A linha inteira é validada antes de rodar: um erro de sintaxe no fim impede o começo de executar.",
          "Aspas simples e duplas, escapes, expansão de $NOME, ${NOME}, $?, $$ e $!, globbing e atribuição de variáveis, inclusive NOME=valor só para um comando.",
          "Job control: cada pipeline ganha o próprio grupo de processos, e o shell entrega o terminal ao grupo em foreground. Ctrl+C e Ctrl+\\ matam o comando, não o shell. Ctrl+Z para o job, que volta com fg ou bg. Fora de um terminal, o job control fica desligado.",
          "Edição de linha e histórico com libedit, com até 1000 linhas salvas em ~/.adsh_history. Também lê comandos de um arquivo, sem prompt. O build usa -Wall -Wextra -Werror, AddressSanitizer e UBSan.",
          "Limitações conhecidas: sem arquivo de configuração, if, for, while ou funções; sem subshells, substituição de comando nem heredoc; das duplicações de descritor, só 2>&1; toda variável definida vai para o ambiente dos filhos; uma palavra que mistura curingas com e sem aspas é expandida inteira; NOME=valor antes de um builtin roda o builtin num processo filho. Limites fixos: 64 tokens por parte da lista de comandos, 16 comandos por pipeline, 32 jobs e 8192 bytes de palavras expandidas por parte.",
        ],
        stack: ["C", "POSIX", "libedit", "Make"],
        repo: "https://github.com/ad2486/min-shell",
        featured: true,
      },
      {
        slug: "ad-proxmox-homelab",
        title: "Homelab",
        summary:
          "Laboratório de estudos de infraestrutura e sistemas distribuídos, rodando num PC de mesa antigo (i5-3450, 16GB de RAM, SSD de 240GB) com Proxmox VE.",
        details: [
          "Template de VM com Rocky Linux 9 (imagem cloud, cloud-init), clonado em três nós (no1, no2 e no3) com 2 vCPU e 4GB de RAM cada. Rocky 9 e não 10, porque o Rocky 10 exige CPU com AVX2 e o i5-3450 não tem.",
          "No no1, Postgres 19 e Portainer rodam em Podman rootless, gerenciados por Quadlet.",
          "Runbook passo a passo em docs/, com página de troubleshooting. Scripts de shell para criar o template e clonar os nós, e playbooks Ansible para a configuração base e os containers.",
          "O base.yml atualiza pacotes, instala ferramentas de rede, preenche /etc/hosts e também o template de hosts do cloud-init (/etc/cloud/templates/hosts.redhat.tmpl), porque o cloud-init regenera o /etc/hosts a cada boot, e liga o guest agent e o firewalld. O containers.yml habilita linger e o socket do Podman e instala os Quadlets do Postgres e do Portainer, que voltam sozinhos após um reboot. Os nós são linked clones do template, que não pode ser apagado. A senha do Postgres não fica no repositório.",
          "Os playbooks foram escritos a partir dos passos feitos à mão, mas ainda não foram executados contra os nós. A recomendação é rodar primeiro com --check. Rodar duas vezes não deve alterar nada (idempotente), e a senha do Postgres vai por -e pg_password ou ansible-vault.",
        ],
        stack: ["Proxmox VE", "Rocky Linux", "Podman", "PostgreSQL", "Ansible", "cloud-init", "Shell"],
        repo: "https://github.com/ad2486/ad-proxmox-homelab",
        featured: true,
      },
      {
        slug: "dev-tool-cli",
        title: "dev-tool-cli",
        summary: "CLI que configura ambientes de desenvolvimento com um comando, do mesmo jeito em qualquer máquina.",
        details: [
          "Instala as toolchains de Python (uv) e Rust (rustup), cria o projeto e registra as versões em dev.toml. O dev doctor confere o que falta na máquina e o dev config lê e grava as preferências.",
          "Binário único para macOS e Linux, com instalador em shell que verifica o SHA-256 e não usa sudo. A opção --dry-run mostra os comandos que alterariam o sistema, sem executá-los.",
          "Arquitetura modular (cli, config, core, errors, os, providers) baseada em trait Provider e Registry.",
          "Testes usando fakes. Release automatizado via GitHub Actions.",
        ],
        stack: ["Rust", "Shell", "GitHub Actions"],
        repo: "https://github.com/ad2486/dev-tool-cli",
        featured: true,
      },
      {
        slug: "java-webserver",
        title: "Servidor HTTP em Java",
        summary:
          "Servidor HTTP/1.1 escrito do zero em Java, só com a biblioteca padrão, sem Spring nem framework. Nasceu para aprender Java construindo algo real, então o código prioriza clareza.",
        details: [
          "Parser de HTTP/1.1 feito à mão (linha de requisição, headers e corpo), trabalhando em bytes e decodificando os headers como ISO-8859-1.",
          "Conexões keep-alive com timeout de 5 s de ociosidade e suporte a Connection: close. Uma virtual thread por conexão.",
          "Rotas num Map<String, Handler>, com lambdas como handlers. Arquivos estáticos com Content-Type por extensão e proteção contra path traversal.",
          "Respostas de erro 400, 404, 405 (com header Allow) e 500. Limites de 8 KB na linha de requisição e em cada header, 100 headers e 1 MB de corpo.",
          "Testes com JUnit 6 para o parser, writeResponse, safeResolve, allowedMethods e o comportamento de 400 e 405. Ainda não há testes de contentType nem de staticFile. O parseRequest recebe um InputStream, para testar com ByteArrayInputStream. Exige JDK 25 ou superior.",
          "Limitações conhecidas: sem HEAD, corpo chunked e TLS; URLs não passam por percent-decoding; links simbólicos em public/ podem apontar para fora dela; sem log de acesso; todo limite excedido responde 400 (413 e 431 seriam mais precisos); um método diferente de GET num arquivo estático existente responde 404 em vez de 405; os arquivos estáticos são lidos inteiros na memória.",
        ],
        stack: ["Java", "JUnit"],
        repo: "https://github.com/ad2486/java-webserver",
      },
      {
        slug: "ad2486-personal-portfolio",
        title: "Portfólio pessoal",
        summary: "Este site: Next.js com export estático em três idiomas, servido por nginx numa VM da Oracle Cloud.",
        details: [
          "Deploy via GitHub Actions. A lista de projetos é atualizada toda semana pelo Claude.",
          "O frontend foi delegado ao Claude Code. A maior parte da infraestrutura (VM, nginx, rate limit, deploy, Cloudflare) foi feita na mão; a IA entrou só em ajustes pontuais nos arquivos de config.",
        ],
        stack: ["TypeScript", "Next.js", "nginx", "Oracle Cloud", "Cloudflare", "GitHub Actions"],
        repo: "https://github.com/ad2486/ad2486-personal-portfolio",
      },
    ] satisfies Project[],
    others: {
      title: "Outros no GitHub",
      items: [
        {
          title: "data-report-gen",
          summary: "Pipeline de análise de dados automatizada com integração de IA.",
          href: "https://github.com/ad2486/data-report-gen",
        },
        {
          title: "reminder-manager",
          summary: "Gerenciador de lembretes desktop multiplataforma com notificações nativas.",
          href: "https://github.com/ad2486/reminder-manager",
        },
        {
          title: "simple-ecommerce-store",
          summary: "API de e-commerce com Flask, SQLAlchemy e SQLite.",
          href: "https://github.com/ad2486/simple-ecommerce-store",
        },
        {
          title: "final-project-cs50",
          summary: "SpendWise: app web de finanças pessoais e orçamento (CS50x), com FastAPI, SQLite e React + TypeScript.",
          href: "https://github.com/ad2486/final-project-cs50",
        },
        {
          title: "multi-llm-cli",
          summary: "CLI de terminal para conversar com vários LLMs, feita para facilitar o acesso a modelos gratuitos de diferentes provedores.",
          href: "https://github.com/ad2486/multi-llm-cli",
        },
        {
          title: "welcoming-discord-bot",
          summary: "Bot de Discord que dá boas-vindas a novos membros e atribui cargo ao entrarem. discord.js, deploy na Oracle Cloud.",
          href: "https://github.com/ad2486/welcoming-discord-bot",
        },
        {
          title: "youtube-discord-bot",
          summary: "Bot de Discord que avisa quando sai vídeo novo ou quando uma live começa no canal do YouTube, sem precisar de API key do Google. discord.js.",
          href: "https://github.com/ad2486/youtube-discord-bot",
        },
      ],
    },
  },

  flow: {
    title: "Como este site chega até você",
    summary: "Sem plataforma pronta: este é o caminho de um commit até o seu navegador, montado e operado por mim.",
    steps: [
      { label: "git push", detail: "Commit na branch main do GitHub." },
      { label: "GitHub Actions", detail: "npm ci e next build geram o site estático em out/." },
      { label: "rsync via SSH", detail: "Envia só o que mudou, com um usuário de deploy sem sudo." },
      { label: "nginx", detail: "VM Ubuntu na Oracle Cloud, com gzip e cache longo nos assets." },
      { label: "Cloudflare", detail: "Proxy e CDN na frente da VM. HTTPS até a origem, com certificado Let's Encrypt renovado pelo certbot." },
      { label: "Você", detail: "A raiz redireciona para /pt/, /en/ ou /de/ conforme o idioma do navegador." },
    ],
    weekly: "Toda segunda, um workflow com o Claude lê meus repositórios com a topic portfolio e abre um PR atualizando os projetos nos três idiomas. Eu reviso e faço o merge; o deploy roda sozinho.",
  },

  // Hand-kept: view counts are rounded down on purpose, no need to refresh them often.
  content: {
    title: "Canal no YouTube",
    summary: "Vídeos sobre como estudar programação de verdade, e lives construindo projetos do zero, em série.",
    /** Shown when the site language differs from the videos' (pt). */
    note: "",
    stats: [
      { value: "2.500+", label: "inscritos" },
      { value: "2", label: "vídeos com 45 mil+ visualizações" },
      { value: "25+", label: "lives programando" },
    ],
    viewsUnit: "visualizações",
    featuredLabel: "Mais assistidos",
    featured: [
      { id: "4ljgdjj2izQ", title: "Como eu estudo programação usando IA (e o que eu nunca peço pra ela fazer)", views: "45 mil+" },
      { id: "n0eVcnOYktA", title: "Um CRUD em C me ensinou mais do que meses de framework", views: "45 mil+" },
    ],
    popularLabel: "Também muito vistos",
    popular: [
      { id: "rlCf1DDnt-Y", title: "Li 8 livros de programação em 4 meses: o que valeu e o que não", views: "25 mil+" },
      { id: "xZQqLlfV38U", title: "Como eu fiz pra organizar meus estudos de programação?", views: "15 mil+" },
      { id: "J8XRKiYoNEQ", title: "O projeto que vai te destacar: portfólio com infra de verdade", views: "10 mil+" },
    ],
    livesLabel: "Lives em série",
    livesSummary: "Um projeto por série, do zero ao fim, ao vivo. O link abre a primeira live.",
    lives: [
      { id: "VTJoVP1rMSM", title: "Backend em TypeScript", count: "6 lives" },
      { id: "2Ov4lm2NNsI", title: "Ferramenta em Rust", count: "4 lives" },
      { id: "-q33W91j3ck", title: "CRUD em C", count: "5 lives" },
      { id: "jBJ-zuitWWA", title: "Servidor web em Java", count: "3 lives" },
      { id: "oj-6ZbjZmkk", title: "Mini shell em C", count: "em andamento" },
    ],
    allLives: { label: "Todas as lives", href: "https://youtube.com/@arthurduartedev/streams" },
    extra: { label: "Série de estruturas de dados com LeetCode", href: "https://www.youtube.com/playlist?list=PLWYgq1vfHQck" },
    channel: { label: "@arthurduartedev", href: "https://youtube.com/@arthurduartedev" },
  },

  contact: {
    title: "Contato",
    links: [
      { label: "E-mail", email: { user: "arthur.duarte2486", domain: "gmail.com" }, icon: "email" },
      { label: "GitHub", href: "https://github.com/ad2486", icon: "github" },
      { label: "LinkedIn", href: "https://linkedin.com/in/arthur-duarte-ad2486", icon: "linkedin" },
      { label: "YouTube", href: "https://youtube.com/@arthurduartedev", icon: "youtube" },
      { label: "Estante: posts e livros", href: "https://estante.arthur-duarte-portfolio.com.br/", icon: "books" },
    ] satisfies Link[],
  },
};

export type Site = typeof site;
