/**
 * Supporting content for the hub pages (contact, about, work, services, pricing).
 * Plain process and decision guidance only: no statistics, client names or promises the business has not made.
 */

export type GuideLocale = "de" | "en";

export type GuideServiceHref =
  | "/services/ai-automation"
  | "/services/ai-chatbots-agents"
  | "/services/workflow-automation"
  | "/services/web-development"
  | "/services/app-development"
  | "/services/wordpress-shopify"
  | "/pricing"
  | "/contact"
  | "/work";

export type GuideSection = {
  heading: string;
  intro?: string;
  items: { title: string; body: string; href?: GuideServiceHref }[];
};

export type PageGuide = {
  sections: GuideSection[];
  /** Blog posts referenced by English slug, resolved to the page language's own slug. */
  readingHeading?: string;
  reading?: string[];
};

export type GuidePage = "contact" | "about" | "work" | "services" | "pricing";

export const PAGE_GUIDES: Record<GuidePage, Record<GuideLocale, PageGuide>> = {
  contact: {
    de: {
      sections: [
        {
          heading: "Was nach Ihrer Anfrage passiert",
          intro:
            "XCLER arbeitet remote von Lahore (Pakistan) aus für Kunden in DACH, den USA und weltweit. Der Ablauf ist für alle Märkte gleich und bleibt bewusst schlank.",
          items: [
            {
              title: "1. Rückmeldung",
              body: "Wir lesen Ihre Nachricht, klären offene Punkte per E-Mail oder WhatsApp und sagen ehrlich, ob das Vorhaben zu uns passt. Wenn nicht, nennen wir den Grund.",
            },
            {
              title: "2. Kostenloses Erstgespräch",
              body: "Im Video-Call gehen wir Ihren Prozess oder Ihr Produkt durch: Welche Systeme sind beteiligt, wo entsteht Handarbeit, wer muss Entscheidungen freigeben, welche Daten dürfen wohin.",
            },
            {
              title: "3. Schriftlicher Vorschlag",
              body: "Sie erhalten Umfang, Meilensteine, Annahmen und Preis schriftlich. Laufende Kosten wie Modell-API, Hosting oder Lizenzen weisen wir getrennt aus, damit Sie den Betrieb planen können.",
            },
            {
              title: "4. Start mit klarer Abnahme",
              body: "Jede Phase hat eine Definition of Done. Sie sehen Zwischenstände, bevor etwas live geht, und erhalten zum Abschluss Dokumentation und Runbooks.",
            },
          ],
        },
        {
          heading: "Was Ihre Anfrage beschleunigt",
          items: [
            { title: "Der Prozess in drei Sätzen", body: "Was passiert heute, wer macht es, und was soll sich ändern? Ein grober Ablauf reicht, ein Lastenheft ist nicht nötig." },
            { title: "Beteiligte Tools", body: "CRM, Helpdesk, ERP, Shop, Datenbanken oder Tabellen, die das System lesen oder beschreiben soll, inklusive vorhandener API-Zugänge." },
            { title: "Datenschutz-Rahmen", body: "Ob personenbezogene Daten verarbeitet werden, ob es Vorgaben zu Hosting-Region oder Modellanbietern gibt und wer intern freigibt." },
            { title: "Zeitrahmen und Budget", body: "Ein gewünschter Starttermin und eine grobe Budgetvorstellung helfen, den passenden Umfang vorzuschlagen, statt zu raten." },
          ],
        },
      ],
      readingHeading: "Zur Vorbereitung",
      reading: ["ai-automation-roi-calculation", "ai-chatbot-cost-2026", "ai-agents-vs-workflow-automation"],
    },
    en: {
      sections: [
        {
          heading: "What happens after you get in touch",
          intro:
            "XCLER works remotely from Lahore, Pakistan, for clients in the US, the DACH region and worldwide. The process is the same in every market and deliberately lean.",
          items: [
            {
              title: "1. A reply",
              body: "We read your message, clarify open points by email or WhatsApp and tell you honestly whether the project is a fit. If it is not, we say why.",
            },
            {
              title: "2. A free discovery call",
              body: "On a video call we walk through your process or product: which systems are involved, where the manual work happens, who signs off decisions and where data is allowed to go.",
            },
            {
              title: "3. A written proposal",
              body: "You receive scope, milestones, assumptions and price in writing. Running costs such as model APIs, hosting or licences are listed separately so you can budget for operations.",
            },
            {
              title: "4. A start with clear acceptance",
              body: "Each phase has a definition of done. You review work before anything goes live and receive documentation and runbooks at handover.",
            },
          ],
        },
        {
          heading: "What makes your request faster to answer",
          items: [
            { title: "The process in three sentences", body: "What happens today, who does it, and what should change? A rough outline is enough; you do not need a specification." },
            { title: "The tools involved", body: "CRM, help desk, ERP, store, databases or spreadsheets the system should read from or write to, including any API access you already have." },
            { title: "Privacy constraints", body: "Whether personal data is involved, whether there are rules on hosting region or model providers (for example CCPA, HIPAA or GDPR), and who approves internally." },
            { title: "Timeline and budget", body: "A target start date and a rough budget let us propose the right scope instead of guessing." },
          ],
        },
      ],
      readingHeading: "Useful before the call",
      reading: ["ai-automation-roi-calculation", "ai-chatbot-cost-2026", "ai-agents-vs-workflow-automation"],
    },
  },

  about: {
    de: {
      sections: [
        {
          heading: "So arbeiten wir",
          intro:
            "XCLER ist ein Remote-Team mit Sitz in Lahore (Pakistan). Wir arbeiten in den Tools und Geschäftszeiten unserer Kunden und dokumentieren so, dass Ihr Team das System selbst betreiben kann.",
          items: [
            { title: "Discovery vor Code", body: "Wir kartieren den Prozess, die Datenquellen und die Freigaben, bevor wir bauen. So wird sichtbar, was automatisiert werden sollte und was beim Menschen bleibt." },
            { title: "Evaluation vor Launch", body: "Chatbots und Agenten testen wir gegen echte Fragen aus Ihrem Alltag. Erst wenn Antworten belegt und Eskalationen sauber sind, geht ein System live." },
            { title: "Betrieb mitgedacht", body: "Retries, Alerting, Logging und Zuständigkeiten gehören zur Lieferung. Jedes Szenario und jeder Agent bekommt ein Runbook." },
            { title: "Ihr Code, Ihre Konten", body: "Wir arbeiten in Ihrem GitHub, Ihrer Cloud und Ihren Automatisierungs-Workspaces. Nach der Übergabe besitzen Sie alles, ohne Abhängigkeit von uns." },
          ],
        },
        {
          heading: "Drei Praxisbereiche",
          items: [
            { title: "KI & Automatisierung", body: "KI-Chatbots, RAG-Agenten, Voice-Agenten sowie n8n- und Make.com-Workflows für Support, Vertrieb und Operations.", href: "/services/ai-automation" },
            { title: "Product Engineering", body: "Next.js-Websites, Web-Apps, SaaS und mobile Apps, wenn eine Automatisierung eine Oberfläche oder ein Produkt braucht.", href: "/services/web-development" },
            { title: "Commerce & CMS", body: "Shopify- und WordPress-Systeme mit sauberer Anbindung an Warenwirtschaft, CRM und Automatisierung.", href: "/services/wordpress-shopify" },
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          heading: "How we work",
          intro:
            "XCLER is a remote team based in Lahore, Pakistan. We work inside our clients' tools and business hours and document everything so your team can run the system itself.",
          items: [
            { title: "Discovery before code", body: "We map the process, the data sources and the approvals before we build, so it is clear what should be automated and what stays with people." },
            { title: "Evaluation before launch", body: "We test chatbots and agents against real questions from your day-to-day work. A system goes live only when answers are grounded and escalation works." },
            { title: "Operations built in", body: "Retries, alerting, logging and ownership are part of the delivery. Every scenario and agent ships with a runbook." },
            { title: "Your code, your accounts", body: "We work in your GitHub, your cloud and your automation workspaces. After handover you own everything, with no lock-in to us." },
          ],
        },
        {
          heading: "Three practices",
          items: [
            { title: "AI & Automation", body: "AI chatbots, RAG agents, voice agents and n8n or Make.com workflows for support, sales and operations.", href: "/services/ai-automation" },
            { title: "Product Engineering", body: "Next.js websites, web apps, SaaS and mobile apps when automation needs an interface or a product.", href: "/services/web-development" },
            { title: "Commerce & CMS", body: "Shopify and WordPress systems connected cleanly to inventory, CRM and automation.", href: "/services/wordpress-shopify" },
          ],
        },
      ],
    },
  },

  work: {
    de: {
      sections: [
        {
          heading: "Was die Projekte gemeinsam haben",
          intro:
            "Jede Fallstudie folgt derselben Struktur: Ausgangsproblem, Lösungsansatz, Architektur und Technologie. So können Sie Projekte vergleichen und auf Ihren eigenen Fall übertragen.",
          items: [
            { title: "Problem zuerst", body: "Am Anfang steht eine konkrete Engstelle: Wissen, das schwer auffindbar ist, Entscheidungen auf unübersichtlichen Daten oder Prozesse mit vielen Übergaben." },
            { title: "KI dort, wo sie hilft", body: "Sprachmodelle und Retrieval setzen wir für Verstehen, Zusammenfassen und Klassifizieren ein. Regeln, Berechnungen und Freigaben bleiben deterministisch." },
            { title: "Nachvollziehbare Ergebnisse", body: "Antworten verweisen auf Quellen, Entscheidungen werden protokolliert, und kritische Schritte haben eine menschliche Freigabe." },
            { title: "Ein Stack, der betrieben werden kann", body: "Next.js, Python, Postgres mit Vektor-Suche, n8n oder Make.com: Technologien, die Ihr Team oder ein Nachfolger übernehmen kann." },
          ],
        },
        {
          heading: "Passende Leistungen",
          items: [
            { title: "KI-Chatbots & Agenten", body: "Assistenten mit RAG, Tool Calling und Eskalation an Menschen.", href: "/services/ai-chatbots-agents" },
            { title: "Workflow-Automatisierung", body: "n8n- und Make.com-Szenarien zwischen CRM, Postfach und Ops-Tools.", href: "/services/workflow-automation" },
            { title: "App-Entwicklung", body: "Web-Apps und SaaS-Produkte, in die KI-Funktionen eingebettet sind.", href: "/services/app-development" },
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          heading: "What these projects have in common",
          intro:
            "Every case study follows the same structure: the problem, the approach, the architecture and the stack. That makes projects easy to compare and to map onto your own situation.",
          items: [
            { title: "Problem first", body: "Each project starts from a concrete bottleneck: knowledge that is hard to find, decisions made on messy data, or processes with too many handoffs." },
            { title: "AI where it helps", body: "We use language models and retrieval for understanding, summarising and classifying. Rules, calculations and approvals stay deterministic." },
            { title: "Traceable results", body: "Answers cite their sources, decisions are logged, and critical steps keep a human approval." },
            { title: "A stack you can operate", body: "Next.js, Python, Postgres with vector search, n8n or Make.com: technology your team or a future vendor can take over." },
          ],
        },
        {
          heading: "Related services",
          items: [
            { title: "AI chatbots & agents", body: "Assistants with RAG, tool calling and escalation to people.", href: "/services/ai-chatbots-agents" },
            { title: "Workflow automation", body: "n8n and Make.com scenarios between CRM, inbox and ops tools.", href: "/services/workflow-automation" },
            { title: "App development", body: "Web apps and SaaS products with AI features built in.", href: "/services/app-development" },
          ],
        },
      ],
    },
  },

  services: {
    de: {
      sections: [
        {
          heading: "Welche Leistung passt zu Ihrem Vorhaben?",
          intro: "Eine kurze Orientierung. Im Erstgespräch prüfen wir gemeinsam, ob ein Baustein reicht oder mehrere zusammenspielen sollten.",
          items: [
            { title: "Wiederkehrende Aufgaben zwischen Tools", body: "Daten werden von Hand zwischen CRM, Postfach, Tabellen und ERP übertragen, nach festen Regeln. Dafür reicht meist Workflow-Automatisierung mit n8n oder Make.com.", href: "/services/workflow-automation" },
            { title: "Entscheidungen auf unstrukturierten Inhalten", body: "E-Mails, Dokumente oder Tickets müssen gelesen, eingeordnet oder zusammengefasst werden. Hier kommt KI-Automatisierung ins Spiel, mit menschlicher Freigabe für kritische Schritte.", href: "/services/ai-automation" },
            { title: "Fragen von Kunden oder Mitarbeitenden", body: "Dieselben Fragen kommen immer wieder, die Antworten stehen in Dokumenten. Ein KI-Chatbot mit RAG beantwortet sie belegt und übergibt Sonderfälle an Ihr Team.", href: "/services/ai-chatbots-agents" },
            { title: "Neue Website oder Web-Plattform", body: "Die Website ist langsam, schwer zu pflegen oder rankt nicht. Next.js-Webentwicklung mit technischem SEO und Core Web Vitals als Basis.", href: "/services/web-development" },
            { title: "Eigenes Produkt oder App", body: "Ein internes Tool, ein SaaS-Produkt oder eine mobile App, oft mit KI-Funktionen im Kern.", href: "/services/app-development" },
            { title: "Online-Shop oder CMS", body: "Shopify oder WordPress, angebunden an Warenwirtschaft, Zahlungen und Automatisierung.", href: "/services/wordpress-shopify" },
          ],
        },
      ],
      readingHeading: "Vergleiche und Entscheidungshilfen",
      reading: ["ai-agents-vs-workflow-automation", "n8n-vs-make-vs-zapier-2026", "nextjs-vs-wordpress-business-website"],
    },
    en: {
      sections: [
        {
          heading: "Which service fits your project?",
          intro: "A short guide. On the discovery call we check together whether one building block is enough or several should work together.",
          items: [
            { title: "Repetitive work between tools", body: "Data is copied by hand between CRM, inbox, spreadsheets and ERP, following fixed rules. Workflow automation with n8n or Make.com usually covers this.", href: "/services/workflow-automation" },
            { title: "Decisions on unstructured content", body: "Emails, documents or tickets have to be read, classified or summarised. That is where AI automation comes in, with human approval for critical steps.", href: "/services/ai-automation" },
            { title: "Questions from customers or staff", body: "The same questions keep coming and the answers live in documents. A RAG chatbot answers them with sources and hands edge cases to your team.", href: "/services/ai-chatbots-agents" },
            { title: "A new website or web platform", body: "The site is slow, hard to maintain or does not rank. Next.js development with technical SEO and Core Web Vitals as the foundation.", href: "/services/web-development" },
            { title: "Your own product or app", body: "An internal tool, a SaaS product or a mobile app, often with AI features at its core.", href: "/services/app-development" },
            { title: "An online store or CMS", body: "Shopify or WordPress, connected to inventory, payments and automation.", href: "/services/wordpress-shopify" },
          ],
        },
      ],
      readingHeading: "Comparisons and decision guides",
      reading: ["ai-agents-vs-workflow-automation", "n8n-vs-make-vs-zapier-2026", "nextjs-vs-wordpress-business-website"],
    },
  },

  pricing: {
    de: {
      sections: [
        {
          heading: "Was den Preis bestimmt",
          intro: "Die Pakete sind ein Startpunkt. Den endgültigen Preis legen wir nach dem Erstgespräch schriftlich fest. Diese Faktoren machen den Unterschied:",
          items: [
            { title: "Anzahl der Integrationen", body: "Jedes angebundene System braucht Authentifizierung, Fehlerbehandlung und Tests. Zwei Tools sind schneller verbunden als sechs." },
            { title: "Datenlage", body: "Saubere, aktuelle Dokumente und Datensätze verkürzen das Projekt. Verstreutes oder veraltetes Wissen muss zuerst geordnet werden." },
            { title: "Anforderungen an Datenschutz und Compliance", body: "Vorgaben zu Hosting-Region, Auftragsverarbeitung, Protokollierung oder Freigabeprozessen erhöhen den Aufwand für Architektur und Dokumentation." },
            { title: "Sprachen und Kanäle", body: "Ein Chatbot auf Deutsch und Englisch, auf Website, WhatsApp und Telefon, braucht mehr Tests als ein einzelner Kanal." },
          ],
        },
        {
          heading: "Laufende Kosten einplanen",
          items: [
            { title: "Modell- und API-Kosten", body: "Sprachmodelle werden nach Nutzung beim Anbieter abgerechnet. Wir schätzen das Volumen vorab und wählen Modelle passend zur Aufgabe." },
            { title: "Hosting und Lizenzen", body: "Server, Vektor-Datenbank, n8n- oder Make.com-Plan, Shopify oder WordPress-Hosting laufen über Ihre eigenen Konten." },
            { title: "Wartung", body: "APIs ändern sich und Inhalte veralten. Ein kleines Wartungsbudget hält Automatisierungen und Chatbots zuverlässig." },
          ],
        },
      ],
      readingHeading: "Kostenratgeber",
      reading: ["ai-chatbot-cost-2026", "ai-automation-roi-calculation", "website-cost-germany-2026", "how-much-does-a-shopify-store-cost"],
    },
    en: {
      sections: [
        {
          heading: "What drives the price",
          intro: "The packages are a starting point. We fix the final price in writing after the discovery call. These factors make the difference:",
          items: [
            { title: "Number of integrations", body: "Every connected system needs authentication, error handling and tests. Two tools are connected faster than six." },
            { title: "State of your data", body: "Clean, current documents and records shorten the project. Scattered or outdated knowledge has to be organised first." },
            { title: "Privacy and compliance requirements", body: "Rules on hosting region, data processing agreements, logging or approval steps add architecture and documentation work." },
            { title: "Languages and channels", body: "A chatbot in English and Spanish, on the website, WhatsApp and the phone, needs more testing than a single channel." },
          ],
        },
        {
          heading: "Plan for running costs",
          items: [
            { title: "Model and API costs", body: "Language models are billed by usage with the provider. We estimate volume up front and choose models that fit the task." },
            { title: "Hosting and licences", body: "Servers, vector database, n8n or Make.com plan, Shopify or WordPress hosting run on your own accounts." },
            { title: "Maintenance", body: "APIs change and content goes stale. A small maintenance budget keeps automations and chatbots reliable." },
          ],
        },
      ],
      readingHeading: "Cost guides",
      reading: ["ai-chatbot-cost-2026", "ai-automation-roi-calculation", "website-cost-germany-2026", "how-much-does-a-shopify-store-cost"],
    },
  },
};
