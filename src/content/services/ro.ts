import type { ServicesContent } from "./types";

// Adresare formală (dumneavoastră), ca în restul versiunii în română.
export const ro = {
  overview: {
    metaTitle: "Servicii – Arnold Galaczi, dezvoltator Laravel și React",
    metaDescription:
      "Dezvoltare Laravel, creare magazin online, dezvoltare aplicații web, precum și mentenanța și dezvoltarea site-urilor existente construite cu Laravel și React / Next.js.",
    h1: "Servicii",
    intro: [
      "Lucrez cu Laravel și React / Next.js: dezvolt magazine online, aplicații web și sisteme interne pentru firme, de la backend până la interfața cu utilizatorul. Accept proiecte noi și preiau și sisteme existente construite cu Laravel sau React / Next.js.",
      "Alegeți domeniul care vă interesează: pe fiecare pagină descriu ce ofer, cu ce tehnologii lucrez, ce proiecte ale mele sunt relevante și cum decurge colaborarea.",
    ],
  },
  services: {
    laravel: {
      metaTitle: "Dezvoltare Laravel – Arnold Galaczi",
      metaDescription:
        "Dezvoltare Laravel pentru magazine online, aplicații web și sisteme pentru firme: aplicații noi, funcționalități noi, interfețe Livewire, API-uri, actualizarea versiunii Laravel și mentenanță.",
      h1: "Dezvoltare Laravel",
      summary:
        "Aplicații Laravel noi, funcționalități noi pentru sisteme existente, interfețe Livewire, API-uri și actualizarea versiunii Laravel.",
      intro: [
        "Dacă sistemul firmei dumneavoastră este construit cu Laravel sau căutați o bază PHP solidă pentru o aplicație web nouă, vă pot ajuta. Am o experiență de 5+ ani ca dezvoltator full stack: pe partea de backend în principal cu Laravel, PHP și MySQL, iar pe interfață cu Livewire sau React / Next.js.",
        "Merită să mă contactați dacă o aplicație Laravel existentă are nevoie de o funcționalitate nouă, dacă nimeni nu mai dezvoltă sistemul sau dacă doriți să mutați un proces intern – de exemplu gestionarea comenzilor, administrarea sau colectarea datelor – din tabele și e-mailuri într-o interfață web proprie. Deoarece realizez și partea de frontend, backendul și interfața rămân în aceleași mâini și nu trebuie să coordonați doi dezvoltatori diferiți.",
        "Dacă deocamdată aveți doar ideea, la prima discuție vă pot ajuta și să decidem dacă Laravel este alegerea potrivită pentru proiect sau dacă o altă tehnologie se potrivește mai bine.",
        "Într-un proiect de firmă, ca dezvoltator în echipă, am lucrat la magazinul online AgroHof, care vinde utilaje agricole, construit cu Laravel și Livewire: am dezvoltat funcționalități noi, remedieri de erori și componente Livewire.",
      ],
      offerings: [
        "Construirea unei aplicații Laravel noi, de la specificații până la lansare: modelul de date, logica de business, interfața de administrare și interfața pentru utilizatori.",
        "Funcționalități noi și remedierea erorilor într-un sistem Laravel existent, respectând structura codului existent.",
        "Interfețe interactive cu Livewire și Alpine.js, dacă interfața rămâne parte din aplicația Laravel, sau cu un frontend React / Next.js, dacă este nevoie de o interfață separată.",
        "Crearea de API-uri REST pentru alte sisteme sau pentru un frontend separat și integrarea serviciilor externe, de exemplu plăți prin Stripe sau facturare prin SmartBill.",
        "Proiectarea bazei de date în MySQL, identificarea și optimizarea interogărilor lente.",
        "Actualizarea versiunii Laravel și a pachetelor PHP, astfel încât sistemul să ruleze pe o versiune suportată.",
      ],
      faq: [
        {
          q: "Cât durează realizarea unui proiect Laravel?",
          a: "Depinde de dimensiunea proiectului, de aceea nu vă dau o cifră dinainte. După prima discuție întocmim specificațiile, în care stabilim sarcinile, termenul și costurile. Dezvoltarea avansează în pași mici și transparenți, cu actualizări regulate, astfel încât vedeți în orice moment stadiul lucrării.",
        },
        {
          q: "Preluați proiecte Laravel existente?",
          a: "Da, preiau proiecte construite cu Laravel și React / Next.js. Mai întâi analizez codul și modul de funcționare, apoi stabilim împreună ce este cel mai urgent și în ce ordine continuăm. Nu preiau sisteme construite cu alte tehnologii.",
        },
        {
          q: "Realizați actualizarea versiunii Laravel?",
          a: "Da. Mai întâi evaluez ce pachete și ce părți ale codului sunt afectate de actualizare și vă ofer o estimare pe această bază. Dacă actualizarea este o lucrare mai amplă, o împărțim în pași mai mici, care pot fi verificați separat.",
        },
        {
          q: "Cum decurge colaborarea?",
          a: "Lucrez remote, iar comunicarea poate avea loc în română, maghiară sau engleză. Accept atât proiecte punctuale, cât și colaborări de durată, part-time; dacă aveți deja o echipă de dezvoltare, mă pot alătura acesteia. Facturez prin firmă (Galaxy Informatics SRL).",
        },
      ],
    },

    webshop: {
      metaTitle: "Creare magazin online – Arnold Galaczi",
      metaDescription:
        "Creare magazin online personalizat și dezvoltarea magazinelor existente cu Laravel și React: gestionarea produselor și comenzilor, plăți Stripe, facturare SmartBill, mentenanță și găzduire.",
      h1: "Creare magazin online",
      summary:
        "Magazin online personalizat sau dezvoltarea unuia existent: produse, comenzi, plăți Stripe, facturare SmartBill.",
      intro: [
        "Dezvolt magazine online pentru firmele care au nevoie de o structură de produse personalizată, de un flux de comandă propriu sau de o legătură cu alte sisteme – lucruri pe care un șablon gata făcut nu le acoperă. Lucrez cu backend Laravel și interfață Livewire sau React, astfel încât magazinul poate fi adaptat modului în care lucrați.",
        "Lucrez și la magazine online existente: adaug funcționalități noi, remediez erori sau preiau mentenanța, dacă dezvoltatorul anterior nu mai este disponibil.",
        "Experiența în dezvoltarea magazinelor online am acumulat-o în proiecte de firmă, ca dezvoltator în echipă: la magazinul online AgroHof, care vinde utilaje agricole, cu Laravel și Livewire, și pe platforma Meska, într-un mediu PHP și React, unde am lucrat la funcționalități noi și mentenanță. Pentru plăți online am experiență în producție cu Stripe, iar pentru facturare am lucrat cu integrarea SmartBill.",
        "La un magazin online dezvoltarea nu se încheie odată cu lansarea: gama de produse, condițiile de plată și de livrare se schimbă, iar sistemul trebuie să țină pasul. De aceea preiau și mentenanța și dezvoltarea în continuare după lansare, cu plată pe oră.",
      ],
      offerings: [
        "Dezvoltarea unui magazin online personalizat cu Laravel, de la specificații până la lansare: pagini de produs, coș, finalizarea comenzii și gestionarea comenzilor.",
        "Gestionarea produselor, categoriilor, stocurilor și comenzilor într-o interfață de administrare, fără să aveți nevoie de un dezvoltator pentru munca de zi cu zi.",
        "Plăți online cu cardul prin Stripe, cu gestionarea plăților reușite și a celor eșuate.",
        "Emiterea facturilor prin integrarea SmartBill, pe baza datelor din comandă.",
        "Funcționalități noi, remedierea erorilor, îmbunătățirea vitezei și a SEO-ului tehnic pentru un magazin existent (Lighthouse, Web Vitals).",
        "Instalare, configurarea serverului și găzduire după lansare.",
      ],
      faq: [
        {
          q: "Cât durează crearea unui magazin online?",
          a: "Depinde de numărul de produse, de funcționalitățile necesare și de integrări, de aceea nu vă dau o cifră dinainte. După discuția inițială întocmim specificațiile, în care stabilim sarcinile, termenul și costurile. Lucrul avansează în pași mici și vedeți regulat stadiul actual.",
        },
        {
          q: "Preluați un magazin online existent?",
          a: "Da, dacă este construit cu Laravel sau React / Next.js. Mai întâi analizez codul și modul de funcționare și notez ce consider riscant sau învechit; apoi discutăm ce merită îmbunătățit și care este următorul pas. Nu preiau magazine construite cu alte tehnologii.",
        },
        {
          q: "Ce soluții de plată și facturare puteți integra?",
          a: "Stripe pentru plăți online și SmartBill pentru facturare – am lucrat cu amândouă. Dacă aveți nevoie de un alt furnizor, îl analizăm separat în cadrul discuției.",
        },
        {
          q: "Realizați și designul magazinului?",
          a: "Lucrez pe baza unui design sau a unei identități vizuale existente. Dacă nu există, realizez o interfață simplă și aerisită; pentru design grafic personalizat vă recomand un designer. În ambele cazuri construiesc interfața responsivă, ușor de folosit și pe mobil.",
        },
      ],
    },

    webapp: {
      metaTitle: "Dezvoltare aplicații web – Arnold Galaczi",
      metaDescription:
        "Dezvoltare aplicații web cu React / Next.js și Laravel sau Node.js: sisteme interne pentru firme, portaluri, interfețe de administrare și integrări API, de la specificații până la lansare.",
      h1: "Dezvoltare aplicații web",
      summary:
        "Sisteme interne pentru firme, portaluri și produse web proprii, construite cu React / Next.js și Laravel sau Node.js.",
      intro: [
        "Dacă astăzi gestionați un proces în tabele sau e-mailuri și doriți să îl mutați într-o interfață web proprie, ori lansați un produs web nou, vă pot ajuta. Construiesc interfața cu React / Next.js, iar backendul cu Laravel sau Node.js, cu baza de date potrivită proiectului (MySQL, PostgreSQL sau MongoDB).",
        "Într-un proiect de firmă, ca dezvoltator în echipă, am lucrat la un portal de cercetare în psihologie: acordul participanților, chestionar în mai multe etape și gestionarea securizată a datelor. Ca proiecte personale am realizat Programe Evenimente, o platformă de evenimente din România în trei limbi, cu Next.js; un generator de quizuri bazat pe AI, cu Node.js, React și MongoDB; precum și un catalog și blog despre instrumente AI.",
        "În munca mea folosesc și instrumente AI (de exemplu Claude Code, Cursor, GitHub Copilot), însă specificațiile și deciziile tehnice le stabilim întotdeauna împreună.",
        "O astfel de aplicație poate fi, de exemplu, un portal pentru clienți sau parteneri, un registru intern, un sistem de rezervări sau de înscrieri ori o interfață pentru chestionare și colectarea datelor.",
      ],
      offerings: [
        "Dezvoltarea aplicației web, de la specificații până la lansare, începând cu o versiune mai mică, deja utilizabilă.",
        "Sisteme interne pentru firme și interfețe de administrare, cu utilizatori, permisiuni, liste și filtre.",
        "Interfață React / Next.js responsivă, ușor de folosit și pe mobil.",
        "Backend și API cu Laravel sau Node.js / Express, cu baza de date potrivită proiectului.",
        "Integrarea serviciilor externe: plăți (Stripe), facturare (SmartBill), trimitere de e-mailuri, API-uri AI.",
        "Interfață multilingvă – acest site și Programe Evenimente sunt disponibile în trei limbi.",
      ],
      faq: [
        {
          q: "Cât durează dezvoltarea unei aplicații web?",
          a: "Depinde de numărul și complexitatea funcționalităților, de aceea nu vă dau o cifră dinainte. Vă propun să realizăm mai întâi o versiune mai mică, deja utilizabilă, și să construim pe ea funcționalitățile următoare. În specificații stabilim sarcinile, termenul și costurile.",
        },
        {
          q: "Laravel sau Node.js pentru backend?",
          a: "Dacă sistemul existent sau echipa dumneavoastră lucrează deja cu PHP, Laravel este alegerea firească. Dacă întreaga aplicație este bazată pe JavaScript / TypeScript, Node.js poate simplifica mentenanța. În cadrul discuției vă fac o recomandare în funcție de situația dumneavoastră.",
        },
        {
          q: "Preluați o aplicație neterminată sau existentă?",
          a: "Da, dacă este construită cu Laravel sau React / Next.js. Mai întâi analizez codul și modul de funcționare, apoi discutăm ce merită finalizat sau refăcut și care este următorul pas.",
        },
        {
          q: "Cine se ocupă de aplicație după lansare?",
          a: "Mă ocup și de găzduire și operare: instalare, configurarea serverului și mentenanță. Am lucrat cu Docker, Vercel și Railway. Costul serverului sau al găzduirii îl suportă clientul, prin propriul abonament; eu mă ocup de configurare și de operare.",
        },
      ],
    },

    maintenance: {
      metaTitle: "Mentenanță și dezvoltare site-uri – Arnold Galaczi",
      metaDescription:
        "Mentenanța și dezvoltarea site-urilor existente construite cu Laravel și React / Next.js: remedierea erorilor, actualizări, actualizarea versiunii Laravel, funcționalități noi și găzduire, cu plată pe oră.",
      h1: "Mentenanța și dezvoltarea site-urilor existente",
      summary:
        "Preluarea site-urilor Laravel și React / Next.js: remedierea erorilor, actualizări, funcționalități noi și găzduire.",
      intro: [
        "Dacă aveți un site sau un sistem funcțional construit cu Laravel sau React / Next.js, dar nu are cine să se ocupe de el – dezvoltatorul inițial nu mai este disponibil sau echipa internă nu are capacitate –, preiau mentenanța și dezvoltarea lui în continuare.",
        "O situație frecventă este un site care rulează de ani de zile fără actualizări: versiunea de Laravel sau PHP este învechită, o parte din pachete nu mai primesc remedieri de securitate, iar fiecare funcționalitate nouă se integrează tot mai greu. În acest caz evaluez mai întâi starea actuală și vă propun ce merită rezolvat imediat și ce poate aștepta.",
        "Exact acest tip de muncă am făcut în proiecte de firmă, ca dezvoltator în echipă: la magazinul online AgroHof am dezvoltat funcționalități noi, remedieri de erori și componente Livewire cu Laravel, iar pe platforma Meska am lucrat la dezvoltarea de funcționalități și la mentenanță, într-un mediu PHP / React.",
        "Mentenanța și dezvoltarea în continuare le facturez pe oră, astfel încât plătiți munca efectiv realizată. Sarcinile mai mari le stabilim și le estimăm dinainte.",
      ],
      offerings: [
        "Preluarea unui proiect Laravel sau React / Next.js existent: analiza codului, a dependențelor și a mediului de server, cu un scurt rezumat scris.",
        "Remedierea erorilor: identificarea cauzei, nu doar tratarea simptomului.",
        "Actualizarea versiunii Laravel, a pachetelor PHP și JavaScript, cu remedierile de securitate la zi.",
        "Dezvoltarea de funcționalități noi în sistemul existent, respectând structura codului existent.",
        "Îmbunătățirea vitezei și a SEO-ului tehnic (Lighthouse, Web Vitals): timp de încărcare, imagini, metadate.",
        "Găzduire și operare: instalare, configurarea serverului, mentenanță și lansarea versiunilor noi.",
      ],
      faq: [
        {
          q: "Ce fel de site-uri preluați?",
          a: "Proiecte construite cu Laravel și React / Next.js. Nu preiau mentenanța site-urilor construite cu alte tehnologii.",
        },
        {
          q: "Cum facturați munca?",
          a: "Pe oră. Sarcinile mai mari – de exemplu o actualizare de versiune sau o funcționalitate nouă – le stabilim și le estimăm dinainte, astfel încât știți la ce să vă așteptați înainte de începerea lucrului.",
        },
        {
          q: "Cât de repede reacționați dacă apare o eroare?",
          a: "De obicei răspund la mesaje în 24 de ore. Pentru erorile urgente ofer un timp de reacție mai rapid, pe baza unui acord individual.",
        },
        {
          q: "Ce se întâmplă după preluare?",
          a: "Mai întâi analizez codul, dependențele și mediul de server și notez ce consider riscant sau învechit. Apoi stabilim împreună ordinea: ce remedieri sunt urgente, ce trebuie actualizat și ce dezvoltare nouă urmează.",
        },
      ],
    },
  },
} satisfies ServicesContent;
