// src/config.ts
export interface FeaturedProject {
  title: string;
  description: string;
  /** File name in src/assets/projects/ (e.g. "blog.jpg"). */
  image?: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  /** Route slug of the project subpage (see src/i18n/projects.ts); when set, the card links there. */
  slug?: string;
}

export const config = {
  // Podstawowe info
  name: "Filip Misiak",
  username: "misiakfilip",
  title: {
    pl: "Software & Systems Engineer",
    en: "Software & Systems Engineer"
  },

  bio: {
    pl: "Tworzę oprogramowanie i infrastrukturę, na której działa: od kodu po serwery i sieć.",
    en: "I build software and the infrastructure it runs on, from code to servers and networks."
  },
  
  // Social links
  social: {
    github: "https://github.com/misiakfilip",
    linkedin: "https://linkedin.com/in/filip-misiak-031090281",
    email: "filip.misiak11@gmail.com",
  },
  
  // "Pinned" repositories on the home page: a curated list of repo names, fetched live from the
  // public REST API together with the rest of the repos (no token needed, nothing secret in the
  // client). The GitHub "pinned" list itself is only exposed by the GraphQL API, which requires
  // an auth token that must not ship in client code, so the list is maintained here instead.
  // Names that do not exist (or are forks of other people's projects) are simply skipped.
  // TODO(owner): potwierdź, które repozytoria mają być wyróżnione.
  pinnedRepos: ["recipe", "impostor-demo"],

  // CV
  cvUrl: "/downloads/Filip_Misiak_CV_ENG.pdf" as string | undefined,

  // Skills, grouped
  skills: {
    pl: [
      {
        group: 'Programowanie',
        items: ['Python', 'TypeScript', 'C#', 'C++', 'PowerShell', 'Bash', 'Node.js', 'NestJS', 'FastAPI', 'REST', 'GraphQL', 'Next.js', 'React', 'Astro', 'TanStack', 'Tailwind CSS', 'Vendure', 'Meilisearch', 'HTML5', 'CSS3', '.NET', 'Unity', 'Unreal Engine'],
      },
      {
        group: 'Bazy danych',
        items: ['SQL', 'PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'SQLite', 'Redis', 'ChromaDB', 'Neo4j'],
      },
      {
        group: 'DevOps',
        items: ['Git', 'Docker', 'GitHub Actions (CI/CD)', 'Cloudflare (Workers, DNS)', 'nginx', 'Caddy', 'GlitchTip', 'Hatchet'],
      },
      {
        group: 'Administracja',
        items: ['Windows Server', 'Active Directory', 'Linux', 'Microsoft 365', 'SharePoint', 'ERPNext', 'Hyper-V', 'VMware', 'VirtualBox'],
      },
      {
        group: 'Sieci i bezpieczeństwo',
        items: ['TCP/IP', 'DNS', 'DHCP', 'VLAN', 'VPN', 'Wi-Fi', 'Konfiguracja routerów i przełączników', 'Firewall', 'SSH', 'Certyfikaty SSL/TLS', 'Szyfrowane kopie zapasowe'],
      },
      {
        group: 'Sprzęt i wsparcie',
        items: ['Diagnostyka', 'Naprawa', 'Składanie i modernizacja komputerów', 'Instalacja systemów', 'Helpdesk', 'Zdalna pomoc (TeamViewer)'],
      },
      {
        group: 'Języki obce',
        items: ['Polski (ojczysty)', 'Angielski (C1)', 'Niemiecki (A1)', 'Hiszpański (A1)'],
      },
    ],
    en: [
      {
        group: 'Programming',
        items: ['Python', 'TypeScript', 'C#', 'C++', 'PowerShell', 'Bash', 'Node.js', 'NestJS', 'FastAPI', 'REST', 'GraphQL', 'Next.js', 'React', 'Astro', 'TanStack', 'Tailwind CSS', 'Vendure', 'Meilisearch', 'HTML5', 'CSS3', '.NET', 'Unity', 'Unreal Engine'],
      },
      {
        group: 'Databases',
        items: ['SQL', 'PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'SQLite', 'Redis', 'ChromaDB', 'Neo4j'],
      },
      {
        group: 'DevOps',
        items: ['Git', 'Docker', 'GitHub Actions (CI/CD)', 'Cloudflare (Workers, DNS)', 'nginx', 'Caddy', 'GlitchTip', 'Hatchet'],
      },
      {
        group: 'Administration',
        items: ['Windows Server', 'Active Directory', 'Linux', 'Microsoft 365', 'SharePoint', 'ERPNext', 'Hyper-V', 'VMware', 'VirtualBox'],
      },
      {
        group: 'Networking and security',
        items: ['TCP/IP', 'DNS', 'DHCP', 'VLAN', 'VPN', 'Wi-Fi', 'Router and switch configuration', 'Firewall', 'SSH', 'SSL/TLS certificates', 'Encrypted backups'],
      },
      {
        group: 'Hardware and support',
        items: ['Diagnostics', 'Repair', 'PC assembly and upgrades', 'OS installation', 'Helpdesk', 'Remote support (TeamViewer)'],
      },
      {
        group: 'Languages',
        items: ['Polish (native)', 'English (C1)', 'German (A1)', 'Spanish (A1)'],
      },
    ],
  },
  
// Timeline doświadczenia
experience: {
  pl: [
    {
      period: "Wrzesień 2019 – Październik 2019",
      title: "Praktykant serwisu sprzętu komputerowego",
      company: "Comtrade, Bielsko-Biała",
      description: "Miesięczna praktyka jako serwisant sprzętu komputerowego. Diagnozowanie usterek, modernizacja podzespołów oraz wsparcie techniczne dla klientów.",
      technologies: ["Hardware", "Serwis IT", "Diagnostyka"]
    },
    {
      period: "Sierpień 2023 – Wrzesień 2023",
      title: "Informatyk praktykant",
      company: "TIM S.A., Bielsko-Biała",
      description: "Dwumiesięczne praktyki polegające na budowaniu aplikacji biznesowych z wykorzystaniem Power Apps. Automatyzacja procesów i integracja z usługami Microsoft.",
      technologies: ["Power Apps", "Microsoft 365", "Power Automate"]
    },
    {
      period: "Luty 2024 – Czerwiec 2024",
      title: "Programista praktykant",
      company: "Albus IT, Bielsko-Biała",
      description: "Czteromiesięczna praktyka przy wdrożeniach systemu ERP (enova365): pomoc przy migracji danych, konfiguracji systemu, integracji modułów oraz testowaniu procesów biznesowych.",
      technologies: ["enova365", "ERP", "Migracja danych", "Integracje systemowe"]
    },
    {
      period: "Marzec 2026 – Lipiec 2026",
      title: "Programista praktykant",
      company: "Ozy Automation, Bielsko-Biała",
    }
  ],
  en: [
    {
      period: "September 2019 – October 2019",
      title: "Computer Hardware Service Intern",
      company: "Comtrade, Bielsko-Biała",
      description: "One-month internship involving computer hardware servicing, troubleshooting, component upgrades and providing technical support to customers.",
      technologies: ["Hardware", "IT Service", "Diagnostics"]
    },
    {
      period: "August 2023 – September 2023",
      title: "IT Intern",
      company: "TIM S.A., Bielsko-Biała",
      description: "Two-month internship focused on building business applications using Power Apps. Process automation and integration with Microsoft services.",
      technologies: ["Power Apps", "Microsoft 365", "Power Automate"]
    },
    {
      period: "February 2024 – June 2024",
      title: "Programming Intern",
      company: "Albus IT, Bielsko-Biała",
      description: "Four-month internship supporting the implementation of the enova365 ERP system. Responsibilities included assisting with data migration, system configuration, module integration and testing business processes.",
      technologies: ["enova365", "ERP", "Data Migration", "System Integrations"]
    },
    {
      period: "March 2026 – July 2026",
      title: "Programming Intern",
      company: "Ozy Automation, Bielsko-Biała",
    }
  ]
},
  // Wykształcenie
education: {
  pl: [
    {
      title: "Technik informatyk, EE.08 (systemy komputerowe i sieci), EE.09 (strony WWW i bazy danych)",
      school: "Zespół Szkół Elektronicznych Elektrycznych i Mechanicznych w Bielsku-Białej im. Jędrzeja Śniadeckiego",
      website: "https://zseeim.edu.pl/",
      period: "2017 – 2021",
    },
    {
      title: "Informatyka, studia licencjackie, specjalność: Tworzenie Gier i Aplikacji Mobilnych",
      school: "Uniwersytet Ekonomiczny w Katowicach",
      website: "https://www.ue.katowice.pl/",
      period: "2021 – 2024",
    },
    {
      title: "Informatyka, studia magisterskie, specjalność: Analiza Danych",
      school: "Uniwersytet Ekonomiczny w Katowicach",
      website: "https://www.ue.katowice.pl/",
      period: "2024 – 2026",
    }
  ],
  en: [
    {
      title: "IT Technician, EE.08 (computer systems and networks), EE.09 (websites and databases)",
      school: "Zespół Szkół Elektronicznych Elektrycznych i Mechanicznych w Bielsku-Białej im. Jędrzeja Śniadeckiego",
      website: "https://zseeim.edu.pl/",
      period: "2017 – 2021",
    },
    {
      title: "Computer Science, bachelor's degree, specialization: Game and Mobile App Development",
      school: "University of Economics in Katowice",
      website: "https://www.ue.katowice.pl/",
      period: "2021 – 2024",
    },
    {
      title: "Computer Science, master's degree, specialization: Data Analysis",
      school: "University of Economics in Katowice",
      website: "https://www.ue.katowice.pl/",
      period: "2024 – 2026",
    }
  ]
},
  
  // Featured Projects (spoza GitHub lub highlight z GitHub)
  featuredProjects: {
    pl: <FeaturedProject[]>[
      {
        title: "Blog Najlepszy muzyczny adres",
        description: "Blog muzyczny stworzony z wykorzystaniem Payload CMS.",
        image: "blog.jpg",
        technologies: ["React", "Node.js", "TypeScript", "Payload CMS"],
        demoUrl: "https://payload-website-starter-one-rust.vercel.app/posts",
      },
      {
        title: "Retro Brick Breaker",
        description: "Gra stworzona w Unity wzorująca się na klasycznych grach Arcade.",
        image: "retro-brick-breaker.png",
        technologies: ["Unity", "C#"],
        demoUrl: "https://play.unity.com/api/v1/games/game/c479b58a-bbc7-447c-93bb-204a03f6cecc/build/latest/frame",
        githubUrl: "https://github.com/misiakfilip/retro-brick-breaker",
        slug: "brick-breaker",
      },
      {
        title: "Arct",
        description: "Narracyjna gra dokumentalna stworzona w Unreal Engine 5, skupiona na interaktywnej opowieści i immersji. Projekt bada połączenie narracji dokumentalnej z mechanikami gier.",
        image: "arct.svg",
        technologies: ["Unreal Engine 5", "Blueprints", "C++"],
        slug: "Arct",
      },
      {
        title: "Skarbnik: Duch kopalni",
        description: "Survival horror osadzony w polskiej kopalni, inspirowany słowiańską mitologią. Gra kładzie nacisk na atmosferę, narrację środowiskową i psychologiczny horror.",
        image: "skarbnik.jpg",
        technologies: ["Unity", "C#"],
        slug: "skarbnik",
      },
      {
        title: "Impostor",
        description: "Imprezowa gra mobilna stworzona w React Native, przeznaczona do wspólnej zabawy w grupie. Projekt skupia się na prostych zasadach, szybkiej rozgrywce i interakcji między graczami.",
        image: "impostor.png",
        technologies: ["React Native", "JavaScript"],
        demoUrl: "https://github.com/misiakfilip/impostor-demo/releases/download/v1.0.0/impostor.apk",
      },
      {
        title: "recipE",
        description: "Aplikacja mobilna do zapisywania i zarządzania przepisami kulinarnymi. Umożliwia organizację, edycję i szybki dostęp do własnej bazy przepisów.",
        image: "recipe.png",
        technologies: [".NET MAUI", "C#"],
        githubUrl: "https://github.com/misiakfilip/recipe",
      }

    ],
    en: <FeaturedProject[]>[
      {
        title: "Music Blog",
        description: "A music blog created using Payload CMS.",
        image: "blog.jpg",
        technologies: ["React", "Node.js", "TypeScript", "Payload CMS"],
        demoUrl: "https://payload-website-starter-one-rust.vercel.app/posts",
      },
      {
        title: "Retro Brick Breaker",
        description: "A Unity game inspired by the classic arcade games.",
        image: "retro-brick-breaker.png",
        technologies: ["Unity", "C#"],
        githubUrl: "https://github.com/misiakfilip/retro-brick-breaker",
        slug: "brick-breaker",
      },
      {
        title: "Arct",
        description: "A narrative documentary game developed in Unreal Engine 5, focused on interactive storytelling and immersion. The project explores documentary-driven game design.",
        image: "arct.svg",
        technologies: ["Unreal Engine 5", "Blueprints", "C++"],
        slug: "Arct",
      },
      {
        title: "Skarbnik: Spirit of the Mine",
        description: "A survival horror set in a Polish coal mine, inspired by Slavic mythology. The game focuses on atmosphere, environmental storytelling, and psychological horror.",
        image: "skarbnik.jpg",
        technologies: ["Unity", "C#"],
        slug: "skarbnik",
      },
      {
        title: "Impostor",
        description: "A party mobile game developed in React Native, designed for group play. The project focuses on simple rules, fast-paced gameplay, and player interaction.",
        image: "impostor.png",
        technologies: ["React Native", "JavaScript"],
        demoUrl: "https://github.com/misiakfilip/impostor-demo/releases/download/v1.0.0/impostor.apk",
      },
      {
        title: "recipE",
        description: "A mobile application for storing and managing cooking recipes. It allows users to organize, edit, and quickly access their personal recipe collection.",
        image: "recipe.png",
        technologies: [".NET MAUI", "C#"],
        githubUrl: "https://github.com/misiakfilip/recipe",
      }

    ]
  }
};

export type Config = typeof config;