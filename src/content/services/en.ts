import type { ServicesContent } from "./types";

export const en = {
  overview: {
    metaTitle: "Services – Arnold Galaczi, Laravel & React Developer",
    metaDescription:
      "Laravel development, webshop development, web application development, and maintenance and further development of existing Laravel and React / Next.js sites.",
    h1: "Services",
    intro: [
      "I work with Laravel and React / Next.js, building webshops, web applications and internal business systems from the backend to the user interface. I take on new projects, and I also take over existing Laravel or React / Next.js systems.",
      "Pick the area you're interested in: each page describes what I take on, which technologies I use, which of my projects are related, and how we'd work together.",
    ],
  },
  services: {
    laravel: {
      metaTitle: "Laravel Development – Arnold Galaczi",
      metaDescription:
        "Laravel development for webshops, web apps and business systems: new applications, new features, Livewire interfaces, APIs, Laravel version upgrades and maintenance.",
      h1: "Laravel Development",
      summary:
        "New Laravel applications, new features for existing systems, Livewire interfaces, APIs and Laravel version upgrades.",
      intro: [
        "If your company's system runs on Laravel, or you're looking for a solid PHP foundation for a new web application, I can help. I've been working as a full stack developer for 5+ years: on the backend mostly with Laravel, PHP and MySQL, on the front end with Livewire or React / Next.js.",
        "It's worth getting in touch if an existing Laravel application needs a new feature, if nobody is developing the system any more, or if you'd like to move an internal process – such as order handling, administration or data collection – out of spreadsheets and emails into a web interface of your own. Since I also build the front end, the backend and the user interface stay in one pair of hands, and you don't have to coordinate two separate developers.",
        "If all you have so far is the idea, our first conversation can also help decide whether Laravel is the right choice for the job, or whether another technology fits better.",
        "On a company project, as a developer in the team, I worked on the AgroHof webshop, which sells agricultural machinery, built with Laravel and Livewire: I developed new features, bug fixes and Livewire components.",
      ],
      offerings: [
        "Building a new Laravel application, from specification to launch: data model, business logic, admin interface and user interface.",
        "New features and bug fixes in an existing Laravel system, following the structure of the existing code.",
        "Interactive interfaces with Livewire and Alpine.js when the interface stays part of the Laravel application, or a React / Next.js front end when a separate interface is needed.",
        "Building REST APIs for other systems or a separate front end, and connecting external services, such as Stripe payments or SmartBill invoicing.",
        "Database design with MySQL, finding and fixing slow queries.",
        "Laravel version upgrades and PHP package updates, so the system runs on a supported version.",
      ],
      faq: [
        {
          q: "How long does a Laravel project take?",
          a: "It depends on the size of the job, so I don't give a number up front. After our first conversation we write a specification that sets out the tasks, the deadline and the cost. Development moves in small, transparent steps with regular updates, so you can always see where the work stands.",
        },
        {
          q: "Do you take over existing Laravel projects?",
          a: "Yes, I take over projects built with Laravel and React / Next.js. First I review the code and how the system works, then we agree on what's most urgent and in what order to proceed. I don't take over systems built on other technologies.",
        },
        {
          q: "Do you do Laravel version upgrades?",
          a: "Yes. First I assess which packages and parts of the code the upgrade affects, and give you an estimate based on that. If the upgrade is a bigger job, we split it into smaller steps that can each be checked separately.",
        },
        {
          q: "How does working together look?",
          a: "I work remotely, and we can talk in English, Hungarian or Romanian. I take on project-based work as well as longer, part-time collaborations; if you already have a development team, I can join them. I invoice through my company (Galaxy Informatics SRL).",
        },
      ],
    },

    webshop: {
      metaTitle: "Webshop Development – Arnold Galaczi",
      metaDescription:
        "Custom webshop development and improvement of existing online stores with Laravel and React: product and order management, Stripe payments, SmartBill invoicing, maintenance and hosting.",
      h1: "Webshop Development",
      summary:
        "A custom webshop or improvements to an existing one: products, orders, Stripe payments, SmartBill invoicing.",
      intro: [
        "I build webshops for companies that need a custom product structure, their own ordering process or a connection to other systems – things a ready-made template doesn't cover. I work with a Laravel backend and a Livewire or React front end, so the shop can be shaped around the way you work.",
        "I also work on existing webshops: I add new features, fix bugs, or take over maintenance if the previous developer is no longer available.",
        "I gained my webshop experience on company projects, as a developer in the team: on the AgroHof webshop, which sells agricultural machinery, with Laravel and Livewire, and on the Meska platform in a PHP and React environment, working on new features and maintenance. I have live production experience with Stripe for online payments, and I've worked with SmartBill integration for invoicing.",
        "With a webshop, development doesn't end at launch: the product range, payment and shipping terms change, and the system has to keep up. That's why I also take on maintenance and further development after launch, billed hourly.",
      ],
      offerings: [
        "Custom webshop development with Laravel, from specification to launch: product pages, cart, checkout and order handling.",
        "Managing products, categories, stock and orders in an admin interface, so day-to-day work doesn't need a developer.",
        "Online card payments with Stripe, handling both successful and failed payments.",
        "Invoicing through SmartBill integration, from the order data.",
        "New features, bug fixes, speed and technical SEO improvements for an existing webshop (Lighthouse, Web Vitals).",
        "Deployment, server setup and hosting after launch.",
      ],
      faq: [
        {
          q: "How long does it take to build a webshop?",
          a: "It depends on the number of products, the features you need and the integrations, so I don't give a number up front. After our conversation we write a specification that sets out the tasks, the deadline and the cost. The work moves in small steps, and you regularly see the current state.",
        },
        {
          q: "Do you take over an existing webshop?",
          a: "Yes, if it's built with Laravel or React / Next.js. First I review the code and how it works, and write down what I see as risky or outdated; then we discuss what's worth improving and what the next step is. I don't take over shops built on other technologies.",
        },
        {
          q: "Which payment and invoicing services can you integrate?",
          a: "Stripe for online payments and SmartBill for invoicing – I've worked with both. If you need a different provider, we'll look into it separately when we talk.",
        },
        {
          q: "Do you design the webshop too?",
          a: "I work from a Figma design or your existing brand, and build the interface to be responsive and easy to use on mobile. [ELLENŐRIZNI: vállalsz-e UI-/grafikai tervezést, ha az ügyfélnek nincs kész terve?]",
        },
      ],
    },

    webapp: {
      metaTitle: "Web Application Development – Arnold Galaczi",
      metaDescription:
        "Web application development with React / Next.js and Laravel or Node.js: internal business systems, portals, admin interfaces and API integrations, from specification to launch.",
      h1: "Web Application Development",
      summary:
        "Internal business systems, portals and web products of your own, built with React / Next.js and Laravel or Node.js.",
      intro: [
        "If you handle a process in spreadsheets or emails today and want to move it into a web interface of your own, or you're launching a new web product, I can help. I build the front end with React / Next.js and the backend with Laravel or Node.js, using the database that fits the job (MySQL, PostgreSQL or MongoDB).",
        "On a company project, as a developer in the team, I worked on a psychology research portal: participant consent, a multi-step questionnaire and secure data handling. As personal projects I built Programe Evenimente, a trilingual event finder for Romania, with Next.js; an AI-powered quiz generator with Node.js, React and MongoDB; and a catalogue and blog about AI tools.",
        "I also use AI tools in my work (such as Claude Code, Cursor and GitHub Copilot), but the specification and the technical decisions are always agreed with you.",
        "Such an application could be, for example, a customer or partner portal, an internal register, a booking or registration system, or a survey and data collection tool.",
      ],
      offerings: [
        "Web application development, from specification to launch, starting with a smaller version that's already usable.",
        "Internal business systems and admin interfaces, with users, permissions, lists and filters.",
        "React / Next.js interfaces that are responsive and usable on mobile.",
        "Backend and API with Laravel or Node.js / Express, using the database that fits the job.",
        "Connecting external services: payments (Stripe), invoicing (SmartBill), email sending, AI APIs.",
        "Multilingual interfaces – this site and Programe Evenimente are both trilingual.",
      ],
      faq: [
        {
          q: "How long does it take to build a web application?",
          a: "It depends on the number and complexity of the features, so I don't give a number up front. I suggest we first build a smaller version that's already usable, and add further features on top of it. The specification sets out the tasks, the deadline and the cost.",
        },
        {
          q: "Should the backend be Laravel or Node.js?",
          a: "If your existing system or your team already works with PHP, Laravel is the obvious choice. If the whole application is JavaScript / TypeScript, Node.js can make maintenance simpler. When we talk, I'll recommend one based on your situation.",
        },
        {
          q: "Do you take over an unfinished or existing application?",
          a: "Yes, if it's built with Laravel or React / Next.js. First I review the code and how it works, then we discuss what's worth finishing or reworking, and what the next step is.",
        },
        {
          q: "Who runs the application after launch?",
          a: "I also handle hosting and operations: deployment, server setup and maintenance. I've worked with Docker, Vercel and Railway. [ELLENŐRIZNI: a szerver/tárhely díját az ügyfél fizeti a saját előfizetésén, vagy te biztosítod?]",
        },
      ],
    },

    maintenance: {
      metaTitle: "Website Maintenance and Development – Arnold Galaczi",
      metaDescription:
        "Maintenance and further development of existing Laravel and React / Next.js sites: bug fixes, updates, Laravel version upgrades, new features and hosting, billed hourly.",
      h1: "Website Maintenance and Development",
      summary:
        "Taking over Laravel and React / Next.js sites: bug fixes, updates, new features and hosting.",
      intro: [
        "If you have a working Laravel or React / Next.js site or system but nobody looks after it – the original developer is no longer available, or your in-house team doesn't have the capacity – I can take over its maintenance and further development.",
        "A common situation is a site that has run for years without updates: the Laravel or PHP version is outdated, some packages no longer receive security fixes, and every new feature is harder to fit in. In that case I first assess the current state and suggest what's worth fixing right away and what can wait.",
        "This is exactly the kind of work I did on company projects as a developer in the team: on the AgroHof webshop I developed new features, bug fixes and Livewire components with Laravel, and on the Meska platform I worked on feature development and maintenance in a PHP / React environment.",
        "Maintenance and further development are billed hourly, so you pay for the work actually done. Bigger tasks are agreed and estimated in advance.",
      ],
      offerings: [
        "Taking over an existing Laravel or React / Next.js project: reviewing the code, the dependencies and the server environment, with a short written summary.",
        "Bug fixing: tracking down the cause, not just treating the symptom.",
        "Laravel version upgrades, PHP and JavaScript package updates, keeping security fixes up to date.",
        "Developing new features for the existing system, following the structure of the existing code.",
        "Improving speed and technical SEO (Lighthouse, Web Vitals): load time, images, metadata.",
        "Hosting and operations: deployment, server setup, maintenance and releasing new versions.",
      ],
      faq: [
        {
          q: "What kind of sites do you take over?",
          a: "Projects built with Laravel and React / Next.js. I don't take on maintenance of sites built on other technologies.",
        },
        {
          q: "How do you bill?",
          a: "Hourly. Bigger tasks – such as a version upgrade or a new feature – are agreed and estimated in advance, so you know what to expect before the work starts.",
        },
        {
          q: "How quickly do you respond when something breaks?",
          a: "I usually reply to messages within 24 hours. [ELLENŐRIZNI: vállalsz-e sürgős hibákra rögzített reakcióidőt, és ha igen, milyen feltételekkel?]",
        },
        {
          q: "What happens after the handover?",
          a: "First I review the code, the dependencies and the server environment, and write down what I see as risky or outdated. Then we decide the order together: which bug fixes are urgent, what needs updating, and what new development comes next.",
        },
      ],
    },
  },
} satisfies ServicesContent;
