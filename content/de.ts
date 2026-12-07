import type { Site } from "./site";

export const site: Site = {
  locale: "de",
  name: "Arthur Duarte",
  role: "Backend und Systemarchitektur",
  location: "Porto Alegre, Brasilien",
  avatar: "/avatar.jpg",

  ui: {
    skipLink: "Zum Inhalt springen",
    navLabel: "Hauptnavigation",
    menuLabel: "Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    languageLabel: "Sprache",
    avatarAlt: "Foto von Arthur Duarte",
    languagesTitle: "Sprachen",
    stackListLabel: "Technologien",
    viewCode: "Code ansehen",
    viewCodeOf: "Code von {title} auf GitHub ansehen",
    viewChannel: "Kanal ansehen",
    backToTop: "Zurück nach oben",
    notFoundTitle: "Seite nicht gefunden.",
    notFoundCta: "Zur Startseite",
  },

  meta: {
    title: "Arthur Duarte | Backend und Systemarchitektur",
    description: "Ich entwerfe Systeme und wirke an ihrer Umsetzung mit. Begeistert von Linux und Infrastruktur.",
  },

  nav: [
    { label: "Über mich", href: "#sobre" },
    { label: "Stack", href: "#stack" },
    { label: "Projekte", href: "#projetos" },
    { label: "Inhalte", href: "#conteudo" },
    { label: "Kontakt", href: "#contato" },
    { label: "Bücherregal", href: "https://estante.arthur-duarte-portfolio.com.br/" },
  ],

  hero: {
    headline: "Backend und Systemarchitektur",
    sub: "Ich entwerfe Systeme und wirke an ihrer Umsetzung mit. Begeistert von Linux und Infrastruktur.",
    ctaPrimary: { label: "Projekte ansehen", href: "#projetos" },
    ctaSecondary: { label: "GitHub", href: "https://github.com/ad2486" },
  },

  about: {
    title: "Über mich",
    paragraphs: [
      "Schüler am Colégio Militar de Porto Alegre (Militärgymnasium), Abschluss 2027.",
      "Mein Schwerpunkt sind Backend und Systemarchitektur: Ich möchte Systeme entwerfen und auch an ihrer Umsetzung mitwirken.",
      "Begeistert von Linux und Infrastruktur.",
    ],
    languages: [
      { name: "Portugiesisch", level: "Muttersprache" },
      { name: "Englisch", level: "C1" },
      { name: "Deutsch", level: "A1, im Lernen" },
    ],
  },

  stack: {
    title: "Stack",
    groups: [
      {
        id: "languages",
        title: "Sprachen",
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
        title: "Infrastruktur",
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
        title: "Aktuell im Lernen",
        items: [
          { label: "Java", icon: "java" },
          { label: "Kotlin", icon: "kotlin" },
          { label: "Go", icon: "go" },
        ],
      },
    ],
  },

  projects: {
    title: "Projekte",
    items: [
      {
        slug: "backend-ticketeira",
        title: "Ticketsystem für Veranstaltungen",
        summary:
          "API für eine Veranstaltungs-Ticketkasse, ein Lernprojekt mit Schwerpunkt auf Geschäftsregeln und Nebenläufigkeit. Das MVP bietet Nutzerregistrierung und Login, das Erstellen, Bearbeiten, Veröffentlichen und Absagen von Veranstaltungen, eine öffentliche Liste und den Ticketkauf.",
        details: [
          "Fastify mit Validierung über Zod, OpenAPI-Dokumentation unter /docs und Passwörtern mit argon2.",
          "Login mit JWT und Refresh-Tokens in einem httpOnly-Cookie, mit Rotation und Erkennung von Wiederverwendung: Wer ein bereits benutztes Token erneut verwendet, widerruft alle Sitzungen des Nutzers. Rate Limit von 5 Versuchen pro Minute beim Login.",
          "Jeder Nutzer kann je nach Tier (free, verified, pro) nur eine begrenzte Zahl aktiver Veranstaltungen (Entwurf oder veröffentlicht) anlegen: 2, 5 und 8. Die Zählung läuft in einer Transaktion, die den Nutzer sperrt.",
          "Der Ersteller bearbeitet, veröffentlicht und sagt seine eigenen Veranstaltungen ab. Die öffentliche Liste zeigt nur veröffentlichte Veranstaltungen, die noch nicht begonnen haben, mit Filter nach Stadt und Bundesstaat sowie Paginierung.",
          "Der Ticketkauf ist auf eines pro CPF (brasilianische Steuernummer) und Veranstaltung begrenzt, mit einer Sperre auf der Veranstaltung (SELECT ... FOR UPDATE), um die Kapazität einzuhalten. Gleichzeitige Käufe werden nacheinander abgearbeitet. Er prüft das Mindestalter (in der Zeitzone von São Paulo) und ob die Veranstaltung schon begonnen hat. Der Ticketpreis wird beim Kauf in der Bestellung festgehalten. Rate Limit von 10 Bestellungen pro Minute. Die Tickets eines Nutzers stehen unter /tickets/mine.",
          "Datenmodell in Prisma 8 (contract-first) und PostgreSQL, mit Nutzern, Veranstaltungen, Bestellungen und Tickets.",
          "Constraints in der Datenbank, etwa sold_tickets <= capacity, schützen die Kapazität einer Veranstaltung.",
          "CORS ist für den Ursprung des Frontends freigegeben.",
          "Integrationstests mit Vitest, auch für gleichzeitige Käufe (10 gleichzeitige Käufe für 5 Plätze).",
          "Bekannte Einschränkungen: Das Access-Token (JWT) lässt sich nicht widerrufen und bleibt bis zum Ablauf gültig, höchstens 15 Minuten nach dem Logout; das Refresh-Token wird sofort widerrufen. PATCH auf eine Veranstaltung blockiert Änderungen an Veranstaltungen mit bereits verkauften Tickets noch nicht.",
          "Außerhalb des Umfangs: Zahlung (PIX), Check-in und Ticketübertragung.",
          "Frontend mit Vite, React 19 und TypeScript, dazu React Router, TanStack Query, React Hook Form + Zod, Tailwind CSS v4 und shadcn/ui. Der HTTP-Client (openapi-fetch) nutzt aus dem OpenAPI des Backends generierte Typen.",
          "Im Frontend liegt der Access Token nur im Speicher, nie im localStorage. Bei einem 401 erneuert der Client den Token einmal (gleichzeitige Anfragen teilen sich die Erneuerung) und wiederholt die ursprüngliche Anfrage. Datumsangaben immer in der Zeitzone von São Paulo, Preise werden in Cent gesendet.",
        ],
        stack: ["TypeScript", "Fastify", "PostgreSQL", "Prisma", "Zod", "OpenAPI", "JWT", "Vitest", "Biome", "Docker Compose", "React", "TanStack Query", "Tailwind CSS"],
        status: "Im MVP abgeschlossen",
        repo: "https://github.com/ad2486/backend-ticketeira",
        links: [{ label: "Frontend-Code ansehen", href: "https://github.com/ad2486/frontend-ticketeira" }],
        featured: true,
      },
      {
        slug: "raw-clang-crud",
        title: "HTTP-Server in C",
        summary:
          "HTTP-Server mit Benutzer-CRUD, in C direkt auf POSIX-Sockets geschrieben, ohne Framework. Persistenz in SQLite.",
        details: [
          "Handgeschriebener HTTP/1.1-Parser: liest bis zum Ende der Header, beachtet Content-Length und baut die Antwort.",
          "Fester Thread-Pool mit 8 Workern und einer Ringpuffer-Warteschlange für 128 Verbindungen, geschützt durch Mutex und Bedingungsvariable. Ist die Warteschlange voll, antwortet der Server mit 503.",
          "SQLite im WAL-Modus mit Busy-Timeout und Prepared Statements; jede Anfrage öffnet ihre eigene Verbindung.",
          "5 s Timeout beim Lesen, SIGPIPE wird ignoriert, und bei SIGINT arbeiten die Worker die Warteschlange noch ab, bevor der Server endet.",
          "Standard-Build mit ASan und UBSan, eigenes Target mit ThreadSanitizer und ein Test der Datenbankschicht mit assert.",
        ],
        stack: ["C", "POSIX sockets", "pthreads", "SQLite", "cJSON", "Make"],
        repo: "https://github.com/ad2486/raw-clang-crud",
        featured: true,
      },
      {
        slug: "ad-proxmox-homelab",
        title: "Homelab",
        summary:
          "Lernlabor für Infrastruktur und verteilte Systeme, das auf einem alten Desktop-PC (i5-3450, 16GB RAM, 240GB SSD) mit Proxmox VE läuft.",
        details: [
          "Eine VM-Vorlage mit Rocky Linux 9 (Cloud-Image, cloud-init), geklont in drei Nodes (no1, no2 und no3) mit je 2 vCPU und 4GB RAM. Rocky 9 statt 10, weil Rocky 10 eine CPU mit AVX2 verlangt und der i5-3450 sie nicht hat.",
          "Auf no1 laufen Postgres 19 und Portainer in rootless Podman, verwaltet über Quadlet.",
          "Schritt-für-Schritt-Runbook in docs/, mit einer Troubleshooting-Seite. Shell-Skripte zum Erstellen der Vorlage und zum Klonen der Nodes sowie Ansible-Playbooks für die Basiskonfiguration und die Container.",
          "Die Playbooks wurden aus den von Hand durchgeführten Schritten geschrieben, wurden aber noch nicht auf den Nodes ausgeführt.",
        ],
        stack: ["Proxmox VE", "Rocky Linux", "Podman", "PostgreSQL", "Ansible", "cloud-init", "Shell"],
        repo: "https://github.com/ad2486/ad-proxmox-homelab",
        featured: true,
      },
      {
        slug: "dev-tool-cli",
        title: "dev-tool-cli",
        summary: "CLI, die Entwicklungsumgebungen mit einem Befehl einrichtet, auf jedem Rechner gleich.",
        details: [
          "Installiert die Toolchains für Python (uv) und Rust (rustup), legt das Projekt an und hält die Versionen in dev.toml fest. dev doctor prüft, was auf dem Rechner fehlt, und dev config liest und schreibt Einstellungen.",
          "Einzelnes Binary für macOS und Linux, mit Shell-Installer, der die SHA-256-Prüfsumme verifiziert und kein sudo verwendet. Die Option --dry-run zeigt die Befehle, die das System verändern würden, ohne sie auszuführen.",
          "Modulare Architektur (cli, config, core, errors, os, providers) auf Basis eines Provider-Traits und einer Registry.",
          "Tests mit Fakes. Automatisierte Releases über GitHub Actions.",
        ],
        stack: ["Rust", "Shell", "GitHub Actions"],
        repo: "https://github.com/ad2486/dev-tool-cli",
        featured: true,
      },
      {
        slug: "multi-llm-cli",
        title: "multi-llm-cli",
        summary: "Terminal-CLI zum Chatten mit mehreren LLMs, gedacht, um kostenlose Modelle verschiedener Anbieter leichter zugänglich zu machen.",
        details: [
          "Unterstützt OpenRouter, Groq und Google. Mehrstufiger Verlauf, Markdown im Terminal, Wechsel von Modell und Anbieter mitten im Gespräch und Import von Dateien in den Kontext.",
          "Optionales Tool Calling (bash, read_file, write_file) bei OpenRouter und Groq. Jede Ausführung fragt nach Bestätigung, Standard ist Nein.",
        ],
        stack: ["Python", "uv"],
        repo: "https://github.com/ad2486/multi-llm-cli",
      },
      {
        slug: "welcoming-discord-bot",
        title: "Willkommens-Bot für Discord",
        summary:
          "Begrüßt neue Mitglieder automatisch und weist ihnen automatisch eine Rolle zu. Containerisiertes Deployment auf einer VM in der Oracle Cloud.",
        stack: ["JavaScript", "discord.js", "Docker", "Oracle Cloud"],
        repo: "https://github.com/ad2486/welcoming-discord-bot",
      },
      {
        slug: "youtube-discord-bot",
        title: "YouTube-Benachrichtigungsbot für Discord",
        summary: "Meldet auf dem Server, wenn ein neues Video auf dem YouTube-Kanal erscheint oder ein Livestream startet. Nutzt den RSS-Feed, ohne Google-API-Key.",
        details: [
          "Der RSS-Feed zeigt einen Livestream erst, nachdem er beendet ist. Deshalb fragt der Bot in jedem Zyklus auch die /live-Seite des Kanals ab.",
          "Speichert bereits gemeldete IDs in data/state.json, damit nach einem Neustart nichts doppelt gemeldet wird.",
        ],
        stack: ["JavaScript", "discord.js", "Docker"],
        repo: "https://github.com/ad2486/youtube-discord-bot",
      },
      {
        slug: "ad2486-personal-portfolio",
        title: "Persönliches Portfolio",
        summary: "Diese Website: Next.js mit statischem Export in drei Sprachen, ausgeliefert von nginx auf einer VM in der Oracle Cloud.",
        details: [
          "Deployment über GitHub Actions. Die Projektliste wird wöchentlich von Claude aktualisiert.",
          "Das Frontend wurde an Claude Code delegiert. Den Großteil der Infrastruktur (VM, nginx, Rate Limit, Deployment, Cloudflare) habe ich von Hand gemacht; die KI half nur bei einzelnen Anpassungen an Konfigurationsdateien.",
        ],
        stack: ["TypeScript", "Next.js", "nginx", "Oracle Cloud", "Cloudflare", "GitHub Actions"],
        repo: "https://github.com/ad2486/ad2486-personal-portfolio",
      },
    ],
    others: {
      title: "Weiteres auf GitHub",
      items: [
        {
          title: "data-report-gen",
          summary: "Automatisierte Datenanalyse-Pipeline mit KI-Integration.",
          href: "https://github.com/ad2486/data-report-gen",
        },
        {
          title: "reminder-manager",
          summary: "Plattformübergreifender Desktop-Erinnerungsmanager mit nativen Benachrichtigungen.",
          href: "https://github.com/ad2486/reminder-manager",
        },
        {
          title: "simple-ecommerce-store",
          summary: "E-Commerce-API mit Flask, SQLAlchemy und SQLite.",
          href: "https://github.com/ad2486/simple-ecommerce-store",
        },
      ],
    },
  },

  flow: {
    title: "Wie diese Seite zu dir kommt",
    summary: "Keine fertige Plattform: der Weg von einem Commit bis zu deinem Browser, von mir aufgebaut und betrieben.",
    steps: [
      { label: "git push", detail: "Commit auf den main-Branch bei GitHub." },
      { label: "GitHub Actions", detail: "npm ci und next build erzeugen die statische Seite in out/." },
      { label: "rsync über SSH", detail: "Überträgt nur Änderungen, mit einem Deploy-Benutzer ohne sudo." },
      { label: "nginx", detail: "Ubuntu-VM in der Oracle Cloud, mit gzip und langem Caching für Assets." },
      { label: "Cloudflare", detail: "Proxy und CDN vor der VM. HTTPS bis zum Ursprungsserver, mit Let's-Encrypt-Zertifikat, erneuert durch certbot." },
      { label: "Du", detail: "Die Startseite leitet je nach Browsersprache auf /pt/, /en/ oder /de/ weiter." },
    ],
    weekly: "Jeden Montag liest ein Workflow mit Claude meine Repositories mit dem Topic portfolio und öffnet einen PR, der die Projekte in allen drei Sprachen aktualisiert. Ich prüfe und merge; das Deployment läuft automatisch.",
  },

  content: {
    title: "Technischer YouTube-Kanal",
    summary: "Erklärungen zu Datenstrukturen und LeetCode-Aufgaben.",
    stats: [
      { value: "1.000+", label: "Abonnenten" },
      { value: "40.000+", label: "Aufrufe bei einem Video" },
    ],
    channel: { label: "@ad.2486", href: "https://youtube.com/@ad.2486" },
  },

  contact: {
    title: "Kontakt",
    links: [
      { label: "E-Mail", email: { user: "arthur.duarte2486", domain: "gmail.com" }, icon: "email" },
      { label: "GitHub", href: "https://github.com/ad2486", icon: "github" },
      { label: "LinkedIn", href: "https://linkedin.com/in/arthur-duarte-ad2486", icon: "linkedin" },
      { label: "YouTube", href: "https://youtube.com/@ad.2486", icon: "youtube" },
      { label: "Bücherregal: Posts und Bücher (auf Portugiesisch)", href: "https://estante.arthur-duarte-portfolio.com.br/", icon: "books" },
    ],
  },
};
