import type { Messages } from "./en";

export const ro: Messages = {
  meta: {
    title: "Arnold Galaczi – Dezvoltator Laravel și React",
    description:
      "Arnold Galaczi, dezvoltator full stack: magazine online, aplicații web și sisteme pentru firme, construite cu Laravel și React. În română, maghiară și engleză.",
    pages: {
      about: {
        title: "Despre mine – Arnold Galaczi, dezvoltator Laravel și React",
        description:
          "Sunt dezvoltator full stack și construiesc magazine online, aplicații web și sisteme pentru firme cu Laravel și React / Next.js. Experiență, tehnologii și competențe.",
      },
      projects: {
        title: "Proiecte – Arnold Galaczi",
        description:
          "Magazine online, aplicații web și sisteme pentru firme la care am lucrat ca dezvoltator: proiecte personale și de firmă, cu Laravel, React și Next.js.",
      },
      contact: {
        title: "Contact – Arnold Galaczi",
        description:
          "Aveți o idee de proiect? Trimiteți-mi un mesaj – de obicei răspund în 24 de ore, în română, maghiară sau engleză.",
      },
    },
  },
  nav: {
    home: "Acasă",
    about: "Despre mine",
    services: "Servicii",
    projects: "Proiecte",
    skills: "Competențe",
    contact: "Contact",
  },
  navAria: {
    main: "Navigare principală",
    logo: "Mergeți la pagina principală",
    openMenu: "Deschideți meniul",
    closeMenu: "Închideți meniul",
    navigate: "Mergeți la secțiunea {{section}}",
  },
  lang: {
    hu: "Magyar",
    en: "English",
    ro: "Română",
    switch: "Limbă",
  },
  hero: {
    role: "DEZVOLTATOR FULL STACK",
    desc: {
      pre: "Dezvoltator ",
      highlight: "Laravel",
      mid: " și ",
      design: "React",
      and: ". Construiesc magazine online, aplicații web și sisteme interne pentru firme – ",
      technology: "în română, maghiară și engleză.",
    },
    ctaProjects: "PROIECTE",
    ctaContact: "SCRIEȚI-MI",
    ctaResume: "CV",
    ariaResume: "Deschideți CV-ul (PDF)",
    scroll: "Derulați",
  },
  about: {
    kicker: "// Despre mine",
    title: "DEZVOLTATOR ",
    titleAccent: "FULL STACK",
    p1: "Sunt dezvoltator full stack și lucrez în principal cu ",
    p1a: "Laravel",
    p1b: " și ",
    p1c: "React / Next.js",
    p1d: ". Dezvolt magazine online, aplicații web și sisteme interne pentru firme, ",
    p1e: "de la backend până la interfața cu utilizatorul",
    p1f: ".",
    p2: "Pun accent pe cod curat, ușor de întreținut, și pe o experiență bună pentru utilizatori.",
    years: "5+ ANI",
    experience: "Experiență",
    photoAlt: "Portretul lui Arnold Galaczi",
    more: "Mai multe",
    highlights: {
      cleanCode: { title: "Cod curat", desc: "Soluții ușor de întreținut și scalabile" },
      modernDesign: { title: "Design modern", desc: "Interfețe aerisite și clare" },
      innovation: { title: "Inovație", desc: "Explorez tehnologii noi" },
      performance: { title: "Performanță", desc: "Rapid și eficient" },
    },
  },
  projects: {
    kicker: "// Portofoliu",
    title: "PROIECTE ",
    titleAccent: "RECOMANDATE",
    subtitle:
      "Proiecte personale și proiecte de firmă la care am lucrat ca dezvoltator.",
    types: {
      own: "PERSONAL",
      company: "FIRMĂ",
    },
    roles: {
      own: "Concepție și dezvoltare",
      company: "Dezvoltator în echipă",
    },
    live: "Site live",
    privatePlatform: "Platformă de cercetare privată",
    smallerTitle: "Proiecte mai mici",
    all: "Toate proiectele",
    code: "Cod sursă",
    screenshotAlt: "Captură de ecran: {{title}}",
    items: {
      weather: {
        title: "Aplicație meteo",
        category: "APLICAȚIE WEB",
        description:
          "Aplicație meteo în React care afișează vremea curentă pentru o locație, folosind API-ul OpenWeatherMap.",
      },
      todo: {
        title: "Listă de sarcini",
        category: "APLICAȚIE WEB",
        description: "Listă de sarcini: adăugare, editare și ștergere.",
      },
      movie: {
        title: "Aplicație de filme",
        category: "APLICAȚIE WEB",
        description:
          "Aplicație pentru răsfoirea și căutarea filmelor, cu informații detaliate.",
      },
      quizGenerator: {
        title: "Generator de quizuri cu AI",
        category: "FULL STACK",
        description:
          "Generator de quizuri bazat pe AI, care creează quizuri personalizate pe orice temă cu ajutorul API-ului Anthropic, cu stocare în MongoDB și frontend complet în React.",
      },
      harryPotter: {
        title: "Quiz Harry Potter",
        category: "FULL STACK",
        description:
          "Quiz interactiv Harry Potter, cu arhitectură client–server.",
      },
      meska: {
        title: "Meska",
        category: "FULL STACK",
        description:
          "Am lucrat ca dezvoltator pe platformă: dezvoltare de funcționalități și mentenanță într-un mediu PHP / React.",
      },
      transylvania: {
        title: "Transylvanian Wonders",
        category: "FULL STACK",
        description:
          "Rezervări de tururi în Transilvania: rezervări, ghizi și administrarea rezervărilor.",
      },
      programEvenimente: {
        title: "Programe Evenimente",
        category: "APLICAȚIE WEB",
        description:
          "Platformă de evenimente din România: concerte, teatru, festivaluri și activități pentru familie, filtrate după oraș, categorie și dată, cu interfață în trei limbi (RO/HU/EN) și posibilitatea ca organizatorii să își trimită evenimentele.",
      },
      agrohof: {
        title: "AgroHof",
        category: "MAGAZIN ONLINE",
        description:
          "Dezvoltarea și mentenanța unui magazin online de utilaje agricole: funcționalități noi, remedierea erorilor, componente Livewire.",
      },
      aiResearch: {
        title: "Cercetare AI și psihologie",
        category: "CERCETARE",
        description:
          "Portalul de cercetare ESAS: acordul participanților, chestionar în mai multe etape, gestionarea securizată a datelor și informații pentru participanți.",
      },
      blogSystem: {
        title: "Sistem de blog",
        category: "FULL STACK",
        description:
          "Sistem de blog bazat pe Node.js, cu backend și frontend separate, construit cu tehnologii web moderne.",
      },
      aiHasznalat: {
        title: "Utilizarea AI",
        category: "APLICAȚIE WEB",
        description:
          "Catalog și blog despre instrumente AI – cele mai bune instrumente de inteligență artificială, ghiduri și noutăți, într-un singur loc.",
      },
    },
  },
  skills: {
    kicker: "// Tehnologii",
    title: "COMPETENȚE ȘI ",
    titleAccent: "EXPERTIZĂ",
    subtitle:
      "Tehnologii și framework-uri moderne pentru experiențe digitale de calitate.",
    categories: {
      frontend: "Dezvoltare frontend",
      uiux: "Design UI/UX",
      backend: "Backend și baze de date",
      performance: "Performanță și unelte de build",
      devops: "DevOps și deployment",
      version: "Versionare și colaborare",
    },
  },
  workflow: {
    kicker: "// Colaborare",
    title: "CUM ",
    titleAccent: "LUCREZ",
    steps: {
      consult: { title: "Discuție inițială", desc: "Stabilim împreună nevoile și obiectivele." },
      spec: { title: "Specificații", desc: "Definim sarcinile, termenul și costurile." },
      dev: { title: "Dezvoltare", desc: "Lucrez în pași mici și transparenți, cu actualizări regulate." },
      handover: { title: "Predare și suport", desc: "Și după lansare vă ajut cu remedierea erorilor și dezvoltarea în continuare." },
    },
    aiToolsLabel: "Instrumente AI cu care lucrez",
    info: {
      languages: { label: "Limbi", value: "Maghiară · Română · Engleză" },
      workType: { label: "Mod de lucru", value: "Freelance, part-time sau pe proiect – remote" },
      billing: { label: "Facturare", value: "Facturez prin firmă (Galaxy Informatics SRL)" },
    },
  },
  services: {
    kicker: "// Servicii",
    teaserTitle: "CU CE VĂ POT ",
    teaserTitleAccent: "AJUTA",
    teaserSubtitle:
      "Dezvoltare cu Laravel și React / Next.js – de la proiecte noi până la îmbunătățirea sistemelor existente.",
    details: "Detalii",
    all: "Toate serviciile",
    offeringsTitle: "Ce ofer",
    techTitle: "Tehnologii",
    relatedTitle: "Proiecte relevante",
    faqTitle: "Întrebări frecvente",
    breadcrumbAria: "Fir de navigare",
  },
  contact: {
    kicker: "// Contact",
    title: "SĂ ",
    titleAccent: "DISCUTĂM",
    subtitle:
      "Aveți o idee de proiect sau doriți doar să discutăm? Scrieți-mi și vă răspund în curând.",
    name: "Nume",
    namePh: "Numele dumneavoastră",
    email: "E-mail",
    emailAria: "Trimiteți un e-mail la {{email}}",
    replyTime: "De obicei răspund în 24 de ore.",
    emailPh: "exemplu@email.com",
    message: "Mesaj",
    messagePh: "Povestiți-mi despre proiect...",
    send: "TRIMITEȚI MESAJUL",
    sending: "SE TRIMITE...",
    ariaSending: "Mesajul se trimite",
    ariaSend: "Trimiteți mesajul",
    infoTitle: "DATE DE CONTACT",
    followTitle: "URMĂRIȚI-MĂ",
    locationLabel: "Locație",
    location: "Lunca de Sus, România",
    available: "DISPONIBIL PENTRU PROIECTE",
    availableDesc: "Accept proiecte și colaborări noi",
    toastOk: "Mesajul a fost trimis!",
    toastOkDesc: "Revin cu un răspuns cât mai curând.",
    toastErr: "Mesajul nu a putut fi trimis",
    toastErrDesc: "Încercați din nou mai târziu sau scrieți-mi direct pe e-mail.",
    errDev: "Serverul backend nu rulează. Porniți-l cu: npm run dev:server",
    errInvalid: "Serverul a trimis un răspuns invalid. Încercați din nou mai târziu.",
    errSend: "Mesajul nu a putut fi trimis",
    validation: {
      nameMin: "Numele trebuie să aibă cel puțin 2 caractere",
      nameMax: "Numele poate avea cel mult 50 de caractere",
      namePattern: "Numele poate conține doar litere, spații, puncte, cratime și apostrofuri",
      email: "Introduceți o adresă de e-mail validă",
      emailMin: "Adresa de e-mail trebuie să aibă cel puțin 5 caractere",
      emailMax: "Adresa de e-mail poate avea cel mult 100 de caractere",
      messageMin: "Mesajul trebuie să aibă cel puțin 10 caractere",
      messageMax: "Mesajul poate avea cel mult 1000 de caractere",
    },
  },
  footer: {
    tagline: "Dezvoltare Laravel și React – magazine online, aplicații web, sisteme pentru firme.",
    quick: "LINKURI RAPIDE",
    connect: "CONTACT",
    about: "Despre mine",
    services: "Servicii",
    projects: "Proiecte",
    skills: "Competențe",
    contact: "Contact",
    rights: "© {{year}} Galaczi Arnold · Galaxy Informatics SRL",
    made: "Realizat cu",
    stack: "folosind React și TypeScript",
  },
  notFound: {
    title: "PAGINA NU A FOST GĂSITĂ",
    body:
      "Pagina pe care o căutați nu există sau a fost mutată. Puteți reveni la pagina principală.",
    home: "Pagina principală",
    back: "Înapoi",
    details: "// Detalii eroare",
    route: "Ruta:",
    aria404: "Eroare 404",
    ariaHome: "Înapoi la pagina principală",
    ariaBack: "Înapoi la pagina anterioară",
  },
  errorBoundary: {
    title: "Hopa, ceva n-a mers bine",
    body: "A apărut o eroare neașteptată. Încercați să reîncărcați pagina.",
    retry: "Încercați din nou",
    home: "Pagina principală",
  },
};
