import type { GeoPlace } from "./types";

const DE_REMOTE =
  "XCLER arbeitet remote von Lahore (Pakistan) aus. Workshops, Demos und Abstimmungen finden per Video in Ihren Geschäftszeiten (MEZ/MESZ) statt, die Umsetzung läuft asynchron mit schriftlichen Updates in Ihrem Slack- oder Teams-Kanal.";

export const dachPlaces: GeoPlace[] = [
  {
    slug: "berlin",
    market: "dach",
    kind: "city",
    name: { de: "Berlin", en: "Berlin" },
    area: { type: "City", name: "Berlin", containedIn: { type: "Country", name: "Germany" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-chatbots-agents", "/services/app-development", "/services/workflow-automation"],
    caseStudies: ["green-navigator", "visapath"],
    blogEn: ["how-to-choose-n8n-agency", "gdpr-compliant-ai-chatbot", "agent-native-messaging-work-chat", "nocode-lowcode-agent-builders"],
    nearby: ["hamburg", "muenchen", "frankfurt"],
    content: {
      de: {
        metaTitle: "KI-Agentur Berlin: Chatbots & Automatisierung",
        metaDescription:
          "KI-Chatbots, RAG-Agenten und n8n-Automatisierung für Berliner Start-ups, Scale-ups und E-Commerce-Teams. DSGVO-konform, zweisprachig DE/EN, remote.",
        h1: "KI-Agentur für Berliner Start-ups und Scale-ups",
        eyebrow: "Berlin · MEZ · Deutsch und Englisch",
        intro: [
          "Berlin ist Deutschlands Start-up-Hauptstadt: Fintechs, E-Commerce, Mobility, Health-Tech und eine wachsende Zahl KI-nativer Unternehmen. Viele Teams arbeiten auf Englisch, verkaufen aber an deutsche Kunden, die Datenschutz ernst nehmen. Genau an dieser Schnittstelle baut XCLER KI-Chatbots, RAG-Agenten und Workflow-Automatisierung, die schnell live gehen und trotzdem einer DSGVO-Prüfung standhalten.",
          "Wir übernehmen klar abgegrenzte Vorhaben, für die intern die Kapazität fehlt: einen Support-Agenten, ein Evaluations-Setup, n8n-Workflows zwischen CRM und Produkt oder ein KI-MVP.",
        ],
        marketHeading: "Was Berliner Teams von KI-Automatisierung erwarten",
        market: [
          "Berliner Scale-ups wachsen oft schneller als ihre Support- und Operations-Teams. Tickets, Onboarding-Fragen und manuelle Übergaben zwischen Tools stapeln sich, während die Engineering-Kapazität im Kernprodukt steckt. Gleichzeitig fragen Investoren und Enterprise-Kunden nach Datenflüssen, Auftragsverarbeitung und KI-Governance.",
          "Gefragt sind deshalb Lösungen, die in Wochen statt Quartalen produktiv sind, in Ihrem Repository und Ihrer Cloud laufen und mit Dokumentation übergeben werden.",
        ],
        industriesHeading: "Branchen, für die wir in Berlin bauen",
        industries: [
          { title: "Fintech und Insurtech", body: "Support- und Onboarding-Assistenten mit Audit-Logs, menschlicher Freigabe für sensible Schritte und klaren Berechtigungen." },
          { title: "E-Commerce und D2C", body: "Shopping- und Service-Assistenten, Retourenautomatisierung und Shopify-Workflows zwischen Shop, Lager und Helpdesk." },
          { title: "SaaS und KI-Start-ups", body: "In-Product-Assistenten, Evaluations-Pipelines und Agenten mit Tool-Calling für Ihre internen APIs." },
          { title: "GovTech und Mobility", body: "Wissensassistenten über Regelwerke und Prozessdokumente, mit Quellenangabe und rollenbasiertem Zugriff." },
        ],
        useCasesHeading: "Typische Projekte für Berliner Teams",
        useCases: [
          { title: "Zweisprachiger Support-Agent", body: "Beantwortet Kundenfragen auf Deutsch und Englisch aus Ihrer Wissensbasis, legt Tickets an und übergibt mit vollem Kontext an Ihr Team." },
          { title: "Prototyp zu Produktion", body: "Wir härten einen bestehenden KI-Prototyp: Retrieval-Qualität, Tool-Schemas, Monitoring und eine Regressions-Testsuite." },
          { title: "Slack- und Teams-Agenten", body: "Interne Assistenten, die Fragen beantworten, Tickets erstellen und freigegebene n8n-Workflows auslösen." },
        ],
        complianceHeading: "DSGVO, EU AI Act und Berliner Datenschutzaufsicht",
        compliance: [
          "Für Berliner Unternehmen gilt die DSGVO zusammen mit dem BDSG; zuständig ist die Berliner Beauftragte für Datenschutz und Informationsfreiheit. Für Chatbots bedeutet das: Auftragsverarbeitungsverträge mit Modell- und Hosting-Anbietern, Datenminimierung in Prompts und Logs, definierte Löschfristen und eine verständliche Datenschutzerklärung. Wo möglich setzen wir EU-Hosting und Anbieter ein, die Ihre Daten nicht zum Training verwenden.",
          "Der EU AI Act verlangt seit Februar 2025 KI-Kompetenz der Mitarbeitenden, und die Transparenzpflichten nach Art. 50 (Nutzer müssen erkennen, dass sie mit einer KI sprechen) gelten ab August 2026. Unsere Assistenten geben sich deshalb immer als KI zu erkennen. Das ist eine technische Einordnung, keine Rechtsberatung.",
        ],
        deliveryHeading: "So arbeiten wir mit Berliner Teams",
        delivery: [
          DE_REMOTE,
          "Wir arbeiten in Ihrem GitHub, Ihrer Cloud und Ihren Konventionen. Jede Phase hat eine schriftliche Definition of Done und messbare Qualitätsziele.",
        ],
        faq: [
          { question: "Arbeitet ihr auch auf Englisch?", answer: "Ja. Viele Berliner Teams arbeiten auf Englisch; Kommunikation, Dokumentation und Assistenten liefern wir auf Deutsch, Englisch oder zweisprachig." },
          { question: "Wo werden die Daten gehostet?", answer: "Bevorzugt in der EU und in Ihrer eigenen Cloud. Modellanbieter wählen wir nach Qualität, Datenbedingungen und Auftragsverarbeitung aus." },
          { question: "Wie schnell ist ein erster Agent live?", answer: "Ein fokussierter Pilot für einen Kanal dauert typischerweise zwei bis vier Wochen inklusive Testset und Freigabe." },
          { question: "Gibt es Vor-Ort-Termine in Berlin?", answer: "XCLER arbeitet remote von Lahore (Pakistan) aus; Workshops und Abstimmungen finden per Video statt." },
        ],
      },
      en: {
        metaTitle: "AI Automation Agency for Berlin Startups",
        metaDescription:
          "GDPR-ready AI chatbots, RAG agents and n8n workflows for English-speaking Berlin startups and scale-ups selling to German customers. Remote, CET.",
        h1: "AI automation for Berlin startups and scale-ups",
        eyebrow: "Berlin · CET · English and German",
        intro: [
          "A large share of Berlin's startup teams work in English while selling to German customers who care deeply about data protection. XCLER builds AI chatbots, RAG agents and workflow automation for exactly that situation: English-language collaboration, German- and English-language assistants, and an architecture that holds up in a GDPR review.",
          "We take on clearly scoped work your team does not have capacity for: a support agent, an evaluation setup, n8n workflows between CRM and product, or an AI-first MVP.",
        ],
        marketHeading: "Berlin's scale-up reality",
        market: [
          "Berlin scale-ups often grow faster than their support and operations teams. Tickets, onboarding questions and manual handoffs pile up while engineers focus on the core product, and enterprise customers start asking about data processing agreements and AI governance.",
          "The right automation partner ships in weeks, works in your repository and cloud, and leaves documentation behind.",
        ],
        industriesHeading: "Berlin sectors we work with",
        industries: [
          { title: "Fintech and insurtech", body: "Support and onboarding assistants with audit logs, permissions and human approval for sensitive actions." },
          { title: "E-commerce and DTC", body: "Shopping and service assistants, returns automation and Shopify workflows across shop, warehouse and help desk." },
          { title: "SaaS and AI startups", body: "In-product assistants, evaluation pipelines and tool-calling agents connected to your internal APIs." },
        ],
        useCasesHeading: "Typical Berlin projects",
        useCases: [
          { title: "Bilingual support agent", body: "Answers customers in German and English from your knowledge base, creates tickets and hands over with full context." },
          { title: "Prototype to production", body: "We harden an existing AI prototype with better retrieval, tool schemas, monitoring and a regression test suite." },
          { title: "Slack and Teams agents", body: "Internal assistants that answer questions, file tickets and trigger approved n8n workflows." },
        ],
        complianceHeading: "GDPR and the EU AI Act for Berlin companies",
        compliance: [
          "Berlin companies operate under the GDPR and Germany's BDSG, supervised by the Berlin Commissioner for Data Protection and Freedom of Information. For chatbots that means data processing agreements with model and hosting providers, data minimization in prompts and logs, defined retention and a clear privacy notice. We prefer EU hosting and providers that do not train on your data.",
          "The EU AI Act has required AI literacy among staff since February 2025, and its Article 50 transparency obligations (users must know they are talking to an AI) apply from August 2026. Our assistants always identify themselves as AI. This is an engineering summary, not legal advice.",
        ],
        deliveryHeading: "How we work with Berlin teams",
        delivery: [
          "XCLER works remotely from Lahore, Pakistan. Workshops and reviews happen over video in CET business hours, and implementation continues asynchronously with written updates in your Slack or Teams channel.",
          "We work in your GitHub and cloud, following your conventions, and every phase has a written definition of done and measurable quality targets.",
        ],
        faq: [
          { question: "Can we work with you entirely in English?", answer: "Yes. Communication and documentation can be in English, while the assistants themselves speak German, English or both." },
          { question: "Where is data hosted?", answer: "Preferably in the EU and in your own cloud account, with model providers chosen for quality, data terms and data processing agreements." },
          { question: "How fast can a first agent go live?", answer: "A focused single-channel pilot typically takes two to four weeks, including a test set and sign-off." },
          { question: "Do you meet on site in Berlin?", answer: "XCLER works remotely from Lahore, Pakistan; workshops and reviews take place over video." },
        ],
      },
    },
  },
  {
    slug: "muenchen",
    market: "dach",
    kind: "city",
    name: { de: "München", en: "Munich" },
    area: { type: "City", name: "Munich", containedIn: { type: "Country", name: "Germany" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-automation", "/services/ai-chatbots-agents", "/services/shopify-development-germany"],
    caseStudies: ["aegisflow", "overwatch-ai"],
    blogEn: ["bilingual-whatsapp-chatbot-real-estate", "shopify-agency-pricing-costs-munich", "enterprise-multi-agent-systems-2026", "rag-chatbot-company-knowledge"],
    nearby: ["stuttgart", "wien", "zuerich"],
    content: {
      de: {
        metaTitle: "KI-Agentur München: RAG-Agenten & Automation",
        metaDescription:
          "KI-Agenten, RAG-Wissensassistenten und Workflow-Automatisierung für Münchner Versicherer, Industrie, Automotive-Zulieferer und Tech-Teams. DSGVO-konform.",
        h1: "KI-Automatisierung für Unternehmen in München",
        eyebrow: "München · MEZ · remote-first",
        intro: [
          "München verbindet Konzernzentralen aus Versicherung, Automotive und Elektrotechnik mit einem starken Mittelstand und einer der aktivsten Tech-Szenen Deutschlands. Die Anforderungen an KI sind hier hoch: Fachabteilungen wollen spürbare Entlastung, IT-Sicherheit und Einkauf wollen Nachweise. XCLER baut KI-Agenten und Automatisierungen, die beides liefern.",
          "Unser Schwerpunkt in München liegt auf Wissensassistenten über interne Dokumente, Dokumentenverarbeitung in Fachprozessen und der Integration von KI in bestehende Systemlandschaften.",
        ],
        marketHeading: "Konzernanforderungen, Mittelstandstempo",
        market: [
          "Versicherer und Finanzdienstleister in München verarbeiten täglich große Mengen an Schadenmeldungen, Anträgen und Korrespondenz. Automotive-Zulieferer und Maschinenbauer pflegen Spezifikationen, Prüfberichte und Lieferantenkommunikation. Überall gilt: Viel Wissen steckt in Dokumenten, und gute Leute verbringen zu viel Zeit mit Suchen und Abtippen.",
          "Erfolgreiche Projekte starten deshalb klein und messbar, etwa mit einem Dokumententyp oder einer Wissensdomäne, und werden erst nach nachgewiesener Qualität ausgerollt.",
        ],
        industriesHeading: "Münchner Branchen, für die wir bauen",
        industries: [
          { title: "Versicherungen und Finanzdienstleister", body: "Posteingangs- und Schadenklassifikation, Dokumentenextraktion und interne Richtlinien-Assistenten mit Audit-Trail." },
          { title: "Automotive-Zulieferer und Elektrotechnik", body: "Wissensassistenten über Spezifikationen und Prüfberichte, mit Zugriffsrechten pro Projekt und Kunde." },
          { title: "Tech, SaaS und E-Commerce", body: "Support-Agenten, Shopify-Automatisierung und KI-Funktionen in Produkten für Münchner Tech-Teams." },
        ],
        useCasesHeading: "Typische Projekte in München",
        useCases: [
          { title: "Unternehmenswissen per RAG", body: "Ein Assistent beantwortet Fachfragen aus Handbüchern, Richtlinien und Projektdokumenten, immer mit Quellenangabe und Berechtigungsprüfung." },
          { title: "Dokumenten-Agent für Fachprozesse", body: "Liest Anträge, Schadenmeldungen oder Lieferantendokumente, extrahiert Felder, prüft Vollständigkeit und legt Vorgänge zur Freigabe an." },
          { title: "KI-Integration in SAP- und CRM-Landschaften", body: "n8n- oder Make-Workflows verbinden KI-Schritte mit Ihren Systemen über APIs, ohne die führenden Systeme zu umgehen." },
        ],
        complianceHeading: "DSGVO, DORA, TISAX und EU AI Act",
        compliance: [
          "Neben DSGVO und BDSG (Aufsicht für Unternehmen in Bayern: das Bayerische Landesamt für Datenschutzaufsicht) gelten für Versicherer und Finanzunternehmen seit Januar 2025 die Anforderungen des Digital Operational Resilience Act (DORA), einschließlich Steuerung von IKT-Drittdienstleistern. Für Automotive-Zulieferer ist häufig ein TISAX-Label Voraussetzung für den Umgang mit Kundendaten. Wir liefern Architektur- und Datenflussdokumentation, die in diese Prüfungen passt.",
          "Für KI-Systeme gelten zusätzlich die Pflichten des EU AI Act: KI-Kompetenz seit Februar 2025 und Transparenz gegenüber Nutzern ab August 2026. Entscheidungen mit erheblicher Wirkung auf Kunden bleiben in unseren Architekturen bei Menschen.",
        ],
        deliveryHeading: "Zusammenarbeit mit Münchner Unternehmen",
        delivery: [
          DE_REMOTE,
          "Für Konzernumgebungen planen wir die Abstimmung mit IT-Security, Datenschutz und Einkauf von Anfang an ein, denn Freigaben dauern oft länger als die eigentliche Umsetzung.",
        ],
        faq: [
          { question: "Könnt ihr in unserer Azure- oder AWS-Umgebung arbeiten?", answer: "Ja. Wir deployen Retrieval, Workflows und Logs in Ihrer Cloud und nutzen Modellanbieter, die Ihre IT freigegeben hat." },
          { question: "Unterstützt ihr DORA- und TISAX-Anforderungen?", answer: "Wir liefern die technische Dokumentation zu Datenflüssen, Zugriffen und Dienstleistern. Die Bewertung und Zertifizierung liegt bei Ihnen bzw. den Prüfstellen." },
          { question: "Wie messt ihr die Qualität eines Assistenten?", answer: "Mit einem Testset aus echten Fragen und Dokumenten, vereinbarten Zielwerten und laufendem Monitoring nach dem Go-live." },
          { question: "Habt ihr ein Büro in München?", answer: "Nein. XCLER arbeitet remote von Lahore (Pakistan) aus und stimmt sich per Video in Ihren Geschäftszeiten ab." },
        ],
      },
      en: {
        metaTitle: "AI Automation Agency for Munich Companies",
        metaDescription:
          "RAG knowledge assistants, document agents and workflow automation for Munich insurers, automotive suppliers and international tech teams. GDPR-ready.",
        h1: "AI automation for Munich companies",
        eyebrow: "Munich · CET · remote-first",
        intro: [
          "Munich combines corporate headquarters in insurance, automotive and electrical engineering with a strong Mittelstand and many international tech teams that work in English. Expectations for AI are high: business units want real relief, while IT security and procurement want evidence. XCLER builds AI agents and automation that satisfy both.",
          "Our focus for Munich clients is knowledge assistants over internal documents, document processing in core business processes and integrating AI into existing system landscapes.",
        ],
        marketHeading: "Corporate requirements, startup pace",
        market: [
          "Insurers and financial firms process large volumes of claims, applications and correspondence every day. Automotive suppliers and engineering companies maintain specifications, test reports and supplier communication. Knowledge sits in documents, and skilled staff spend too much time searching and retyping.",
          "Successful projects start small and measurable, with one document type or one knowledge domain, and scale only after quality has been proven.",
        ],
        industriesHeading: "Munich sectors we build for",
        industries: [
          { title: "Insurance and financial services", body: "Inbox and claims classification, document extraction and internal policy assistants with audit trails." },
          { title: "Automotive suppliers and engineering", body: "Knowledge assistants over specifications and test reports with access rights per project and customer." },
          { title: "International tech teams", body: "Support agents, commerce automation and AI product features, delivered in English." },
        ],
        useCasesHeading: "Typical Munich projects",
        useCases: [
          { title: "Company knowledge via RAG", body: "Answers specialist questions from manuals, policies and project documents, always with sources and permission checks." },
          { title: "Document agent for business processes", body: "Reads applications, claims or supplier documents, extracts fields, checks completeness and queues cases for approval." },
          { title: "AI inside SAP and CRM landscapes", body: "n8n or Make.com workflows connect AI steps to your systems via APIs without bypassing systems of record." },
        ],
        complianceHeading: "GDPR, DORA, TISAX and the EU AI Act",
        compliance: [
          "Alongside the GDPR and BDSG (supervised in Bavaria by the Bavarian Data Protection Authority for the private sector), insurers and financial firms have been subject to the Digital Operational Resilience Act (DORA) since January 2025, including management of ICT third-party providers. Automotive suppliers often need a TISAX label to handle customer data. We provide architecture and data-flow documentation that fits these assessments.",
          "AI systems also fall under the EU AI Act: AI literacy obligations since February 2025 and user transparency from August 2026. Decisions with significant effects on customers stay with people in our designs.",
        ],
        deliveryHeading: "Working with Munich companies",
        delivery: [
          "XCLER works remotely from Lahore, Pakistan, with workshops and reviews over video in CET business hours and asynchronous implementation in between.",
          "For corporate environments we plan alignment with IT security, data protection and procurement from day one, since approvals often take longer than the build.",
        ],
        faq: [
          { question: "Can you work inside our Azure or AWS environment?", answer: "Yes. Retrieval, workflows and logs run in your cloud, using model providers your IT has approved." },
          { question: "Do you support DORA and TISAX requirements?", answer: "We provide technical documentation on data flows, access and providers. Assessment and certification remain with you and the auditors." },
          { question: "How do you measure assistant quality?", answer: "With a test set of real questions and documents, agreed target values and ongoing monitoring after launch." },
          { question: "Do you have an office in Munich?", answer: "No. XCLER works remotely from Lahore, Pakistan and meets over video during your business hours." },
        ],
      },
    },
  },
  {
    slug: "hamburg",
    market: "dach",
    kind: "city",
    name: { de: "Hamburg" },
    area: { type: "City", name: "Hamburg", containedIn: { type: "Country", name: "Germany" } },
    updatedAt: "2026-12-18",
    services: ["/services/workflow-automation", "/services/ai-chatbots-agents", "/services/wordpress-shopify"],
    caseStudies: ["visapath", "green-navigator"],
    blogEn: ["how-to-choose-n8n-agency", "n8n-vs-make-vs-zapier-2026", "whatsapp-business-automation-ai", "agentic-commerce-autonomous-shopping"],
    nearby: ["berlin", "duesseldorf", "koeln"],
    content: {
      de: {
        metaTitle: "KI-Agentur Hamburg: Logistik, Handel & Medien",
        metaDescription:
          "Workflow-Automatisierung und KI-Agenten für Hamburger Logistik, Außenhandel, E-Commerce und Medienhäuser. n8n, Make.com, RAG – DSGVO-konform.",
        h1: "KI- und Workflow-Automatisierung für Hamburg",
        eyebrow: "Hamburg · MEZ · remote-first",
        intro: [
          "Hamburg lebt vom Hafen, vom Außenhandel und von einer starken Medien- und Agenturszene. Dazu kommen Luftfahrt, ein großer Online-Handel und viele Handelshäuser. Gemeinsam ist diesen Branchen ein hoher Anteil an Kommunikation und Dokumenten: Frachtpapiere, Zollunterlagen, Kundenanfragen, Redaktions- und Freigabeprozesse.",
          "XCLER automatisiert genau diese Abläufe mit n8n- und Make.com-Workflows, Dokumenten-KI und Assistenten, die Anfragen beantworten oder vorbereiten.",
        ],
        marketHeading: "Hafen, Handel und Medien: viel Kommunikation, wenig Struktur",
        market: [
          "Speditionen und Handelshäuser erhalten Statusanfragen, Avise und Dokumente in jedem denkbaren Format. Online-Händler beantworten täglich dieselben Fragen zu Lieferung und Retoure. Verlage und Agenturen koordinieren Inhalte, Freigaben und Kundenreportings über zu viele Tools.",
          "Automatisierung bringt hier vor allem Struktur: Eingänge werden klassifiziert, Daten extrahiert, Systeme aktualisiert und Ausnahmen gezielt an Menschen gegeben.",
        ],
        industriesHeading: "Hamburger Branchen, für die wir bauen",
        industries: [
          { title: "Logistik, Spedition und Hafenwirtschaft", body: "Statusauskünfte, Dokumentenextraktion aus Frachtpapieren und Ausnahme-Alerts zwischen TMS, E-Mail und Kundenportal." },
          { title: "Außenhandel und Großhandel", body: "Bestell- und Auftragsverarbeitung aus E-Mails und PDFs, Lieferantenkommunikation und mehrsprachige Kundenanfragen." },
          { title: "E-Commerce und Handel", body: "Service-Assistenten für Lieferung und Retoure, Shopify-Workflows und WhatsApp-Kundenservice." },
          { title: "Medien, Verlage und Agenturen", body: "Redaktions- und Freigabe-Workflows, Recherche-Assistenten und automatisierte Kundenreportings." },
        ],
        useCasesHeading: "Typische Projekte in Hamburg",
        useCases: [
          { title: "Sendungsstatus-Assistent", body: "Beantwortet „Wo ist meine Sendung?“-Anfragen per Chat oder E-Mail aus Live-Daten und eskaliert Abweichungen an die Disposition." },
          { title: "Dokumenten-Workflow für Frachtpapiere", body: "Extrahiert Daten aus Rechnungen, Packlisten und Frachtbriefen und überträgt sie geprüft in Ihr TMS oder ERP." },
          { title: "Reporting-Automatisierung für Agenturen", body: "n8n holt Daten aus Ad-Plattformen und CRM, erstellt Berichtsentwürfe und legt sie zur Freigabe ab." },
        ],
        complianceHeading: "Datenschutz, E-Rechnung und Hafen-IT",
        compliance: [
          "Hamburger Unternehmen unterliegen DSGVO und BDSG; zuständig ist der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit. Bei Logistikdaten geht es oft um Kontaktdaten von Empfängern und Fahrern, daher setzen wir auf Datenminimierung, Auftragsverarbeitung und EU-Hosting.",
          "Seit Januar 2025 müssen Unternehmen in Deutschland im B2B-Bereich E-Rechnungen (z. B. XRechnung oder ZUGFeRD) empfangen können; die Ausstellungspflicht folgt gestaffelt ab 2027. Wir bauen Workflows, die E-Rechnungen automatisch einlesen, prüfen und an Buchhaltung oder ERP übergeben.",
        ],
        deliveryHeading: "Zusammenarbeit mit Hamburger Teams",
        delivery: [
          DE_REMOTE,
          "Wir beginnen meist mit einer Messung des Ist-Prozesses (Volumen, Bearbeitungszeit, Fehlerquote), damit der Nutzen der Automatisierung belegbar ist.",
        ],
        faq: [
          { question: "Könnt ihr unser TMS anbinden?", answer: "Meist ja, über API, EDI-Schnittstellen, E-Mail oder Dateiaustausch. Die Optionen klären wir im Erstgespräch." },
          { question: "Verarbeitet ihr englische und deutsche Dokumente?", answer: "Ja. Extraktion und Assistenten arbeiten mehrsprachig; die Qualität messen wir pro Sprache und Dokumenttyp." },
          { question: "n8n selbst gehostet oder Cloud?", answer: "Bei sensiblen Daten empfehlen wir selbst gehostetes n8n in Ihrer EU-Cloud, für schnelle Starts kann Make.com sinnvoll sein." },
          { question: "Seid ihr in Hamburg vor Ort?", answer: "XCLER arbeitet remote von Lahore (Pakistan) aus und stimmt sich per Video mit Hamburger Teams ab." },
        ],
      },
    },
  },
  {
    slug: "frankfurt",
    market: "dach",
    kind: "city",
    name: { de: "Frankfurt am Main" },
    area: { type: "City", name: "Frankfurt am Main", containedIn: { type: "Country", name: "Germany" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-automation", "/services/ai-chatbots-agents", "/services/workflow-automation"],
    caseStudies: ["aegisflow", "overwatch-ai"],
    blogEn: ["datev-invoice-automation", "desktop-agent-security-credential-hijacking", "enterprise-agent-platform-integrations", "ai-automation-roi-calculation"],
    nearby: ["koeln", "stuttgart", "duesseldorf"],
    content: {
      de: {
        metaTitle: "KI-Agentur Frankfurt: KI für Finanzbranche",
        metaDescription:
          "KI-Agenten und Prozessautomatisierung für Frankfurter Banken, Fintechs, Versicherer und Beratungen – mit Audit-Trail, DORA-tauglicher Doku und EU-Hosting.",
        h1: "KI-Automatisierung für den Finanzplatz Frankfurt",
        eyebrow: "Frankfurt am Main · MEZ · remote-first",
        intro: [
          "Frankfurt ist Sitz der Europäischen Zentralbank, der BaFin-Wertpapieraufsicht und zahlreicher Banken, Fintechs, Kanzleien und Beratungen. Der Flughafen macht die Region zudem zu einem Logistik- und Rechenzentrumsstandort. KI-Projekte stehen hier unter besonderer Beobachtung: Nachvollziehbarkeit, Auslagerungssteuerung und IT-Sicherheit sind keine Kür, sondern Voraussetzung.",
          "XCLER baut KI-Agenten und Prozessautomatisierung, die sich in diese Governance einfügen: mit Audit-Logs, klaren Berechtigungen, menschlicher Freigabe und einer Dokumentation, die Ihre Kontrollfunktionen lesen können.",
        ],
        marketHeading: "Regulierte Prozesse mit hohem Dokumentenanteil",
        market: [
          "In Banken und Finanzdienstleistern fallen täglich Prüf-, Melde- und Kundenprozesse mit vielen Dokumenten an: KYC-Unterlagen, Kreditanträge, Beschwerden, interne Richtlinien. Beratungen und Kanzleien recherchieren in großen Dokumentbeständen. Oft liegt der größte Hebel nicht im autonomen Agenten, sondern in sauber vorbereiteten Entscheidungen.",
          "Unsere Architekturen trennen deshalb klar zwischen KI-Schritten (lesen, klassifizieren, zusammenfassen) und regelbasierten Schritten (prüfen, buchen, freigeben).",
        ],
        industriesHeading: "Frankfurter Branchen, für die wir bauen",
        industries: [
          { title: "Banken und Finanzdienstleister", body: "Posteingangsklassifikation, KYC-Dokumentenprüfung, Beschwerde-Triage und interne Richtlinien-Assistenten." },
          { title: "Fintechs und Payment", body: "Support-Agenten mit Audit-Trail, Onboarding-Automatisierung und Ausnahme-Workflows für Zahlungsprozesse." },
          { title: "Beratungen und Kanzleien", body: "Recherche-Assistenten über eigene Arbeitsergebnisse, Mandats-Intake und Dokumentenvergleich." },
        ],
        useCasesHeading: "Typische Projekte in Frankfurt",
        useCases: [
          { title: "Richtlinien- und Prozessassistent", body: "Beantwortet Fragen zu internen Arbeitsanweisungen mit Quellenangabe und Versionsstand und protokolliert jede Anfrage." },
          { title: "KYC- und Antragsvorprüfung", body: "Extrahiert Daten aus eingereichten Unterlagen, markiert fehlende oder widersprüchliche Angaben und erstellt eine Zusammenfassung zur Freigabe." },
          { title: "Beschwerde- und Posteingangs-Triage", body: "Klassifiziert Eingänge nach Thema und Dringlichkeit, erkennt Fristen und leitet an die zuständige Einheit weiter." },
        ],
        complianceHeading: "DORA, BaFin-Erwartungen und EU AI Act",
        compliance: [
          "Seit dem 17. Januar 2025 gilt für Finanzunternehmen der Digital Operational Resilience Act (DORA) mit Anforderungen an IKT-Risikomanagement, Vorfallmeldungen und die Steuerung von IKT-Drittdienstleistern. Dazu kommen aufsichtliche Erwartungen der BaFin, etwa aus den MaRisk. KI-Lösungen müssen in Auslagerungs- und Dienstleisterregister passen; wir liefern Architektur, Datenflüsse, Anbieterliste und Exit-Überlegungen als Dokumentation.",
          "Der EU AI Act stuft bestimmte Anwendungen, etwa Kreditwürdigkeitsprüfungen natürlicher Personen, als Hochrisiko-KI ein. Solche Entscheidungen automatisieren wir nicht; unsere Systeme bereiten Informationen vor, die Entscheidung trifft ein Mensch. Das ist eine technische Einordnung, keine Rechtsberatung.",
        ],
        deliveryHeading: "Zusammenarbeit mit Frankfurter Unternehmen",
        delivery: [
          DE_REMOTE,
          "In regulierten Umgebungen stimmen wir uns vor dem ersten Datenzugriff mit Informationssicherheit, Datenschutz und Auslagerungsmanagement ab und arbeiten bevorzugt in Ihrer eigenen Cloud-Umgebung.",
        ],
        faq: [
          { question: "Passt eure Lösung in unser DORA-Dienstleisterregister?", answer: "Wir liefern die nötigen Angaben zu Leistungen, Datenflüssen, Unterauftragnehmern und Standorten. Die Einstufung nehmen Sie vor." },
          { question: "Trefft eure Agenten Kreditentscheidungen?", answer: "Nein. Wir automatisieren Vorbereitung und Prüfung von Unterlagen; Entscheidungen über Kunden bleiben bei Menschen." },
          { question: "Wo laufen die Modelle?", answer: "Bevorzugt in EU-Rechenzentren und in Ihrer Cloud, mit Anbietern, die Ihre Daten nicht für Training nutzen." },
          { question: "Habt ihr ein Büro in Frankfurt?", answer: "Nein. XCLER arbeitet remote von Lahore (Pakistan) aus und stimmt sich per Video mit Ihren Teams ab." },
        ],
      },
    },
  },
  {
    slug: "koeln",
    market: "dach",
    kind: "city",
    name: { de: "Köln" },
    area: { type: "City", name: "Cologne", containedIn: { type: "Country", name: "Germany" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-chatbots-agents", "/services/workflow-automation", "/services/web-development"],
    caseStudies: ["visapath", "overwatch-ai"],
    blogEn: ["how-to-choose-n8n-agency", "voice-multimodal-workflow-automation", "generative-ai-use-cases-sme", "ai-chatbot-cost-2026"],
    nearby: ["duesseldorf", "frankfurt", "hamburg"],
    content: {
      de: {
        metaTitle: "KI-Agentur Köln: Chatbots für Medien & Versicherer",
        metaDescription:
          "KI-Chatbots, Voice-Agenten und Workflow-Automatisierung für Kölner Versicherer, Medienunternehmen, Messe- und Eventveranstalter. DSGVO-konform, remote.",
        h1: "KI-Chatbots und Automatisierung für Köln",
        eyebrow: "Köln · MEZ · remote-first",
        intro: [
          "Köln ist einer der wichtigsten Versicherungsstandorte Deutschlands, ein Zentrum für Fernsehen, Medien und Games und einer der großen Messeplätze Europas. Dazu kommen Chemie und Industrie im Umland. Alle diese Branchen haben viel Kundenkontakt: Versicherte mit Fragen, Zuschauer und Nutzer, Aussteller und Besucher.",
          "XCLER baut für Kölner Unternehmen KI-Chatbots und Voice-Agenten, die diese Anfragen abfangen, sowie Workflows, die Vorgänge im Hintergrund automatisch anstoßen.",
        ],
        marketHeading: "Viel Kundenkontakt, saisonale Spitzen",
        market: [
          "Versicherer erleben Anfragespitzen nach Unwetterereignissen oder zum Jahreswechsel. Messen erzeugen in wenigen Wochen tausende Anfragen von Ausstellern und Besuchern. Medienunternehmen beantworten Zuschauer- und Nutzeranfragen zu Programmen, Abos und Gewinnspielen.",
          "Ein gut trainierter Assistent übernimmt die wiederkehrenden Fragen rund um die Uhr, erkennt Anliegen, die ein Mensch klären muss, und gibt sie mit allen Informationen weiter.",
        ],
        industriesHeading: "Kölner Branchen, für die wir bauen",
        industries: [
          { title: "Versicherungen", body: "Assistenten für Vertrags- und Schadenfragen, Schadenmeldungsstrecken und Posteingangsklassifikation mit Freigabeschritten." },
          { title: "Medien, TV und Games", body: "Zuschauer- und Community-Service, Rechte- und Anfrage-Workflows sowie Recherche-Assistenten über Archive." },
          { title: "Messen und Events", body: "Aussteller-Onboarding, Besucher-FAQ, Fristen-Erinnerungen und mehrsprachige Kommunikation." },
        ],
        useCasesHeading: "Typische Projekte in Köln",
        useCases: [
          { title: "Schadenmeldung per Chat oder Telefon", body: "Ein Assistent nimmt Schäden strukturiert auf, fordert Fotos und Unterlagen an und legt den Vorgang im Bestandssystem zur Bearbeitung an." },
          { title: "Messe-Assistent für Aussteller", body: "Beantwortet Fragen zu Fristen, Standbau und Services aus Ihren Unterlagen und erinnert automatisch an fehlende Angaben." },
          { title: "Voice-Agent für Spitzenzeiten", body: "Nimmt Anrufe bei Überlast an, klärt Standardanliegen, erstellt Tickets und weist zu Beginn darauf hin, dass eine KI spricht." },
        ],
        complianceHeading: "DSGVO, Versicherungsaufsicht und KI-Transparenz",
        compliance: [
          "Kölner Unternehmen unterliegen DSGVO und BDSG; zuständig ist die Landesbeauftragte für Datenschutz und Informationsfreiheit NRW. Bei Versicherern kommen Gesundheitsdaten und besondere Kategorien personenbezogener Daten hinzu, die ausdrückliche Einwilligung oder eine klare Rechtsgrundlage brauchen. Außerdem gelten seit Januar 2025 die DORA-Anforderungen an IKT-Drittdienstleister.",
          "Telefonassistenten müssen offenlegen, dass eine KI spricht und ob aufgezeichnet wird; die Transparenzpflichten des EU AI Act gelten ab August 2026. Wir bauen Ansage, Einwilligung und Übergabe an Menschen fest in den Gesprächsablauf ein.",
        ],
        deliveryHeading: "Zusammenarbeit mit Kölner Teams",
        delivery: [
          DE_REMOTE,
          "Bei saisonalen Anwendungen wie Messen planen wir den Go-live mit Vorlauf, damit der Assistent vor der Spitze getestet und nachgeschärft ist.",
        ],
        faq: [
          { question: "Kann ein Assistent Schadenmeldungen aufnehmen?", answer: "Ja. Er erfasst Angaben strukturiert, fordert Unterlagen an und legt den Vorgang an; die Regulierung entscheidet Ihr Team." },
          { question: "Funktioniert das auch am Telefon?", answer: "Ja, mit Voice-Agenten für eingehende Anrufe, mit KI-Hinweis zu Beginn und Übergabe an Mitarbeitende bei Bedarf." },
          { question: "Welche Sprachen unterstützt ein Messe-Assistent?", answer: "Deutsch und Englisch standardmäßig, weitere Sprachen nach Bedarf; die Qualität testen wir pro Sprache." },
          { question: "Seid ihr in Köln ansässig?", answer: "Nein. XCLER arbeitet remote von Lahore (Pakistan) aus für Kunden in Köln und ganz NRW." },
        ],
      },
    },
  },
  {
    slug: "stuttgart",
    market: "dach",
    kind: "city",
    name: { de: "Stuttgart" },
    area: { type: "City", name: "Stuttgart", containedIn: { type: "Country", name: "Germany" } },
    updatedAt: "2026-12-18",
    services: ["/services/workflow-automation", "/services/ai-automation", "/services/app-development"],
    caseStudies: ["aegisflow", "green-navigator"],
    blogEn: ["alternatives-to-hiring-ai-engineer", "generative-ai-use-cases-sme", "vision-language-action-models-robotics", "ai-agents-vs-workflow-automation"],
    nearby: ["muenchen", "frankfurt", "zuerich"],
    content: {
      de: {
        metaTitle: "KI-Agentur Stuttgart: KI für Mittelstand",
        metaDescription:
          "KI-Assistenten und Workflow-Automatisierung für Stuttgarter Maschinenbauer, Automotive-Zulieferer und Mittelständler – TISAX-taugliche Doku, n8n, EU-Hosting.",
        h1: "KI-Automatisierung für den Mittelstand in Stuttgart",
        eyebrow: "Stuttgart · MEZ · remote-first",
        intro: [
          "Die Region Stuttgart ist geprägt von Fahrzeugbau, Zulieferern, Maschinen- und Anlagenbau und einem dichten Netz an Hidden Champions. Viele dieser Unternehmen haben exzellente Produkte, aber Prozesse, die noch stark auf E-Mail, Excel und das Wissen erfahrener Mitarbeitender setzen, die bald in Rente gehen.",
          "XCLER hilft Stuttgarter Mittelständlern, dieses Wissen zugänglich zu machen und wiederkehrende Abläufe zu automatisieren: mit Wissensassistenten, Dokumenten-KI und n8n-Workflows, die mit ERP und PLM zusammenspielen.",
        ],
        marketHeading: "Fachkräftemangel trifft Dokumentenflut",
        market: [
          "Angebotsanfragen kommen als PDF, Zeichnung oder formlose E-Mail. Servicetechniker suchen in Handbüchern und alten Tickets nach Lösungen. Einkauf und Vertrieb pflegen Daten doppelt in ERP und Tabellen. Gleichzeitig wird es schwerer, Stellen zu besetzen.",
          "KI-Automatisierung lohnt sich hier vor allem dort, wo erfahrene Leute heute Routinearbeit erledigen: Anfragen vorqualifizieren, Daten übertragen, Wissen finden.",
        ],
        industriesHeading: "Stuttgarter Branchen, für die wir bauen",
        industries: [
          { title: "Automotive-Zulieferer", body: "Wissensassistenten über Lastenhefte und Prüfberichte, Lieferantenkommunikation und Reklamations-Workflows." },
          { title: "Maschinen- und Anlagenbau", body: "Service-Assistenten für Techniker, Angebotsvorbereitung aus Anfragen und Ersatzteil-Workflows." },
          { title: "Industrieller Mittelstand und Handel", body: "Auftragserfassung aus E-Mails und PDFs, E-Rechnungs-Workflows und Kundenservice-Automatisierung." },
        ],
        useCasesHeading: "Typische Projekte in Stuttgart",
        useCases: [
          { title: "Service-Wissensassistent", body: "Techniker fragen in natürlicher Sprache und erhalten Antworten aus Handbüchern, Servicefällen und Ersatzteillisten, mit Quelle." },
          { title: "Anfrage-zu-Angebot-Workflow", body: "Liest Anfragen aus E-Mails und Anhängen, extrahiert Mengen und Spezifikationen und bereitet einen Angebotsentwurf im ERP vor." },
          { title: "E-Rechnungseingang automatisieren", body: "XRechnung und ZUGFeRD werden automatisch eingelesen, gegen Bestellungen geprüft und an die Buchhaltung übergeben." },
        ],
        complianceHeading: "TISAX, Cyber Resilience Act und E-Rechnungspflicht",
        compliance: [
          "Zulieferer der Automobilindustrie benötigen häufig ein TISAX-Label für den Umgang mit Kunden- und Prototypendaten. KI-Lösungen müssen sich in dieses Informationssicherheitsmanagement einfügen: definierte Hosting-Standorte, Zugriffskonzepte und dokumentierte Datenflüsse. Für Hersteller vernetzter Produkte bringt der Cyber Resilience Act zusätzliche Pflichten, die schrittweise ab 2026 greifen.",
          "Seit Januar 2025 müssen Unternehmen E-Rechnungen empfangen können, die Pflicht zur Ausstellung folgt gestaffelt ab 2027. Datenschutzrechtlich gelten DSGVO und BDSG; zuständig ist der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg.",
        ],
        deliveryHeading: "Zusammenarbeit mit Stuttgarter Mittelständlern",
        delivery: [
          DE_REMOTE,
          "Wir starten mit einem klar abgegrenzten Prozess und messen vorher und nachher. So entscheiden Geschäftsführung und IT auf Basis eigener Zahlen, ob weiter ausgerollt wird.",
        ],
        faq: [
          { question: "Funktioniert das mit unserem ERP?", answer: "In den meisten Fällen ja, über API, Middleware oder Dateischnittstellen. Das prüfen wir im Erstgespräch." },
          { question: "Bleiben unsere Konstruktionsdaten im Haus?", answer: "Wir können Retrieval und Workflows in Ihrer eigenen Umgebung betreiben und sensible Daten von externen Modellen fernhalten." },
          { question: "Braucht man dafür eigene KI-Experten?", answer: "Nein. Wir übergeben dokumentierte Lösungen mit Runbooks; Ihr Team braucht vor allem Prozesswissen." },
          { question: "Kommt ihr nach Stuttgart?", answer: "XCLER arbeitet remote von Lahore (Pakistan) aus; Workshops und Abstimmungen laufen per Video." },
        ],
      },
    },
  },
  {
    slug: "duesseldorf",
    market: "dach",
    kind: "city",
    name: { de: "Düsseldorf" },
    area: { type: "City", name: "Düsseldorf", containedIn: { type: "Country", name: "Germany" } },
    updatedAt: "2026-12-18",
    services: ["/services/workflow-automation", "/services/ai-chatbots-agents", "/services/web-development"],
    caseStudies: ["visapath", "aegisflow"],
    blogEn: ["how-to-choose-n8n-agency", "n8n-vs-make-vs-zapier-2026", "ai-automation-roi-calculation", "nextjs-vs-wordpress-business-website"],
    nearby: ["koeln", "frankfurt", "hamburg"],
    content: {
      de: {
        metaTitle: "KI-Agentur Düsseldorf: Automation für Beratung",
        metaDescription:
          "Workflow-Automatisierung und KI-Assistenten für Düsseldorfer Beratungen, Werbeagenturen, Mode- und Telekommunikationsunternehmen. n8n, Make.com, DSGVO.",
        h1: "KI-Automatisierung für Düsseldorfer Unternehmen",
        eyebrow: "Düsseldorf · MEZ · remote-first",
        intro: [
          "Düsseldorf ist ein Zentrum für Unternehmensberatung, Werbung und Kommunikation, Mode und Handel, Telekommunikation und internationale Unternehmen, darunter die größte japanische Business-Community Deutschlands. Viele dieser Firmen arbeiten projektbasiert, mehrsprachig und mit Kunden, die schnelle, professionelle Ergebnisse erwarten.",
          "XCLER automatisiert die wiederkehrende Projekt- und Kundenarbeit dahinter: Reporting, Angebots- und Briefing-Prozesse, Wissensmanagement und Kundenservice.",
        ],
        marketHeading: "Projektgeschäft mit vielen Übergaben",
        market: [
          "Agenturen und Beratungen verlieren viel Zeit an Übergaben: Briefings werden abgetippt, Reportings zusammenkopiert, Wissen aus früheren Projekten ist schwer auffindbar. Modehäuser und Händler kämpfen mit Produktdaten, Saisonwechseln und Kundenanfragen über viele Kanäle.",
          "Workflows mit n8n oder Make.com und gezielt eingesetzte KI-Schritte schaffen hier Freiraum für die eigentliche Beratungs- und Kreativarbeit.",
        ],
        industriesHeading: "Düsseldorfer Branchen, für die wir bauen",
        industries: [
          { title: "Unternehmensberatungen", body: "Wissensassistenten über Projektunterlagen, Angebotsvorbereitung und automatisierte Status- und Kundenberichte." },
          { title: "Werbe- und Kommunikationsagenturen", body: "Reporting-Automatisierung über Ad-Plattformen, Briefing-Intake und Freigabe-Workflows." },
          { title: "Mode, Handel und internationale Unternehmen", body: "Produktdaten-Workflows, mehrsprachiger Kundenservice und Shopify- oder ERP-Integrationen." },
        ],
        useCasesHeading: "Typische Projekte in Düsseldorf",
        useCases: [
          { title: "Automatisiertes Kundenreporting", body: "n8n sammelt Daten aus Google Ads, Meta, Analytics und CRM, erstellt Berichtsentwürfe mit Kommentaren und legt sie zur Freigabe ab." },
          { title: "Projektwissen per RAG", body: "Ein Assistent findet Methoden, Vorlagen und Ergebnisse früherer Projekte, mit Berechtigungen pro Mandat." },
          { title: "Mehrsprachiger Service-Assistent", body: "Beantwortet Kundenanfragen auf Deutsch, Englisch und weiteren Sprachen aus geprüften Inhalten und übergibt bei Bedarf." },
        ],
        complianceHeading: "Vertraulichkeit, DSGVO und KI-Nutzung",
        compliance: [
          "Beratungen und Agenturen verarbeiten vertrauliche Kundendaten, oft mit vertraglichen Geheimhaltungspflichten. Wir trennen Daten pro Kunde, setzen Modellanbieter ein, die Inhalte nicht zum Training nutzen, und dokumentieren Datenflüsse für Ihre Kunden-Audits. Aufsichtsbehörde ist die Landesbeauftragte für Datenschutz und Informationsfreiheit NRW.",
          "Für generierte Inhalte gilt: Der EU AI Act verlangt ab August 2026 Transparenz bei KI-Interaktionen und bestimmten KI-generierten Inhalten. Wir bauen Kennzeichnung und menschliche Freigabe in Content- und Reporting-Workflows ein.",
        ],
        deliveryHeading: "Zusammenarbeit mit Düsseldorfer Teams",
        delivery: [
          DE_REMOTE,
          "Für Agenturen und Beratungen arbeiten wir gern in kurzen, fest umrissenen Phasen, damit Automatisierung parallel zum Tagesgeschäft eingeführt werden kann.",
        ],
        faq: [
          { question: "Können wir Automatisierungen für mehrere Kunden nutzen?", answer: "Ja. Wir bauen Workflows mandantenfähig, mit getrennten Daten und Zugängen pro Kunde." },
          { question: "Make.com oder n8n für Agenturen?", answer: "Make.com ist schnell eingerichtet, n8n bietet mehr Kontrolle und Self-Hosting. Wir empfehlen je nach Datenlage und Volumen." },
          { question: "Unterstützt ihr Japanisch oder andere Sprachen?", answer: "Assistenten können mehrsprachig arbeiten; jede zusätzliche Sprache testen wir mit eigenen Beispielen vor dem Go-live." },
          { question: "Habt ihr einen Standort in Düsseldorf?", answer: "Nein. XCLER arbeitet remote von Lahore (Pakistan) aus für Düsseldorfer und NRW-Kunden." },
        ],
      },
    },
  },
  {
    slug: "wien",
    market: "dach",
    kind: "city",
    name: { de: "Wien" },
    area: { type: "City", name: "Vienna", containedIn: { type: "Country", name: "Austria" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-chatbots-agents", "/services/workflow-automation", "/services/web-development"],
    caseStudies: ["visapath", "green-navigator"],
    blogEn: ["offshore-vs-local-ai-agency", "gdpr-compliant-ai-chatbot", "rag-chatbot-company-knowledge", "website-cost-germany-2026"],
    nearby: ["muenchen", "zuerich", "berlin"],
    content: {
      de: {
        metaTitle: "KI-Agentur Wien: Chatbots & Automatisierung",
        metaDescription:
          "KI-Chatbots, RAG-Assistenten und Workflow-Automatisierung für Wiener Unternehmen, Tourismus, Versicherungen und öffentliche Auftraggeber. DSGVO und DSG.",
        h1: "KI-Chatbots und Automatisierung für Wien",
        eyebrow: "Wien · MEZ · remote-first",
        intro: [
          "Wien ist Hauptstadt, Sitz internationaler Organisationen, Drehscheibe für Geschäfte in Mittel- und Osteuropa und eine der meistbesuchten Städte Europas. Dazu kommen Banken, Versicherungen und eine wachsende Start-up-Szene. Viele Wiener Organisationen kommunizieren mehrsprachig und mit hohen Ansprüchen an Servicequalität.",
          "XCLER baut für Wiener Unternehmen KI-Chatbots, Wissensassistenten und Workflows, die österreichisches Datenschutzrecht und die Erwartungen öffentlicher Auftraggeber berücksichtigen.",
        ],
        marketHeading: "Service, Verwaltung und CEE-Geschäft",
        market: [
          "Tourismus und Hotellerie beantworten Gästefragen in vielen Sprachen. Versicherer und Banken mit CEE-Geschäft arbeiten über Ländergrenzen hinweg. Organisationen im öffentlichen Umfeld haben umfangreiche Regelwerke und hohe Anforderungen an Nachvollziehbarkeit.",
          "Für alle gilt: Ein Assistent muss korrekt, transparent und mit klarer Übergabe an Menschen arbeiten, sonst verliert er schnell das Vertrauen der Nutzer.",
        ],
        industriesHeading: "Wiener Branchen, für die wir bauen",
        industries: [
          { title: "Tourismus, Hotellerie und Kultur", body: "Mehrsprachige Gäste- und Besucherassistenten, Buchungsänderungen und Ticketfragen aus geprüften Inhalten." },
          { title: "Versicherungen und Banken mit CEE-Fokus", body: "Posteingangs-Triage, Dokumentenextraktion und mehrsprachige Wissensassistenten für Länderteams." },
          { title: "Öffentliche und öffentlichkeitsnahe Organisationen", body: "Auskunftsassistenten über Regelwerke, Antragsvorprüfung und interne Wissensdatenbanken mit Quellenangabe." },
        ],
        useCasesHeading: "Typische Projekte in Wien",
        useCases: [
          { title: "Mehrsprachiger Gäste- und Bürgerassistent", body: "Beantwortet Fragen auf Deutsch, Englisch und weiteren Sprachen aus freigegebenen Inhalten und verweist bei Unsicherheit an Ansprechpersonen." },
          { title: "Regelwerks-Assistent mit Quellen", body: "Durchsucht Richtlinien, Verordnungen und interne Vorgaben und zeigt immer die zugrunde liegende Fundstelle." },
          { title: "E-Rechnungs- und Belegworkflows", body: "Automatisiert Eingang, Prüfung und Weiterleitung von Rechnungen, inklusive e-Rechnung an öffentliche Auftraggeber." },
        ],
        complianceHeading: "DSGVO, österreichisches DSG und KI-Servicestelle",
        compliance: [
          "In Österreich gilt die DSGVO ergänzt durch das Datenschutzgesetz (DSG); Aufsichtsbehörde ist die Datenschutzbehörde (DSB). Für Chatbots bedeutet das wie in Deutschland: Auftragsverarbeitung, Datenminimierung, Löschkonzepte und eine klare Datenschutzinformation. Wir hosten bevorzugt in der EU.",
          "Bei der RTR ist eine KI-Servicestelle eingerichtet, die Unternehmen zur Umsetzung des EU AI Act informiert. Für Lieferungen an den Bund ist die strukturierte e-Rechnung seit Jahren Pflicht, was Rechnungs-Workflows besonders gut automatisierbar macht. Das ist eine technische Einordnung, keine Rechtsberatung.",
        ],
        deliveryHeading: "Zusammenarbeit mit Wiener Teams",
        delivery: [
          DE_REMOTE,
          "Für öffentliche und öffentlichkeitsnahe Auftraggeber dokumentieren wir Datenflüsse, Anbieter und Barrierefreiheitsaspekte so, dass sie in Vergabe- und Prüfprozesse passen.",
        ],
        faq: [
          { question: "Berücksichtigt ihr österreichisches Datenschutzrecht?", answer: "Ja. Wir planen nach DSGVO und DSG, mit Auftragsverarbeitung, EU-Hosting und dokumentierten Löschfristen." },
          { question: "Können Assistenten osteuropäische Sprachen?", answer: "Moderne Modelle unterstützen viele CEE-Sprachen; wir testen jede Sprache mit echten Beispielen, bevor sie live geht." },
          { question: "Arbeitet ihr für öffentliche Auftraggeber?", answer: "Wir liefern die Dokumentation, die Vergabe- und Prüfprozesse brauchen. Die Teilnahme an Ausschreibungen klären wir im Einzelfall." },
          { question: "Habt ihr ein Büro in Wien?", answer: "Nein. XCLER arbeitet remote von Lahore (Pakistan) aus und betreut österreichische Kunden per Video." },
        ],
      },
    },
  },
  {
    slug: "zuerich",
    market: "dach",
    kind: "city",
    name: { de: "Zürich", en: "Zurich" },
    area: { type: "City", name: "Zurich", containedIn: { type: "Country", name: "Switzerland" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-automation", "/services/ai-chatbots-agents", "/services/workflow-automation"],
    caseStudies: ["aegisflow", "overwatch-ai"],
    blogEn: ["offshore-vs-local-ai-agency", "gdpr-compliant-ai-chatbot", "open-weight-frontier-parity-distillation", "enterprise-agent-platform-integrations"],
    nearby: ["muenchen", "stuttgart", "wien"],
    content: {
      de: {
        metaTitle: "KI-Agentur Zürich: KI-Agenten nach revDSG",
        metaDescription:
          "KI-Agenten, RAG-Assistenten und Automatisierung für Zürcher Banken, Versicherer, Pharma- und Tech-Teams – nach revDSG, mit Swiss- oder EU-Hosting.",
        h1: "KI-Automatisierung für Unternehmen in Zürich",
        eyebrow: "Zürich · MEZ · remote-first",
        intro: [
          "Zürich ist der wichtigste Finanzplatz der Schweiz, Standort großer Versicherer und Rückversicherer, internationaler Tech-Engineering-Teams und Ausgangspunkt für Pharma- und Life-Sciences-Unternehmen in der Region. Zürcher Organisationen erwarten Präzision, Vertraulichkeit und Klarheit darüber, wo Daten verarbeitet werden.",
          "XCLER baut KI-Agenten, Wissensassistenten und Automatisierungen für Schweizer Unternehmen, abgestimmt auf das revidierte Datenschutzgesetz, FINMA-Erwartungen und mehrsprachige Teams.",
        ],
        marketHeading: "Vertraulichkeit als Grundanforderung",
        market: [
          "Banken, Vermögensverwalter und Versicherer in Zürich verarbeiten sensible Kundendaten und unterliegen strengen Anforderungen an Auslagerung und Datenstandort. Pharma- und Engineering-Teams schützen geistiges Eigentum. Gleichzeitig arbeiten viele Teams auf Englisch und bedienen Kunden auf Deutsch, Französisch und Italienisch.",
          "KI-Projekte gelingen hier, wenn Datenstandort, Anbieterwahl und Berechtigungen von Anfang an transparent geplant werden.",
        ],
        industriesHeading: "Zürcher Branchen, für die wir bauen",
        industries: [
          { title: "Banken und Vermögensverwaltung", body: "Interne Wissensassistenten, Dokumentenvorprüfung und Posteingangs-Triage mit lückenlosem Audit-Trail." },
          { title: "Versicherungen und Rückversicherung", body: "Analyse- und Rechercheassistenten über Verträge und Berichte, Schaden-Intake und Reporting-Workflows." },
          { title: "Pharma, Life Sciences und Tech", body: "SOP- und Wissensassistenten, Engineering-Dokumentation und Support-Agenten für internationale Teams." },
        ],
        useCasesHeading: "Typische Projekte in Zürich",
        useCases: [
          { title: "Mehrsprachiger Wissensassistent", body: "Beantwortet Fragen auf Deutsch, Englisch und Französisch aus denselben Quellen, mit Fundstelle und Berechtigungsprüfung." },
          { title: "Dokumentenvorprüfung für Onboarding", body: "Extrahiert und prüft Angaben aus Unterlagen, markiert Lücken und bereitet eine Zusammenfassung zur Freigabe vor." },
          { title: "Private Deployments mit Open-Weight-Modellen", body: "Wo Daten das Haus nicht verlassen dürfen, setzen wir Open-Weight-Modelle in Ihrer Infrastruktur oder bei Schweizer Hostern ein." },
        ],
        complianceHeading: "revDSG, FINMA und EU AI Act aus Schweizer Sicht",
        compliance: [
          "Seit dem 1. September 2023 gilt in der Schweiz das revidierte Datenschutzgesetz (revDSG, auch nDSG). Es verlangt unter anderem Transparenz über Datenbearbeitungen, ein Verzeichnis der Bearbeitungstätigkeiten (mit Ausnahmen für kleinere Unternehmen), Datenschutz-Folgenabschätzungen bei hohem Risiko und Regeln für die Bekanntgabe ins Ausland; Aufsicht ist der EDÖB. Für Banken und Versicherer kommen die FINMA-Vorgaben zu Auslagerungen hinzu.",
          "Der EU AI Act gilt für Schweizer Unternehmen, wenn KI-Systeme in der EU angeboten werden oder ihre Ergebnisse dort genutzt werden. Der Bundesrat hat 2025 entschieden, die KI-Konvention des Europarats zu ratifizieren und das Schweizer Recht sektoriell anzupassen. Wir planen Hosting in der Schweiz oder der EU und dokumentieren Anbieter und Datenflüsse. Das ist eine technische Einordnung, keine Rechtsberatung.",
        ],
        deliveryHeading: "Zusammenarbeit mit Zürcher Teams",
        delivery: [
          DE_REMOTE,
          "Für Schweizer Kunden klären wir Datenstandort, Auslagerungsanforderungen und Sprachen bereits im Discovery, damit die Architektur nicht später umgebaut werden muss.",
        ],
        faq: [
          { question: "Können die Daten in der Schweiz bleiben?", answer: "Ja. Wir können Retrieval und Workflows bei Schweizer Hostern oder in Ihrer Infrastruktur betreiben und bei Bedarf Open-Weight-Modelle lokal einsetzen." },
          { question: "Ist das revDSG-konform?", answer: "Wir gestalten Datenflüsse nach revDSG-Grundsätzen und liefern die Dokumentation für Ihr Bearbeitungsverzeichnis. Die rechtliche Beurteilung liegt bei Ihnen." },
          { question: "Unterstützt ihr Französisch und Italienisch?", answer: "Ja. Assistenten können mehrsprachig arbeiten; die Qualität prüfen wir pro Sprache mit echten Beispielen." },
          { question: "Habt ihr ein Büro in Zürich?", answer: "Nein. XCLER arbeitet remote von Lahore (Pakistan) aus und betreut Schweizer Kunden per Video." },
        ],
      },
      en: {
        metaTitle: "AI Automation Agency for Zurich Companies",
        metaDescription:
          "AI agents, RAG assistants and automation for Zurich banks, insurers, pharma and tech teams, designed for the revised Swiss FADP with Swiss or EU hosting.",
        h1: "AI automation for Zurich companies",
        eyebrow: "Zurich · CET · remote-first",
        intro: [
          "Zurich is Switzerland's leading financial center, home to major insurers and reinsurers, international engineering teams and a gateway to the region's pharma and life sciences companies. Many teams work in English while serving clients in German, French and Italian, and every organization wants clarity about where data is processed.",
          "XCLER builds AI agents, knowledge assistants and automation for Swiss companies, aligned with the revised Federal Act on Data Protection, FINMA expectations and multilingual teams.",
        ],
        marketHeading: "Confidentiality as a baseline",
        market: [
          "Banks, wealth managers and insurers in Zurich process sensitive client data and face strict requirements on outsourcing and data location. Pharma and engineering teams protect intellectual property. AI projects succeed when data location, provider choice and permissions are planned transparently from the start.",
          "For international teams, English-language collaboration with multilingual assistants is often the most practical setup.",
        ],
        industriesHeading: "Zurich sectors we build for",
        industries: [
          { title: "Banking and wealth management", body: "Internal knowledge assistants, document pre-checks and inbox triage with complete audit trails." },
          { title: "Insurance and reinsurance", body: "Research assistants over contracts and reports, claims intake and reporting workflows." },
          { title: "Pharma, life sciences and tech", body: "SOP and knowledge assistants, engineering documentation and support agents for international teams." },
        ],
        useCasesHeading: "Typical Zurich projects",
        useCases: [
          { title: "Multilingual knowledge assistant", body: "Answers in German, English and French from the same sources, with citations and permission checks." },
          { title: "Onboarding document pre-check", body: "Extracts and checks information from submitted documents, flags gaps and prepares a summary for approval." },
          { title: "Private deployments with open-weight models", body: "Where data may not leave your environment, we run open-weight models in your infrastructure or with Swiss hosting providers." },
        ],
        complianceHeading: "Revised FADP, FINMA and the EU AI Act",
        compliance: [
          "Switzerland's revised Federal Act on Data Protection (revFADP) has applied since September 1, 2023. It requires transparency about processing, records of processing activities (with exemptions for smaller companies), data protection impact assessments for high-risk processing and safeguards for transfers abroad, supervised by the FDPIC. Banks and insurers must also meet FINMA's outsourcing requirements.",
          "The EU AI Act applies to Swiss companies when AI systems are offered in the EU or their output is used there. In 2025 the Federal Council decided to ratify the Council of Europe's AI Convention and adapt Swiss law sector by sector. We plan Swiss or EU hosting and document providers and data flows. This is an engineering summary, not legal advice.",
        ],
        deliveryHeading: "Working with Zurich teams",
        delivery: [
          "XCLER works remotely from Lahore, Pakistan, with workshops and reviews over video in CET business hours and asynchronous implementation in between.",
          "For Swiss clients we settle data location, outsourcing requirements and languages during discovery, so the architecture does not need rework later.",
        ],
        faq: [
          { question: "Can data stay in Switzerland?", answer: "Yes. Retrieval and workflows can run with Swiss hosting providers or in your infrastructure, with open-weight models deployed locally where needed." },
          { question: "Is this compliant with the revised FADP?", answer: "We design data flows according to revFADP principles and provide documentation for your records of processing. The legal assessment is yours." },
          { question: "Do you support French and Italian?", answer: "Yes. Assistants can work in several languages, with quality checked per language on real examples." },
          { question: "Do you have an office in Zurich?", answer: "No. XCLER works remotely from Lahore, Pakistan and serves Swiss clients over video." },
        ],
      },
    },
  },
];
