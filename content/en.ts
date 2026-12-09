import type { Site } from "./site";

export const site: Site = {
  locale: "en",
  name: "Arthur Duarte",
  role: "Backend and systems architecture",
  location: "Porto Alegre, Brazil",
  avatar: "/avatar.jpg",

  ui: {
    skipLink: "Skip to content",
    navLabel: "Main",
    menuLabel: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageLabel: "Language",
    avatarAlt: "Photo of Arthur Duarte",
    languagesTitle: "Languages",
    stackListLabel: "Technologies",
    viewCode: "View code",
    viewCodeOf: "View code of {title} on GitHub",
    viewChannel: "View channel",
    specSheet: "Spec sheet",
    backToTop: "Back to top",
    notFoundTitle: "Page not found.",
    notFoundCta: "Back to home",
    sheet: "Sheet",
    detailA: "Detail A · the author",
    lensHint: "Hover or tap the drawing to see the photo.",
    lensLabel: "Scale 2:1",
  },

  meta: {
    title: "Arthur Duarte | Backend and systems architecture",
    description: "I design systems and take part in implementing them. Linux and infrastructure enthusiast.",
  },

  nav: [
    { label: "About", href: "#sobre" },
    { label: "Stack", href: "#stack" },
    { label: "Projects", href: "#projetos" },
    { label: "Contact", href: "#contato" },
    { label: "Bookshelf", href: "https://estante.arthur-duarte-portfolio.com.br/" },
  ],

  hero: {
    headline: "Backend and systems architecture",
    sub: "Backend and infrastructure, learned by building: an HTTP server in C, a Proxmox homelab and the deploy of this site.",
    ctaPrimary: { label: "View projects", href: "#projetos" },
    ctaSecondary: { label: "GitHub", href: "https://github.com/ad2486" },
    title: "I design *systems* and take part in _building_ them.",
    tagline: "From drawing to deploy",
  },

  homelab: {
    figure: "Fig. 1 · Homelab",
    view: "Logical view · not to scale",
    hint: "Hover or tap a block to see its sheet.",
    note: "Rocky 9, not 10: Rocky 10 requires AVX2, and the i5-3450 doesn't have it.",
    stamp: "Homelab · rev. 1",
    nodes: {
      host: { title: "Proxmox VE", sub: "i5-3450 · 16 GB", spec: "An old desktop PC with a 240 GB SSD, running Proxmox VE.", cmd: "qm list" },
      template: { title: "Template 9000", sub: "Rocky 9 · cloud-init", spec: "Rocky Linux 9 cloud image. The nodes are linked clones of it, so it is never deleted.", cmd: "qm clone 9000 101 --name no1" },
      no1: { title: "no1", sub: "VM 101", spec: "2 vCPUs and 4 GB of RAM. This is the node that runs the containers.", cmd: "ssh no1" },
      no2: { title: "no2", sub: "VM 102", spec: "2 vCPUs and 4 GB of RAM, set up by the same playbooks.", cmd: "ssh no2" },
      no3: { title: "no3", sub: "VM 103", spec: "2 vCPUs and 4 GB of RAM, set up by the same playbooks.", cmd: "ssh no3" },
      containers: { title: "Postgres 19 + Portainer", sub: "Rootless Podman", spec: "Rootless containers on no1, managed by systemd through Quadlet.", cmd: "podman ps" },
    },
  },

  sims: {
    label: "Simulation",
    note: "Runs in the browser; it does not call the real API.",
    tickets: {
      title: "10 simultaneous purchases, 5 tickets",
      run: "Fire 10 purchases",
      lock: "Lock on the event (SELECT ... FOR UPDATE)",
      sold: "Sold",
      locked: "With the lock, purchases queue up: 5 sell and the rest get 409.",
      unlocked: "Without the lock, all 10 read \"5 left\" at the same time and sold past capacity. In the project, the sold_tickets <= capacity constraint would still stop it.",
    },
    queue: {
      title: "8 workers, 128-connection queue",
      run: "Send 200 connections",
      workers: "Workers",
      queue: "Queue",
      served: "Served",
      refused: "503",
      result: "{served} served and {refused} refused with 503: the queue filled up before the workers could keep up.",
    },
  },

  about: {
    title: "About",
    paragraphs: [
      "Student at Colégio Militar de Porto Alegre (military high school), graduating in 2027.",
      "My focus is backend and systems architecture: I want to design systems and also take part in implementing them.",
      "Linux and infrastructure enthusiast.",
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "C1" },
      { name: "German", level: "A1, learning" },
    ],
  },

  stack: {
    title: "Stack",
    groups: [
      {
        id: "languages",
        title: "Languages",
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
        title: "Studying",
        items: [
          { label: "Java", icon: "java" },
          { label: "Kotlin", icon: "kotlin" },
          { label: "Go", icon: "go" },
        ],
      },
    ],
  },

  projects: {
    title: "Projects",
    items: [
      {
        slug: "backend-ticketeira",
        title: "Event ticketing system",
        summary:
          "Event ticketing API, a study project focused on business rules and concurrency. The MVP has user sign-up and login, creating, editing, publishing and canceling events, a public event listing and ticket purchase.",
        details: [
          "Fastify with Zod validation, OpenAPI documentation at /docs and argon2 password hashing.",
          "Login with JWT and refresh tokens in an httpOnly cookie, with rotation and reuse detection: reusing an already-used token revokes all of the user's sessions. Rate limit of 5 attempts per minute on login. Refresh token rotation is a conditional UPDATE.",
          "Each user can only create a limited number of active events (draft or published) depending on their tier (free, verified, pro): 2, 5 and 8. The count runs in a transaction that locks the user.",
          "The creator edits, publishes and cancels their own events. The public listing shows only published events that have not started yet, with city and state filters and pagination.",
          "Ticket purchase is limited to one per CPF (Brazilian taxpayer ID) per event, with a lock on the event (SELECT ... FOR UPDATE) to respect capacity. Simultaneous purchases queue up. It checks the minimum age (in the São Paulo time zone) and whether the event has already started. The ticket price is recorded on the order at purchase time. Rate limit of 10 orders per minute. A user's tickets are available at /tickets/mine.",
          "Data model in Prisma 8 (contract-first) and PostgreSQL, with users, events, orders and tickets.",
          "Database constraints, such as sold_tickets <= capacity, protect event capacity.",
          "CORS enabled for the frontend origin. Environment variables are validated at startup (DATABASE_URL and JWT_SECRET are required). In development, Postgres 18 runs through Docker Compose, on Node 26.",
          "Integration tests with Vitest, including concurrent purchases (10 simultaneous purchases for 5 seats).",
          "Known limitations: the access token (JWT) cannot be revoked and stays valid until it expires, at most 15 minutes after logout; the refresh token is revoked immediately. PATCH on an event does not yet block changes to events with tickets already sold: the decided rule (minAge can only go down; startsAt and location do not change after the first sale, with 409) was left out.",
          "Out of scope: payment (PIX), check-in and ticket transfer.",
          "Frontend built with Vite, React 19 and TypeScript, plus React Router, TanStack Query, React Hook Form + Zod, Tailwind CSS v4 and shadcn/ui. The HTTP client (openapi-fetch) uses types generated from the backend's OpenAPI with openapi-typescript.",
          "Frontend screens: login and sign-up; a poster-style event listing with city and state filters in the URL; event detail and purchase; my tickets, with each one's unique code; my events, to publish and cancel; and creating an event as a draft. Without a session, protected routes redirect to login and come back afterwards. The look is a gig poster pasted on a wall, with a single color and a light theme only. Editing events, payment (PIX) and check-in were left out.",
          "On the frontend, the access token lives only in memory, never in localStorage. On a 401 the client refreshes the token once (concurrent requests share the refresh) and retries the original. Components read the login state with useSyncExternalStore, without Context. Dates always use the São Paulo time zone and prices are sent in cents.",
        ],
        stack: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "Prisma", "Zod", "OpenAPI", "JWT", "Vitest", "Biome", "Docker Compose", "React", "TanStack Query", "Tailwind CSS"],
        status: "Closed at MVP",
        repo: "https://github.com/ad2486/backend-ticketeira",
        links: [{ label: "View frontend code", href: "https://github.com/ad2486/frontend-ticketeira" }],
        featured: true,
      },
      {
        slug: "raw-clang-crud",
        title: "HTTP server in C",
        summary:
          "HTTP server with a users CRUD written in C, directly on top of POSIX sockets, no framework. Persistence in SQLite.",
        details: [
          "Hand-written HTTP/1.1 parser: reads until the end of the headers, honors Content-Length and builds the response.",
          "Fixed thread pool with 8 workers and a circular queue of 128 connections, guarded by a mutex and a condition variable. A full queue answers 503.",
          "SQLite in WAL mode with a busy timeout and prepared statements; each request opens its own connection.",
          "5 s read timeout, SIGPIPE ignored and a SIGINT shutdown that waits for the workers to drain the queue.",
          "Default build with ASan and UBSan, a separate ThreadSanitizer target and an assert-based test of the database layer.",
          "Endpoints: POST /users and GET /users; GET, PUT and DELETE on /users/:id. They answer 201, 200, 400 and 404 as appropriate.",
        ],
        stack: ["C", "POSIX sockets", "pthreads", "SQLite", "cJSON", "Make"],
        repo: "https://github.com/ad2486/raw-clang-crud",
        featured: true,
      },
      {
        slug: "ad-proxmox-homelab",
        title: "Homelab",
        summary:
          "Lab for studying infrastructure and distributed systems, running on an old desktop PC (i5-3450, 16GB RAM, 240GB SSD) with Proxmox VE.",
        details: [
          "A Rocky Linux 9 VM template (cloud image, cloud-init), cloned into three nodes (no1, no2 and no3) with 2 vCPU and 4GB of RAM each. Rocky 9 rather than 10, because Rocky 10 requires a CPU with AVX2 and the i5-3450 does not have it.",
          "On no1, Postgres 19 and Portainer run in rootless Podman, managed by Quadlet.",
          "Step-by-step runbook in docs/, with a troubleshooting page. Shell scripts to create the template and clone the nodes, and Ansible playbooks for the base configuration and the containers.",
          "base.yml updates packages, installs network tools, fills in /etc/hosts and enables the guest agent and firewalld. containers.yml enables linger and the Podman socket and installs the Postgres and Portainer Quadlets, which come back on their own after a reboot. The nodes are linked clones of the template, which must not be deleted. The Postgres password is not kept in the repository.",
          "The playbooks were written from the steps done by hand, but have not been run against the nodes yet. Running with --check first is recommended. Running them twice should change nothing (idempotent), and the Postgres password is passed with -e pg_password or ansible-vault.",
        ],
        stack: ["Proxmox VE", "Rocky Linux", "Podman", "PostgreSQL", "Ansible", "cloud-init", "Shell"],
        repo: "https://github.com/ad2486/ad-proxmox-homelab",
        featured: true,
      },
      {
        slug: "dev-tool-cli",
        title: "dev-tool-cli",
        summary: "CLI that sets up development environments in one command, the same way on every machine.",
        details: [
          "Installs the Python (uv) and Rust (rustup) toolchains, creates the project and records the versions in dev.toml. dev doctor checks what is missing on the machine and dev config reads and writes preferences.",
          "Single binary for macOS and Linux, with a shell installer that verifies the SHA-256 checksum and never uses sudo. The --dry-run option prints the commands that would modify the system instead of running them.",
          "Modular architecture (cli, config, core, errors, os, providers) based on a Provider trait and a Registry.",
          "Tests using fakes. Automated releases via GitHub Actions.",
        ],
        stack: ["Rust", "Shell", "GitHub Actions"],
        repo: "https://github.com/ad2486/dev-tool-cli",
        featured: true,
      },
      {
        slug: "java-webserver",
        title: "HTTP server in Java",
        summary:
          "HTTP/1.1 server written from scratch in Java, using only the standard library, no Spring or any framework. It started as a way to learn Java by building something real, so the code favors clarity.",
        details: [
          "Hand-written HTTP/1.1 parser (request line, headers and body), working on bytes and decoding headers as ISO-8859-1.",
          "Keep-alive connections with a 5 s idle timeout and Connection: close support. One virtual thread per connection.",
          "Routes in a Map<String, Handler>, with lambdas as handlers. Static files with Content-Type by extension and protection against path traversal.",
          "Error responses 400, 404, 405 (with an Allow header) and 500. Limits of 8 KB on the request line and on each header, 100 headers and a 1 MB body.",
          "Tests with JUnit 6 for the parser, writeResponse, safeResolve, allowedMethods and the 400 and 405 behavior. There are no tests yet for contentType or staticFile. parseRequest takes an InputStream, so it can be tested with ByteArrayInputStream. Requires JDK 25 or newer.",
          "Known limitations: no HEAD, chunked bodies or TLS; URLs are not percent-decoded; symbolic links inside public/ can point outside it; no access log; every exceeded limit answers 400 (413 and 431 would be more precise); a non-GET request to an existing static file answers 404 instead of 405; static files are read fully into memory.",
        ],
        stack: ["Java", "JUnit"],
        repo: "https://github.com/ad2486/java-webserver",
      },
      {
        slug: "ad2486-personal-portfolio",
        title: "Personal portfolio",
        summary: "This site: Next.js with static export in three languages, served by nginx on an Oracle Cloud VM.",
        details: [
          "Deployed via GitHub Actions. The project list is updated weekly by Claude.",
          "The frontend was delegated to Claude Code. Most of the infrastructure (VM, nginx, rate limit, deploy, Cloudflare) was done by hand; AI only helped with occasional tweaks to config files.",
        ],
        stack: ["TypeScript", "Next.js", "nginx", "Oracle Cloud", "Cloudflare", "GitHub Actions"],
        repo: "https://github.com/ad2486/ad2486-personal-portfolio",
      },
    ],
    others: {
      title: "More on GitHub",
      items: [
        {
          title: "data-report-gen",
          summary: "Automated data analysis pipeline with AI integration.",
          href: "https://github.com/ad2486/data-report-gen",
        },
        {
          title: "reminder-manager",
          summary: "Cross-platform desktop reminder manager with native notifications.",
          href: "https://github.com/ad2486/reminder-manager",
        },
        {
          title: "simple-ecommerce-store",
          summary: "E-commerce API with Flask, SQLAlchemy and SQLite.",
          href: "https://github.com/ad2486/simple-ecommerce-store",
        },
        {
          title: "final-project-cs50",
          summary: "SpendWise: personal finance and budgeting web app (CS50x), with FastAPI, SQLite and React + TypeScript.",
          href: "https://github.com/ad2486/final-project-cs50",
        },
        {
          title: "multi-llm-cli",
          summary: "Terminal CLI for chatting with several LLMs, built to make free models from different providers easier to access.",
          href: "https://github.com/ad2486/multi-llm-cli",
        },
        {
          title: "welcoming-discord-bot",
          summary: "Discord bot that welcomes new members and assigns them a role on join. discord.js, deployed on Oracle Cloud.",
          href: "https://github.com/ad2486/welcoming-discord-bot",
        },
        {
          title: "youtube-discord-bot",
          summary: "Discord bot that announces new videos on the YouTube channel. discord.js.",
          href: "https://github.com/ad2486/youtube-discord-bot",
        },
      ],
    },
  },

  flow: {
    title: "How this site reaches you",
    summary: "No hosting platform: this is the path from a commit to your browser, built and run by me.",
    steps: [
      { label: "git push", detail: "Commit to the main branch on GitHub." },
      { label: "GitHub Actions", detail: "npm ci and next build produce the static site in out/." },
      { label: "rsync over SSH", detail: "Sends only what changed, as a deploy user without sudo." },
      { label: "nginx", detail: "Ubuntu VM on Oracle Cloud, with gzip and long caching for assets." },
      { label: "Cloudflare", detail: "Proxy and CDN in front of the VM. HTTPS all the way to the origin, with a Let's Encrypt certificate renewed by certbot." },
      { label: "You", detail: "The root redirects to /pt/, /en/ or /de/ based on your browser language." },
    ],
    weekly: "Every Monday, a workflow with Claude reads my repositories tagged portfolio and opens a PR updating the projects in all three languages. I review and merge; the deploy runs by itself.",
  },

  content: {
    title: "Technical YouTube channel",
    summary: "Explanations of data structures and LeetCode problems.",
    stats: [
      { value: "1,000+", label: "subscribers" },
      { value: "40K+", label: "views on one video" },
    ],
    channel: { label: "@ad.2486", href: "https://youtube.com/@ad.2486" },
  },

  contact: {
    title: "Contact",
    links: [
      { label: "Email", email: { user: "arthur.duarte2486", domain: "gmail.com" }, icon: "email" },
      { label: "GitHub", href: "https://github.com/ad2486", icon: "github" },
      { label: "LinkedIn", href: "https://linkedin.com/in/arthur-duarte-ad2486", icon: "linkedin" },
      { label: "YouTube", href: "https://youtube.com/@ad.2486", icon: "youtube" },
      { label: "Bookshelf: posts and books (in Portuguese)", href: "https://estante.arthur-duarte-portfolio.com.br/", icon: "books" },
    ],
  },
};
