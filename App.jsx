import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Check,
  Mail,
  Phone,
  Palette,
  Code2,
  ShieldCheck,
  Network as NetworkIcon,
  Wrench,
} from "lucide-react";

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.36-3.37-1.36-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.32 9.32 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM3.25 8.75h3.5V21h-3.5V8.75zM9.75 8.75h3.35v1.68h.05c.47-.88 1.6-1.8 3.3-1.8 3.53 0 4.18 2.32 4.18 5.34V21h-3.5v-5.44c0-1.3-.02-2.96-1.8-2.96-1.81 0-2.09 1.41-2.09 2.87V21h-3.5V8.75z" />
    </svg>
  );
}

const translations = {
  fr: {
    nav: { services: "Services", process: "Méthode", projects: "Projets", about: "À propos", contact: "Contact", cta: "Me contacter" },
    hero: {
      status: "ÉTAT DU SYSTÈME : DISPONIBLE POUR NOUVEAUX PROJETS",
      title1: "Un seul point d'entrée pour",
      title2: "tous vos systèmes.",
      lede: "Design, développement, cybersécurité et réseau — pensés comme un seul service cohérent, pas comme quatre prestataires qui ne se parlent pas.",
      ctaPrimary: "Démarrer un projet",
      ctaGhost: "Voir les services",
      meta: [
        { big: "5", small: "domaines couverts" },
        { big: "FR / EN", small: "livraison bilingue" },
        { big: "01→04", small: "méthode claire" },
      ],
      diagramLabel: "// carte des services",
      nodes: { design: "Design", dev: "Dev", cyber: "Cyber", network: "Réseau", other: "Autres", hub: "VOUS" },
    },
    services: {
      eyebrow: "CE QUE JE COUVRE",
      title: "Cinq domaines, une seule équipe.",
      lede: "Chaque service peut être pris seul, ou combiné pour couvrir un projet du design jusqu'à la mise en production sécurisée.",
      items: [
        {
          icon: Palette,
          title: "Design & expérience",
          desc: "Des interfaces qui donnent envie de rester : UI/UX, identité visuelle, prototypage.",
          bullets: ["Identité de marque & UI kits", "Maquettes & prototypes interactifs", "Design system réutilisable"],
        },
        {
          icon: Code2,
          title: "Développement",
          desc: "Applications web et mobiles construites pour durer, pas pour la démo.",
          bullets: ["Sites & apps web (React, Next.js)", "Apps mobiles (Flutter, React Native)", "APIs & backends (FastAPI, Node.js)"],
        },
        {
          icon: ShieldCheck,
          title: "Cybersécurité",
          desc: "On sécurise avant que quelqu'un d'autre ne trouve la faille à votre place.",
          bullets: ["Audit de vulnérabilités & pentest", "Durcissement des systèmes", "Sensibilisation & bonnes pratiques"],
        },
        {
          icon: NetworkIcon,
          title: "Réseau & infrastructure",
          desc: "Des réseaux qui tiennent la charge, même un lundi matin.",
          bullets: ["Conception & déploiement réseau", "Administration serveurs & cloud", "Supervision & maintenance"],
        },
        {
          icon: Wrench,
          title: "Autres services",
          desc: "Le reste de ce dont un système a besoin pour tenir dans le temps.",
          bullets: ["Formation & transfert de compétences", "Support & maintenance continue", "Conseil technique"],
        },
      ],
    },
    process: {
      eyebrow: "COMMENT ÇA MARCHE",
      title: "Une méthode en quatre temps.",
      lede: "Le même déroulé, quel que soit le service — pour que rien ne soit oublié en chemin.",
      steps: [
        { num: "01", title: "Diagnostic", desc: "On étudie votre système existant et vos contraintes réelles avant de proposer quoi que ce soit." },
        { num: "02", title: "Conception", desc: "Architecture, design et choix techniques posés avant d'écrire une ligne de code." },
        { num: "03", title: "Construction", desc: "Développement et sécurisation en parallèle, pas ajoutés en fin de projet." },
        { num: "04", title: "Suivi", desc: "Déploiement, supervision et maintenance sur la durée." },
      ],
    },
    projects: {
      eyebrow: "RÉALISATIONS",
      title: "Projets récents",
      lede: "Un aperçu concret plutôt qu'une liste de promesses.",
      featured: {
        tags: ["Flutter", "FastAPI", "PostgreSQL", "Docker"],
        title: "Talk the Talk — application mobile pour église",
        desc: "Application mobile bilingue (FR/EN) avec rôles fidèle, pasteur, admin et superadmin : prédications, podcasts audio, prise de rendez-vous avec le pasteur, témoignages, et un chatbot entraîné sur le style du pasteur pour répondre à sa place quand il est indisponible.",
        roles: [
          { label: "Mobile", value: "Flutter" },
          { label: "Backend", value: "FastAPI + PostgreSQL" },
          { label: "Infra", value: "Docker" },
        ],
      },
      soonTitle: "Prochain projet",
      soonDesc: "Cet emplacement est prêt à accueillir votre projet — réseau, sécurité ou développement.",
    },
    about: {
      eyebrow: "À PROPOS",
      name: "[Votre nom]",
      role: "Développeur & consultant IT",
      location: "Basé à [Ville, Pays] — disponible en remote et sur site.",
      lead: "Un profil hybride : design, code, sécurité et réseau, au même endroit.",
      p1: "Je conçois et je construis des systèmes complets — d'une interface soignée jusqu'à l'infrastructure qui la fait tourner en sécurité. Cette double casquette évite les angles morts classiques entre équipes design, dev et sécurité.",
      p2: "[Ajoutez ici 2-3 phrases sur votre parcours, vos certifications ou votre spécialité.]",
      skills: ["Flutter", "React", "FastAPI", "Node.js", "PostgreSQL", "Docker", "Linux", "Sécurité réseau", "UI/UX"],
    },
    contact: {
      eyebrow: "CONTACT",
      title: "Parlons de votre projet.",
      lede: "Décrivez votre besoin — design, développement, sécurité ou réseau — et vous aurez une réponse sous 48h.",
      nameLabel: "Nom",
      serviceLabel: "Type de service",
      servicePh: "Design, développement, cybersécurité, réseau…",
      messageLabel: "Message",
      send: "Envoyer",
    },
    footer: {
      copy: "© 2026 [Votre nom]. Tous droits réservés.",
      credit: "Design & développement par [Votre nom]",
    },
  },
  en: {
    nav: { services: "Services", process: "Process", projects: "Projects", about: "About", contact: "Contact", cta: "Get in touch" },
    hero: {
      status: "SYSTEM STATUS: AVAILABLE FOR NEW PROJECTS",
      title1: "One entry point for",
      title2: "every system you run.",
      lede: "Design, development, cybersecurity and networking — run as one coherent service, not four vendors who don't talk to each other.",
      ctaPrimary: "Start a project",
      ctaGhost: "View services",
      meta: [
        { big: "5", small: "domains covered" },
        { big: "FR / EN", small: "bilingual delivery" },
        { big: "01→04", small: "clear process" },
      ],
      diagramLabel: "// service map",
      nodes: { design: "Design", dev: "Dev", cyber: "Cyber", network: "Network", other: "Other", hub: "YOU" },
    },
    services: {
      eyebrow: "WHAT I COVER",
      title: "Five domains, one team.",
      lede: "Each service works standalone, or combined to cover a project from design through to secure production.",
      items: [
        {
          icon: Palette,
          title: "Design & experience",
          desc: "Interfaces people actually want to use: UI/UX, visual identity, prototyping.",
          bullets: ["Brand identity & UI kits", "Interactive mockups & prototypes", "Reusable design system"],
        },
        {
          icon: Code2,
          title: "Development",
          desc: "Web and mobile applications built to last, not just to demo.",
          bullets: ["Websites & web apps (React, Next.js)", "Mobile apps (Flutter, React Native)", "APIs & backends (FastAPI, Node.js)"],
        },
        {
          icon: ShieldCheck,
          title: "Cybersecurity",
          desc: "We secure it before someone else finds the gap for you.",
          bullets: ["Vulnerability audits & pentesting", "System hardening", "Awareness training & best practices"],
        },
        {
          icon: NetworkIcon,
          title: "Network & infrastructure",
          desc: "Networks that hold up, even on a Monday morning.",
          bullets: ["Network design & deployment", "Server & cloud administration", "Monitoring & maintenance"],
        },
        {
          icon: Wrench,
          title: "Other services",
          desc: "Everything else a system needs to stay alive long-term.",
          bullets: ["Training & knowledge transfer", "Ongoing support & maintenance", "Technical consulting"],
        },
      ],
    },
    process: {
      eyebrow: "HOW IT WORKS",
      title: "A four-step process.",
      lede: "The same sequence, whatever the service — so nothing gets skipped along the way.",
      steps: [
        { num: "01", title: "Diagnosis", desc: "We study your existing system and real constraints before proposing anything." },
        { num: "02", title: "Design", desc: "Architecture, design and technical choices, before a single line of code." },
        { num: "03", title: "Build", desc: "Development and security built in parallel, not bolted on at the end." },
        { num: "04", title: "Support", desc: "Deployment, monitoring and maintenance over time." },
      ],
    },
    projects: {
      eyebrow: "WORK",
      title: "Recent projects",
      lede: "A concrete look rather than a list of promises.",
      featured: {
        tags: ["Flutter", "FastAPI", "PostgreSQL", "Docker"],
        title: "Talk the Talk — church mobile app",
        desc: "Bilingual (FR/EN) mobile app with member, pastor, admin and superadmin roles: sermons, audio podcasts, pastor appointment booking, testimonies, and a chatbot trained on the pastor's style to answer in his place when he's unavailable.",
        roles: [
          { label: "Mobile", value: "Flutter" },
          { label: "Backend", value: "FastAPI + PostgreSQL" },
          { label: "Infra", value: "Docker" },
        ],
      },
      soonTitle: "Next project",
      soonDesc: "This slot is ready for your project — network, security or development.",
    },
    about: {
      eyebrow: "ABOUT",
      name: "[Your name]",
      role: "Developer & IT consultant",
      location: "Based in [City, Country] — available remote or on-site.",
      lead: "A hybrid profile: design, code, security and networking, in one place.",
      p1: "I design and build complete systems — from a polished interface down to the infrastructure that runs it securely. This dual focus avoids the classic blind spots between design, dev and security teams.",
      p2: "[Add 2–3 sentences here about your background, certifications, or specialty.]",
      skills: ["Flutter", "React", "FastAPI", "Node.js", "PostgreSQL", "Docker", "Linux", "Network security", "UI/UX"],
    },
    contact: {
      eyebrow: "CONTACT",
      title: "Let's talk about your project.",
      lede: "Describe what you need — design, development, security or networking — and you'll hear back within 48h.",
      nameLabel: "Name",
      serviceLabel: "Service type",
      servicePh: "Design, development, cybersecurity, networking…",
      messageLabel: "Message",
      send: "Send",
    },
    footer: {
      copy: "© 2026 [Your name]. All rights reserved.",
      credit: "Designed & built by [Your name]",
    },
  },
};

const NAV_ITEMS = [
  { key: "services", href: "#services" },
  { key: "process", href: "#process" },
  { key: "projects", href: "#projects" },
  { key: "about", href: "#about" },
  { key: "contact", href: "#contact" },
];

function NetworkDiagram({ nodes }) {
  return (
    <div className="relative rounded-3xl border border-slate-800 bg-slate-900/60 p-5 aspect-square">
      <span className="absolute left-6 top-5 font-mono text-[11px] tracking-wide text-slate-400">
        {nodes.diagramLabel}
      </span>
      <svg viewBox="0 0 340 340" className="h-full w-full" aria-hidden="true">
        <g className="[&>path]:stroke-slate-700 [&>path]:fill-none [&>path]:stroke-[1.4]">
          <path className="net-flow" d="M170,170 L170,60" strokeDasharray="5 6" />
          <path className="net-flow" d="M170,170 L280,110" strokeDasharray="5 6" />
          <path className="net-flow" d="M170,170 L280,235" strokeDasharray="5 6" />
          <path className="net-flow" d="M170,170 L170,290" strokeDasharray="5 6" />
          <path className="net-flow" d="M170,170 L60,220" strokeDasharray="5 6" />
        </g>
        <g className="[&>circle]:fill-slate-800 [&>circle]:stroke-slate-600 [&>text]:fill-slate-400 [&>text]:font-mono [&>text]:text-[10.5px]">
          <circle cx="170" cy="60" r="30" />
          <text x="170" y="64" textAnchor="middle">{nodes.design}</text>
          <circle cx="280" cy="110" r="30" />
          <text x="280" y="114" textAnchor="middle">{nodes.dev}</text>
          <circle cx="280" cy="235" r="30" />
          <text x="280" y="239" textAnchor="middle">{nodes.cyber}</text>
          <circle cx="170" cy="290" r="30" />
          <text x="170" y="294" textAnchor="middle">{nodes.network}</text>
          <circle cx="60" cy="220" r="30" />
          <text x="60" y="224" textAnchor="middle">{nodes.other}</text>
        </g>
        <g>
          <circle cx="170" cy="170" r="42" fill="none" stroke="#FBBF24" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="170" cy="170" r="30" fill="#FBBF24" />
          <text x="170" y="174" textAnchor="middle" className="fill-slate-950 font-mono text-[10.5px] font-semibold">
            {nodes.hub}
          </text>
        </g>
      </svg>
    </div>
  );
}

function Bone({ className = "" }) {
  return <div className={`animate-pulse rounded-md bg-slate-800 ${className}`} />;
}

function PortfolioSkeleton() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <div className="border-b border-slate-800 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Bone className="h-5 w-32" />
          <div className="hidden gap-8 md:flex">
            <Bone className="h-4 w-14" />
            <Bone className="h-4 w-14" />
            <Bone className="h-4 w-14" />
            <Bone className="h-4 w-14" />
            <Bone className="h-4 w-14" />
          </div>
          <div className="flex items-center gap-4">
            <Bone className="h-7 w-16 rounded-full" />
            <Bone className="hidden h-9 w-28 rounded-lg sm:block" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <div className="grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Bone className="mb-5 h-4 w-64" />
            <Bone className="mb-3 h-10 w-full max-w-md" />
            <Bone className="mb-8 h-10 w-3/4 max-w-sm" />
            <Bone className="mb-2 h-4 w-full max-w-sm" />
            <Bone className="mb-8 h-4 w-2/3 max-w-xs" />
            <div className="flex gap-3">
              <Bone className="h-11 w-40 rounded-lg" />
              <Bone className="h-11 w-36 rounded-lg" />
            </div>
            <div className="mt-11 flex gap-7">
              <Bone className="h-10 w-20" />
              <Bone className="h-10 w-24" />
              <Bone className="h-10 w-20" />
            </div>
          </div>
          <Bone className="aspect-square w-full rounded-3xl" />
        </div>

        {/* Services */}
        <div className="py-16 md:py-24">
          <div className="mb-10 flex items-end justify-between border-b border-slate-800 pb-7">
            <Bone className="h-8 w-64" />
            <Bone className="hidden h-4 w-48 sm:block" />
          </div>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-800 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-slate-900/40 p-8">
                <Bone className="mb-5 h-11 w-11 rounded-xl" />
                <Bone className="mb-3 h-5 w-2/3" />
                <Bone className="mb-1.5 h-3.5 w-full" />
                <Bone className="mb-5 h-3.5 w-4/5" />
                <Bone className="mb-2 h-3 w-full" />
                <Bone className="mb-2 h-3 w-5/6" />
                <Bone className="h-3 w-3/4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("fr");
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const t = translations[lang];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <PortfolioSkeleton />;

  return (
    <div className="fade-in min-h-screen bg-slate-950 text-slate-100 antialiased">
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .fade-in { animation: fadeIn 0.5s ease; }
        @keyframes netDash { to { stroke-dashoffset: -33; } }
        .net-flow { animation: netDash 2.6s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .net-flow { animation: none; }
        }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-mono text-sm font-semibold">
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.7)]" />
            N.SYSTEMS
            <span className="font-normal text-slate-400">· studio IT</span>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-sm text-slate-400 transition-colors hover:text-slate-100"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center rounded-full border border-slate-700 p-0.5 font-mono text-xs">
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === "fr" ? "bg-amber-400 font-semibold text-slate-950" : "text-slate-400"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === "en" ? "bg-amber-400 font-semibold text-slate-950" : "text-slate-400"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#contact"
              className="hidden rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 sm:inline-block"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="p-1 text-slate-100 md:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-slate-800 px-6 py-6 md:hidden">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-lg font-semibold"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="mb-5 flex items-center gap-2 font-mono text-xs text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
              {t.hero.status}
            </div>
            <h1 className="mb-5 max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {t.hero.title1} <span className="text-amber-400">{t.hero.title2}</span>
            </h1>
            <p className="mb-8 max-w-md text-slate-400">{t.hero.lede}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#services"
                className="rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold transition-colors hover:border-cyan-300 hover:bg-cyan-300/5"
              >
                {t.hero.ctaGhost}
              </a>
            </div>
            <div className="mt-11 flex flex-wrap gap-7 font-mono text-xs text-slate-400">
              {t.hero.meta.map((m) => (
                <div key={m.small}>
                  <div className="text-xl font-semibold text-slate-100">{m.big}</div>
                  {m.small}
                </div>
              ))}
            </div>
          </div>

          <NetworkDiagram nodes={t.hero.nodes} />
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-20 py-16 md:py-24">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-800 pb-7 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                {t.services.eyebrow}
              </div>
              <h2 className="text-3xl font-semibold sm:text-4xl">{t.services.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-slate-400">{t.services.lede}</p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-slate-800 overflow-hidden rounded-2xl border border-slate-800 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-3">
            {t.services.items.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="bg-slate-900/40 p-8 transition-colors hover:bg-slate-900/70">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10">
                    <Icon size={21} className="text-amber-400" strokeWidth={1.6} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                  <p className="mb-4 text-sm text-slate-400">{service.desc}</p>
                  <ul className="flex flex-col gap-2">
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <Check size={14} className="mt-0.5 flex-shrink-0 text-cyan-300" strokeWidth={2.5} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-20 py-16 md:py-24">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-800 pb-7 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                {t.process.eyebrow}
              </div>
              <h2 className="text-3xl font-semibold sm:text-4xl">{t.process.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-slate-400">{t.process.lede}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step) => (
              <div key={step.num} className="border-t-2 border-slate-700 pt-5">
                <span className="mb-3 block font-mono text-sm text-amber-400">{step.num}</span>
                <h3 className="mb-2 font-semibold">{step.title}</h3>
                <p className="text-sm text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 py-16 md:py-24">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-800 pb-7 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                {t.projects.eyebrow}
              </div>
              <h2 className="text-3xl font-semibold sm:text-4xl">{t.projects.title}</h2>
            </div>
            <p className="max-w-sm text-sm text-slate-400">{t.projects.lede}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/40 p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                {t.projects.featured.tags.map((tag) => (
                  <span key={tag} className="rounded-md border border-cyan-300/30 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mb-3 text-xl font-semibold">{t.projects.featured.title}</h3>
              <p className="mb-5 max-w-xl text-sm text-slate-400">{t.projects.featured.desc}</p>
              <div className="mt-auto flex flex-wrap gap-6 border-t border-slate-800 pt-4">
                {t.projects.featured.roles.map((r) => (
                  <div key={r.label} className="font-mono text-[11px] text-slate-400">
                    <div className="font-sans text-sm font-semibold text-slate-100">{r.label}</div>
                    {r.value}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start justify-center rounded-2xl border border-dashed border-slate-700 p-8">
              <h3 className="text-base font-semibold text-slate-400">{t.projects.soonTitle}</h3>
              <p className="mt-2 text-sm text-slate-400">{t.projects.soonDesc}</p>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-7">
              <div className="mb-4 h-14 w-14 rounded-xl bg-gradient-to-br from-amber-400 to-cyan-300" />
              <h3 className="text-lg font-semibold">{t.about.name}</h3>
              <div className="mb-4 font-mono text-xs text-slate-400">{t.about.role}</div>
              <p className="text-sm text-slate-400">{t.about.location}</p>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                {t.about.eyebrow}
              </div>
              <p className="mb-5 max-w-xl text-lg text-slate-100">{t.about.lead}</p>
              <p className="mb-4 max-w-xl text-sm text-slate-400">{t.about.p1}</p>
              <p className="mb-6 max-w-xl text-sm text-slate-400">{t.about.p2}</p>
              <div className="flex flex-wrap gap-2">
                {t.about.skills.map((skill) => (
                  <span key={skill} className="rounded-lg border border-slate-700 px-3 py-1.5 font-mono text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 my-8 rounded-3xl bg-slate-900/60 px-6 py-14 sm:px-12 md:my-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                {t.contact.eyebrow}
              </div>
              <h2 className="mb-4 max-w-xs text-3xl font-semibold sm:text-4xl">{t.contact.title}</h2>
              <p className="mb-7 max-w-sm text-sm text-slate-400">{t.contact.lede}</p>

              <div className="mb-3 flex items-center gap-3 text-sm">
                <Mail size={16} className="text-amber-400" strokeWidth={1.8} />
                <a href="mailto:contact@votredomaine.com" className="hover:text-cyan-300">
                  contact@votredomaine.com
                </a>
              </div>
              <div className="mb-6 flex items-center gap-3 text-sm">
                <Phone size={16} className="text-amber-400" strokeWidth={1.8} />
                <a href="tel:+000000000" className="hover:text-cyan-300">
                  + [votre numéro]
                </a>
              </div>

              <div className="flex gap-4 text-slate-400">
                <a href="#" aria-label="LinkedIn" className="hover:text-cyan-300">
                  <LinkedinIcon width={18} height={18} />
                </a>
                <a href="#" aria-label="GitHub" className="hover:text-cyan-300">
                  <GithubIcon width={18} height={18} />
                </a>
              </div>
            </div>

            <form
              action="mailto:contact@votredomaine.com"
              method="post"
              encType="text/plain"
              className="flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] text-slate-400">{t.contact.nameLabel}</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-3 text-sm outline-none focus:border-cyan-300"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] text-slate-400">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-3 text-sm outline-none focus:border-cyan-300"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] text-slate-400">{t.contact.serviceLabel}</label>
                <input
                  type="text"
                  name="service"
                  placeholder={t.contact.servicePh}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-3 text-sm outline-none focus:border-cyan-300"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] text-slate-400">{t.contact.messageLabel}</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-3 text-sm outline-none focus:border-cyan-300"
                />
              </div>
              <button
                type="submit"
                className="mt-1 self-start rounded-lg bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
              >
                {t.contact.send}
              </button>
            </form>
          </div>
        </section>

        <footer className="py-10">
          <div className="flex flex-col gap-3 border-t border-slate-800 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <span>{t.footer.copy}</span>
            <span>{t.footer.credit}</span>
          </div>
        </footer>
      </main>
    </div>
  );
}