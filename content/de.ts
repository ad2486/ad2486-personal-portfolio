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
    specSheet: "Datenblatt",
    backToTop: "Zurück nach oben",
    notFoundTitle: "Seite nicht gefunden.",
    notFoundCta: "Zur Startseite",
    sheet: "Blatt",
    detailA: "Detail A · der Autor",
    lensHint: "Mit der Maus über die Zeichnung fahren oder tippen, um das Foto zu sehen.",
    lensLabel: "Maßstab 2:1",
  },

  meta: {
    title: "Arthur Duarte | Backend und Systemarchitektur",
    description: "Ich entwerfe Systeme und wirke an ihrer Umsetzung mit. Begeistert von Linux und Infrastruktur.",
  },

  nav: [
    { label: "Über mich", href: "#sobre" },
    { label: "Stack", href: "#stack" },
    { label: "Projekte", href: "#projetos" },
    { label: "Kontakt", href: "#contato" },
    { label: "Bücherregal", href: "https://estante.arthur-duarte-portfolio.com.br/" },
  ],

  hero: {
    headline: "Backend und Systemarchitektur",
    sub: "Backend und Infrastruktur, gelernt durchs Bauen: ein HTTP-Server in C, ein Homelab mit Proxmox und das Deployment dieser Seite.",
    ctaPrimary: { label: "Projekte ansehen", href: "#projetos" },
    ctaSecondary: { label: "GitHub", href: "https://github.com/ad2486" },
    title: "Ich entwerfe *Systeme* und wirke an der _Umsetzung_ mit.",
    tagline: "Vom Entwurf bis zum Deployment",
  },

  homelab: {
    figure: "Abb. 1 · Homelab",
    view: "Logische Ansicht · nicht maßstäblich",
    hint: "Mit der Maus über einen Block fahren oder tippen, um sein Datenblatt zu sehen.",
    note: "Rocky 9 statt 10: Rocky 10 braucht AVX2, und der i5-3450 hat das nicht.",
    stamp: "Homelab · Rev. 1",
    nodes: {
      host: { title: "Proxmox VE", sub: "i5-3450 · 16 GB", spec: "Ein alter Desktop-PC mit 240-GB-SSD, auf dem Proxmox VE läuft.", cmd: "qm list" },
      template: { title: "Template 9000", sub: "Rocky 9 · cloud-init", spec: "Cloud-Image von Rocky Linux 9. Die Knoten sind Linked Clones davon, deshalb wird es nie gelöscht.", cmd: "qm clone 9000 101 --name no1" },
      no1: { title: "no1", sub: "VM 101", spec: "2 vCPUs und 4 GB RAM. Auf diesem Knoten laufen die Container.", cmd: "ssh no1" },
      no2: { title: "no2", sub: "VM 102", spec: "2 vCPUs und 4 GB RAM, eingerichtet mit denselben Playbooks.", cmd: "ssh no2" },
      no3: { title: "no3", sub: "VM 103", spec: "2 vCPUs und 4 GB RAM, eingerichtet mit denselben Playbooks.", cmd: "ssh no3" },
      containers: { title: "Postgres 19 + Portainer", sub: "Rootless Podman", spec: "Rootless-Container auf no1, von systemd über Quadlet verwaltet.", cmd: "podman ps" },
    },
  },

  sims: {
    label: "Simulation",
    note: "Läuft im Browser; die echte API wird nicht aufgerufen.",
    tickets: {
      title: "10 gleichzeitige Käufe, 5 Tickets",
      run: "10 Käufe abschicken",
      lock: "Lock auf das Event (SELECT ... FOR UPDATE)",
      sold: "Verkauft",
      locked: "Mit dem Lock reihen sich die Käufe ein: 5 werden verkauft, der Rest bekommt 409.",
      unlocked: "Ohne Lock lasen alle 10 gleichzeitig \"5 frei\" und verkauften über die Kapazität hinaus. Im Projekt würde der Constraint sold_tickets <= capacity das trotzdem verhindern.",
    },
    queue: {
      title: "8 Worker, Warteschlange mit 128 Verbindungen",
      run: "200 Verbindungen senden",
      workers: "Worker",
      queue: "Warteschlange",
      served: "Bedient",
      refused: "503",
      result: "{served} bedient und {refused} mit 503 abgelehnt: Die Warteschlange war voll, bevor die Worker nachkamen.",
    },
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
          "Login mit JWT und Refresh-Tokens in einem httpOnly-Cookie, mit Rotation und Erkennung von Wiederverwendung: Wer ein bereits benutztes Token erneut verwendet, widerruft alle Sitzungen des Nutzers. Rate Limit von 5 Versuchen pro Minute beim Login. Die Rotation des Refresh-Tokens ist ein bedingtes UPDATE.",
          "Jeder Nutzer kann je nach Tier (free, verified, pro) nur eine begrenzte Zahl aktiver Veranstaltungen (Entwurf oder veröffentlicht) anlegen: 2, 5 und 8. Die Zählung läuft in einer Transaktion, die den Nutzer sperrt.",
          "Der Ersteller bearbeitet, veröffentlicht und sagt seine eigenen Veranstaltungen ab. Die öffentliche Liste zeigt nur veröffentlichte Veranstaltungen, die noch nicht begonnen haben, mit Filter nach Stadt und Bundesstaat sowie Paginierung.",
          "Der Ticketkauf ist auf eines pro CPF (brasilianische Steuernummer) und Veranstaltung begrenzt, mit einer Sperre auf der Veranstaltung (SELECT ... FOR UPDATE), um die Kapazität einzuhalten. Gleichzeitige Käufe werden nacheinander abgearbeitet. Er prüft das Mindestalter (in der Zeitzone von São Paulo) und ob die Veranstaltung schon begonnen hat. Der Ticketpreis wird beim Kauf in der Bestellung festgehalten. Rate Limit von 10 Bestellungen pro Minute. Die Tickets eines Nutzers stehen unter /tickets/mine.",
          "Datenmodell in Prisma 8 (contract-first) und PostgreSQL, mit Nutzern, Veranstaltungen, Bestellungen und Tickets.",
          "Constraints in der Datenbank, etwa sold_tickets <= capacity, schützen die Kapazität einer Veranstaltung.",
          "CORS ist für den Ursprung des Frontends freigegeben. Umgebungsvariablen werden beim Start validiert (DATABASE_URL und JWT_SECRET sind Pflicht). In der Entwicklung läuft Postgres 18 über Docker Compose, mit Node 26.",
          "Integrationstests mit Vitest, auch für gleichzeitige Käufe (10 gleichzeitige Käufe für 5 Plätze).",
          "Bekannte Einschränkungen: Das Access-Token (JWT) lässt sich nicht widerrufen und bleibt bis zum Ablauf gültig, höchstens 15 Minuten nach dem Logout; das Refresh-Token wird sofort widerrufen. PATCH auf eine Veranstaltung blockiert Änderungen an Veranstaltungen mit bereits verkauften Tickets noch nicht: Die beschlossene Regel (minAge darf nur sinken; startsAt und location ändern sich nach dem ersten Verkauf nicht, mit 409) blieb außen vor.",
          "Außerhalb des Umfangs: Zahlung (PIX), Check-in und Ticketübertragung.",
          "Frontend mit Vite, React 19 und TypeScript, dazu React Router, TanStack Query, React Hook Form + Zod, Tailwind CSS v4 und shadcn/ui. Der HTTP-Client (openapi-fetch) nutzt aus dem OpenAPI des Backends mit openapi-typescript generierte Typen.",
          "Bildschirme des Frontends: Login und Registrierung; Veranstaltungsliste im Plakatstil mit Filter nach Stadt und Bundesstaat in der URL; Veranstaltungsdetail und Kauf; meine Tickets mit dem eindeutigen Code jedes Tickets; meine Veranstaltungen zum Veröffentlichen und Absagen; und das Anlegen einer Veranstaltung als Entwurf. Ohne Sitzung leiten geschützte Routen zum Login weiter und kehren danach zurück. Der Look ist ein an die Wand geklebtes Konzertplakat, mit nur einer Farbe und nur hellem Theme. Veranstaltungen bearbeiten, Zahlung (PIX) und Check-in blieben außen vor.",
          "Im Frontend liegt der Access Token nur im Speicher, nie im localStorage. Bei einem 401 erneuert der Client den Token einmal (gleichzeitige Anfragen teilen sich die Erneuerung) und wiederholt die ursprüngliche Anfrage. Die Komponenten lesen den Login-Status mit useSyncExternalStore, ohne Context. Datumsangaben immer in der Zeitzone von São Paulo, Preise werden in Cent gesendet.",
        ],
        stack: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "Prisma", "Zod", "OpenAPI", "JWT", "Vitest", "Biome", "Docker Compose", "React", "TanStack Query", "Tailwind CSS"],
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
          "Endpunkte: POST /users und GET /users; GET, PUT und DELETE auf /users/:id. Sie antworten je nach Fall mit 201, 200, 400 und 404.",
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
          "base.yml aktualisiert Pakete, installiert Netzwerkwerkzeuge, füllt /etc/hosts und aktiviert den Guest Agent und firewalld. containers.yml aktiviert Linger und den Podman-Socket und installiert die Quadlets für Postgres und Portainer, die nach einem Reboot von selbst wieder starten. Die Nodes sind Linked Clones der Vorlage, die nicht gelöscht werden darf. Das Postgres-Passwort liegt nicht im Repository.",
          "Die Playbooks wurden aus den von Hand durchgeführten Schritten geschrieben, wurden aber noch nicht auf den Nodes ausgeführt. Empfohlen ist, zuerst mit --check zu laufen. Zweimal ausgeführt sollen sie nichts ändern (idempotent), und das Postgres-Passwort wird mit -e pg_password oder ansible-vault übergeben.",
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
        slug: "java-webserver",
        title: "HTTP-Server in Java",
        summary:
          "HTTP/1.1-Server, von Grund auf in Java geschrieben, nur mit der Standardbibliothek, ohne Spring oder Framework. Entstanden, um Java durch etwas Reales zu lernen, deshalb hat der Code Klarheit als Priorität.",
        details: [
          "Handgeschriebener HTTP/1.1-Parser (Request-Zeile, Header und Body), der auf Bytes arbeitet und Header als ISO-8859-1 dekodiert.",
          "Keep-Alive-Verbindungen mit 5 s Idle-Timeout und Unterstützung für Connection: close. Ein Virtual Thread pro Verbindung.",
          "Routen in einer Map<String, Handler>, mit Lambdas als Handler. Statische Dateien mit Content-Type nach Endung und Schutz gegen Path Traversal.",
          "Fehlerantworten 400, 404, 405 (mit Allow-Header) und 500. Limits von 8 KB für die Request-Zeile und jeden Header, 100 Header und 1 MB Body.",
          "Tests mit JUnit 6 für den Parser, writeResponse, safeResolve, allowedMethods und das Verhalten bei 400 und 405. Für contentType und staticFile gibt es noch keine Tests. parseRequest nimmt einen InputStream entgegen, damit es mit ByteArrayInputStream getestet werden kann. Erfordert JDK 25 oder neuer.",
          "Bekannte Einschränkungen: kein HEAD, keine Chunked-Bodies und kein TLS; URLs werden nicht Percent-dekodiert; symbolische Links in public/ können nach außen zeigen; kein Access-Log; jede überschrittene Grenze antwortet mit 400 (413 und 431 wären genauer); eine Nicht-GET-Anfrage auf eine vorhandene statische Datei antwortet mit 404 statt 405; statische Dateien werden komplett in den Speicher gelesen.",
        ],
        stack: ["Java", "JUnit"],
        repo: "https://github.com/ad2486/java-webserver",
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
        {
          title: "final-project-cs50",
          summary: "SpendWise: Web-App für persönliche Finanzen und Budgets (CS50x), mit FastAPI, SQLite und React + TypeScript.",
          href: "https://github.com/ad2486/final-project-cs50",
        },
        {
          title: "multi-llm-cli",
          summary: "Terminal-CLI zum Chatten mit mehreren LLMs, gedacht, um kostenlose Modelle verschiedener Anbieter leichter zugänglich zu machen.",
          href: "https://github.com/ad2486/multi-llm-cli",
        },
        {
          title: "welcoming-discord-bot",
          summary: "Discord-Bot, der neue Mitglieder begrüßt und ihnen beim Beitritt eine Rolle zuweist. discord.js, Deployment in der Oracle Cloud.",
          href: "https://github.com/ad2486/welcoming-discord-bot",
        },
        {
          title: "youtube-discord-bot",
          summary: "Discord-Bot, der meldet, wenn auf dem YouTube-Kanal ein neues Video erscheint. discord.js.",
          href: "https://github.com/ad2486/youtube-discord-bot",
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
