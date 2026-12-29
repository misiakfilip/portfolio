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
  cvUrl: "/downloads/Filip_Misiak_CV.pdf" as string | undefined,

  // Skills, grouped
  skills: {
    pl: [
      {
        group: 'Programowanie',
        items: ['Python', 'TypeScript', 'SQL', 'C#', 'C++', 'PowerShell', 'Bash', 'Node.js', 'REST', 'GraphQL'],
      },
      {
        group: 'Bazy danych',
        items: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'SQLite', 'Redis', 'ChromaDB', 'Neo4j'],
      },
      {
        group: 'DevOps',
        items: ['Git', 'Docker', 'CI/CD', 'Cloudflare', 'Caddy', 'GlitchTip', 'Hatchet'],
      },
      {
        group: 'Administracja',
        items: ['Windows Server', 'Active Directory', 'Linux', 'Proxmox', 'Hyper-V', 'VMware', 'M365', 'ERPNext', 'SAP'],
      },
      {
        group: 'Sieć',
        items: ['TCP/IP', 'DNS', 'DHCP', 'VLAN', 'VPN', 'MikroTik', 'Firewall', 'SSH', 'SSL/TLS'],
      },
      {
        group: 'Sprzęt i wsparcie',
        items: ['Diagnostyka i naprawa komputerów', 'Instalacja systemów', 'Helpdesk', 'TeamViewer'],
      },
      {
        group: 'Języki obce',
        items: ['Polski (ojczysty)', 'Angielski (C1)', 'Niemiecki (A1)', 'Hiszpański (A1)'],
      },
    ],
    en: [
      {
        group: 'Programming',
        items: ['Python', 'TypeScript', 'SQL', 'C#', 'C++', 'PowerShell', 'Bash', 'Node.js', 'REST', 'GraphQL'],
      },
      {
        group: 'Databases',
        items: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'SQLite', 'Redis', 'ChromaDB', 'Neo4j'],
      },
      {
        group: 'DevOps',
        items: ['Git', 'Docker', 'CI/CD', 'Cloudflare', 'Caddy', 'GlitchTip', 'Hatchet'],
      },
      {
        group: 'Administration',
        items: ['Windows Server', 'Active Directory', 'Linux', 'Proxmox', 'Hyper-V', 'VMware', 'M365', 'ERPNext', 'SAP'],
      },
      {
        group: 'Networking',
        items: ['TCP/IP', 'DNS', 'DHCP', 'VLAN', 'VPN', 'MikroTik', 'Firewall', 'SSH', 'SSL/TLS'],
      },
      {
        group: 'Hardware and support',
        items: ['Computer diagnostics and repair', 'OS installation', 'Helpdesk', 'TeamViewer'],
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
      title: "Praktykant – serwis sprzętu komputerowego",
      company: "Comtrade, Bielsko-Biała",
      description: "Naprawa, czyszczenie i konserwacja sprzętu komputerowego.",
      technologies: ["Naprawa", "Konserwacja sprzętu"]
    },
    {
      period: "Sierpień 2023 – Wrzesień 2023",
      title: "Praktykant – informatyk",
      company: "TIM S.A., Bielsko-Biała",
      description: "Pomoc w obsłudze środowiska Microsoft 365. Wsparcie techniczne użytkowników i inwentaryzacja sprzętu.",
      technologies: ["Microsoft 365", "SharePoint", "Power Automate", "Power Apps"]
    },
    {
      period: "Luty 2024 – Czerwiec 2024",
      title: "Praktykant – informatyk",
      company: "Albus IT, Bielsko-Biała",
      description: "Wsparcie techniczne użytkowników końcowych. Utrzymanie stanowisk i środowisk roboczych.",
      technologies: ["Wsparcie techniczne", "Utrzymanie stanowisk"]
    },
    {
      period: "Marzec 2026 – Lipiec 2026",
      title: "Praktykant – programista",
      company: "Ozy Automation, Bielsko-Biała",
      description: "Aplikacja we Flutterze na tablety do sterowania maszyną PLC przez FastAPI. Budowa strony wizytówkowej firmy w Astro.",
      technologies: ["Flutter", "FastAPI", "PLC", "Astro"]
    }
  ],
  en: [
    {
      period: "September 2019 – October 2019",
      title: "Computer Hardware Service Intern",
      company: "Comtrade, Bielsko-Biała",
      description: "Repair, cleaning and maintenance of computer hardware.",
      technologies: ["Repair", "Hardware maintenance"]
    },
    {
      period: "August 2023 – September 2023",
      title: "IT Intern",
      company: "TIM S.A., Bielsko-Biała",
      description: "Helped run the Microsoft 365 environment. Technical support for users and hardware inventory.",
      technologies: ["Microsoft 365", "SharePoint", "Power Automate", "Power Apps"]
    },
    {
      period: "February 2024 – June 2024",
      title: "IT Intern",
      company: "Albus IT, Bielsko-Biała",
      description: "Technical support for end users. Maintenance of workstations and working environments.",
      technologies: ["Technical support", "Workstation maintenance"]
    },
    {
      period: "March 2026 – July 2026",
      title: "Programming Intern",
      company: "Ozy Automation, Bielsko-Biała",
      description: "A Flutter tablet app that controls a PLC machine through FastAPI. Built the company website in Astro.",
      technologies: ["Flutter", "FastAPI", "PLC", "Astro"]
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
        title: "Arkto",
        description: "Platforma e-commerce (backend Vendure z autorskimi wtyczkami) zintegrowana z ERPNext przez Hatchet. CI/CD w GitHub Actions, monitoring błędów i szyfrowane kopie zapasowe.",
        technologies: ["TypeScript", "Python", "Vendure", "GraphQL", "React", "PostgreSQL", "Hatchet", "ERPNext", "Docker"],
      },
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
        title: "Arct & SentientNPC",
        description: "Gra dokumentalna z dialogami opartymi na AI: wtyczka C++ do Unreal Engine 5 i middleware FastAPI (Llama 3), pamięć postaci w ChromaDB i Neo4j.",
        image: "arct.svg",
        technologies: ["Unreal Engine 5", "C++", "Python", "FastAPI", "LLM", "RAG", "Neo4j", "Docker"],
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
        title: "Arkto",
        description: "An e-commerce platform (Vendure backend with custom plugins) integrated with ERPNext through Hatchet. CI/CD in GitHub Actions, error monitoring and encrypted backups.",
        technologies: ["TypeScript", "Python", "Vendure", "GraphQL", "React", "PostgreSQL", "Hatchet", "ERPNext", "Docker"],
      },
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
        title: "Arct & SentientNPC",
        description: "A documentary game with AI-driven dialogue: a C++ plugin for Unreal Engine 5 and FastAPI middleware (Llama 3), character memory in ChromaDB and Neo4j.",
        image: "arct.svg",
        technologies: ["Unreal Engine 5", "C++", "Python", "FastAPI", "LLM", "RAG", "Neo4j", "Docker"],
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