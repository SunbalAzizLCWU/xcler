import type { GeoPlace } from "./types";

const ET_DELIVERY =
  "XCLER has no office in Florida and does not pretend to. We deliver remotely from Lahore, Pakistan: discovery calls, workshops and demos are booked inside Eastern Time business hours, and build work continues asynchronously with written updates, so most mornings start with progress to review.";

export const floridaPlaces: GeoPlace[] = [
  {
    slug: "florida",
    market: "us",
    kind: "state",
    name: { en: "Florida" },
    area: { type: "State", name: "Florida", containedIn: { type: "Country", name: "United States" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-chatbots-agents", "/services/workflow-automation", "/services/ai-automation", "/services/web-development"],
    caseStudies: ["aegisflow", "visapath"],
    blogEn: ["dental-practice-ai-receptionist", "offshore-vs-local-ai-agency", "ai-chatbot-cost-2026", "whatsapp-business-automation-ai", "ai-automation-roi-calculation"],
    nearby: ["miami", "tampa", "orlando", "jacksonville"],
    content: {
      en: {
        metaTitle: "AI Automation Agency for Florida Companies",
        metaDescription:
          "AI chatbots, voice agents and n8n or Make.com workflows for Florida teams in hospitality, real estate, logistics and finance. Remote delivery on Eastern Time.",
        h1: "AI automation for Florida businesses",
        eyebrow: "Florida · Eastern Time · remote delivery",
        intro: [
          "Florida companies tend to have the same operational pattern: high inbound volume, seasonal peaks and a customer base that does not always speak English first. Hotels, property managers, clinics, freight forwarders and financial back offices all feel it. XCLER builds the AI chatbots, voice agents and n8n or Make.com workflows that absorb that volume without adding headcount for every peak.",
          "This page covers the state-level picture: what we typically automate for Florida teams, which Florida laws shape the build, and how remote delivery works across the Eastern Time zone. City pages for Miami, Tampa, Orlando and Jacksonville go deeper into each local market.",
        ],
        marketHeading: "Why automation pays off quickly in Florida",
        market: [
          "Florida's economy leans on sectors where every unanswered message is lost revenue: tourism and hospitality, residential and commercial real estate, healthcare, logistics through the state's seaports, and financial services operations. Demand is uneven by design. Snowbird season, hurricane season, convention calendars and school holidays all create spikes that are expensive to staff for and painful to miss.",
          "Automation is a good fit when the work is repetitive but the stakes are real: qualifying a lead at 11 pm, rescheduling a showing, confirming a booking, routing a shipment exception or answering the same policy question for the fortieth time that day.",
        ],
        industriesHeading: "Florida sectors we design for",
        industries: [
          { title: "Hospitality and tourism", body: "Multilingual guest messaging, booking changes, upsells and FAQ deflection that keeps front-desk teams focused on guests in front of them." },
          { title: "Real estate and property management", body: "Lead qualification from portals and ads, showing scheduling, tenant maintenance intake and CRM updates without manual copy-paste." },
          { title: "Logistics and trade", body: "Document intake, shipment status updates and exception routing between carriers, customers and internal ops tools." },
          { title: "Healthcare and financial services operations", body: "Intake forms, appointment reminders and back-office document processing with audit logs and human review for sensitive steps." },
        ],
        useCasesHeading: "What we typically build for Florida teams",
        useCases: [
          { title: "English and Spanish website and WhatsApp assistants", body: "RAG chatbots grounded in your own policies, listings or service catalog, answering in the visitor's language and handing over to a person with full context." },
          { title: "AI voice agents for overflow calls", body: "Agents that pick up after hours or during peaks, collect structured details and book or escalate, with clear disclosure that the caller is speaking with an AI." },
          { title: "Lead-to-CRM automation", body: "n8n or Make.com flows that enrich, score and route every inquiry into HubSpot, GoHighLevel, Salesforce or Pipedrive within seconds." },
          { title: "Seasonal operations runbooks", body: "Automations that switch messaging, staffing alerts and booking rules for hurricane watches, peak season or event weeks." },
        ],
        complianceHeading: "Florida rules that shape an AI build",
        compliance: [
          "The Florida Digital Bill of Rights (FDBR) took effect on July 1, 2024, but its core obligations only reach very large companies (the main trigger is more than $1 billion in global annual revenue plus additional criteria). Most Florida SMBs are outside it. What does apply broadly is the Florida Information Protection Act (FIPA, s. 501.171), which requires reasonable security measures for personal information and breach notification to affected Floridians within 30 days. We design chatbots and workflows with data minimization, encrypted storage and access logs so that obligation stays manageable.",
          "Outbound calling and texting need extra care. The Florida Telephone Solicitation Act (FTSA) restricts automated sales calls and texts without prior express written consent, and at the federal level the FCC confirmed in 2024 that AI-generated voices count as artificial voices under the TCPA. We therefore build voice agents for inbound and consented follow-up use cases and keep consent records in your CRM. This is engineering practice, not legal advice; your counsel should confirm the final setup.",
        ],
        deliveryHeading: "How remote delivery works for Florida",
        delivery: [
          ET_DELIVERY,
          "A typical first project is a two-to-four-week pilot on one high-volume channel, with an evaluation set built from your real questions before anything goes live. After launch you get runbooks, monitoring and a named handover so your team owns the system.",
        ],
        faq: [
          { question: "Do you have an office in Florida?", answer: "No. XCLER works remotely from Lahore, Pakistan, for Florida clients and schedules calls in Eastern Time. We do not list local addresses we do not have." },
          { question: "Does the Florida Digital Bill of Rights apply to my chatbot?", answer: "Usually not for small and mid-sized companies, because the FDBR targets businesses with more than $1 billion in global revenue. The Florida Information Protection Act and federal rules such as the TCPA still matter, so we build with security and consent in mind." },
          { question: "Can the assistant answer in Spanish?", answer: "Yes. Assistants can detect the language and answer in English or Spanish from the same knowledge base, and hand over to a bilingual team member when needed." },
          { question: "What does a first project cost?", answer: "It depends on channels and integrations. Our pricing page lists starting packages; a scoped pilot quote follows a free discovery call." },
        ],
      },
    },
  },
  {
    slug: "miami",
    market: "us",
    kind: "city",
    parent: "florida",
    name: { en: "Miami" },
    area: { type: "City", name: "Miami", containedIn: { type: "State", name: "Florida" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-chatbots-agents", "/services/workflow-automation", "/services/web-development"],
    caseStudies: ["aegisflow", "visapath"],
    blogEn: ["bilingual-whatsapp-chatbot-real-estate", "whatsapp-business-automation-ai", "rag-chatbot-company-knowledge", "agentic-commerce-autonomous-shopping"],
    nearby: ["tampa", "orlando", "jacksonville"],
    content: {
      en: {
        metaTitle: "AI Automation Agency for Miami Teams",
        metaDescription:
          "Bilingual English and Spanish AI chatbots, WhatsApp agents and workflow automation for Miami real estate, hospitality, trade and fintech teams.",
        h1: "AI chatbots and automation for Miami companies",
        eyebrow: "Miami · Eastern Time · English and Spanish",
        intro: [
          "Miami runs on two languages and on WhatsApp. Buyers from Latin America message a broker before they ever fill out a form, hotel guests expect an answer at midnight, and import-export teams juggle documents across time zones from Bogotá to Madrid. XCLER builds bilingual AI assistants and automations that work the way Miami already communicates.",
          "We are a remote AI automation agency. That means no Brickell office to visit, but a team that ships production chatbots, voice agents and n8n or Make.com workflows, and schedules every call in your Eastern Time business hours.",
        ],
        marketHeading: "The Miami context: bilingual, mobile-first, international",
        market: [
          "Miami-Dade is one of the most international business markets in the United States: a hub for Latin American trade and banking, a cruise and hospitality center, a real estate market with a large share of international buyers, and a growing base of venture-backed startups and fintech companies that relocated during the last few years.",
          "For automation, that mix creates specific requirements: answers in English and Spanish (sometimes Portuguese), WhatsApp as a primary channel, lead sources spread across portals, Instagram and referrals, and buyers who expect speed over formality.",
        ],
        industriesHeading: "Miami industries we build for",
        industries: [
          { title: "Luxury and international real estate", body: "Pre-qualification of international buyers, listing Q&A grounded in your MLS data and instant routing to the right agent." },
          { title: "Hospitality, cruise and events", body: "Guest messaging, reservation changes and concierge-style answers in several languages, synchronized with your booking system." },
          { title: "Trade, logistics and import-export", body: "Document extraction from invoices and bills of lading, status updates to clients and exception alerts for your ops team." },
          { title: "Fintech and startups", body: "Support deflection, onboarding assistants and internal knowledge bots with audit trails suitable for regulated products." },
        ],
        useCasesHeading: "Typical Miami projects",
        useCases: [
          { title: "WhatsApp Business lead assistant", body: "Answers listing or service questions in English or Spanish, captures budget and timeline, and books a call directly into the agent's calendar." },
          { title: "Bilingual RAG knowledge assistant", body: "One knowledge base, two languages: policies, listings or product docs answered with citations, so staff and customers get the same facts." },
          { title: "Document-to-CRM workflows", body: "n8n flows that read PDFs and emails, extract the fields you care about and create or update records without manual entry." },
        ],
        complianceHeading: "Privacy, consent and messaging rules in Miami",
        compliance: [
          "Most Miami SMBs are not in scope of the Florida Digital Bill of Rights, which targets companies with more than $1 billion in global revenue. The Florida Information Protection Act still requires reasonable security for customer data and breach notice within 30 days, and international clients may bring their own expectations, for example GDPR when you sell to European buyers or LGPD for Brazilian residents.",
          "WhatsApp and SMS automations must respect opt-in rules: Meta's WhatsApp Business policies, the federal TCPA and the Florida Telephone Solicitation Act for marketing messages. We build consent capture and opt-out handling into the flow instead of bolting them on later.",
        ],
        deliveryHeading: "Working with XCLER from Miami",
        delivery: [
          ET_DELIVERY,
          "Because Miami teams often run lean, we keep the scope tight: one channel, one language pair and one CRM integration first, then expand once the assistant has proven it answers correctly.",
        ],
        faq: [
          { question: "Can one chatbot handle English and Spanish?", answer: "Yes. The assistant detects the language of each message and answers from the same knowledge base, so you maintain one source of truth instead of two bots." },
          { question: "Do you integrate with WhatsApp Business?", answer: "Yes, through the official WhatsApp Business Platform. We set up templates, opt-in capture and handover to a human inbox." },
          { question: "Are you based in Miami?", answer: "No. XCLER is a remote agency operating from Lahore, Pakistan. We work on Eastern Time for Miami clients and are transparent that there is no local office." },
          { question: "Can you connect to our real estate CRM?", answer: "Usually yes. We connect via API or n8n and Make.com to common CRMs such as Follow Up Boss, HubSpot, GoHighLevel and Salesforce." },
        ],
      },
    },
  },
  {
    slug: "tampa",
    market: "us",
    kind: "city",
    parent: "florida",
    name: { en: "Tampa" },
    area: { type: "City", name: "Tampa", containedIn: { type: "State", name: "Florida" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-automation", "/services/workflow-automation", "/services/ai-chatbots-agents"],
    caseStudies: ["aegisflow", "overwatch-ai"],
    blogEn: ["dental-practice-ai-receptionist", "ai-agents-vs-workflow-automation", "enterprise-agent-platform-integrations", "desktop-agent-security-credential-hijacking"],
    nearby: ["orlando", "miami", "jacksonville"],
    content: {
      en: {
        metaTitle: "AI Automation Agency for Tampa Bay",
        metaDescription:
          "AI agents and workflow automation for Tampa Bay financial services, insurance, healthcare and defense-adjacent teams, built with audit logs and human review.",
        h1: "AI automation for Tampa Bay operations teams",
        eyebrow: "Tampa Bay · Eastern Time · remote delivery",
        intro: [
          "Tampa Bay has quietly become a back-office and operations capital: financial services and insurance shared-service centers, healthcare systems, cybersecurity firms and the contractor ecosystem around MacDill Air Force Base. The work there is process-heavy, document-heavy and audited. XCLER builds AI agents and workflow automation that reduce that load while keeping a clear trail of who approved what.",
          "We deliver remotely on Eastern Time, with an engineering approach that suits regulated operations: evaluation before launch, human review on sensitive steps and documentation your compliance team can read.",
        ],
        marketHeading: "Where Tampa Bay teams lose time",
        market: [
          "Operations centers in banking, insurance and healthcare spend a large share of their day on classification and routing: which queue does this email belong to, which policy applies, which fields are missing from this claim. These are ideal tasks for a combination of LLM classification and deterministic workflows.",
          "At the same time, Tampa's security-conscious employers (including defense contractors and cybersecurity companies) need automation that does not leak data into consumer tools. That pushes the architecture toward controlled model providers, private retrieval and strict access scopes.",
        ],
        industriesHeading: "Tampa Bay sectors we support",
        industries: [
          { title: "Banking, insurance and shared services", body: "Email and document triage, claim intake, KYC document checks and case summaries for human reviewers." },
          { title: "Healthcare operations", body: "Referral and intake processing, scheduling assistants and patient communication flows with minimum-necessary data access." },
          { title: "Cybersecurity and defense-adjacent firms", body: "Internal knowledge assistants and ticket automation deployed with private infrastructure and strict access control." },
        ],
        useCasesHeading: "Typical Tampa Bay projects",
        useCases: [
          { title: "Intelligent inbox and case routing", body: "Classify incoming emails and portal requests, extract key fields and route them to the right queue in your ticketing or CRM system." },
          { title: "Claims and document processing agents", body: "Read submitted documents, flag missing information and draft a case summary that a human approves before anything is sent." },
          { title: "Internal policy assistant", body: "A RAG assistant over procedures and policy manuals that answers staff questions with citations and logs every query." },
        ],
        complianceHeading: "Compliance in a regulated operations market",
        compliance: [
          "Financial institutions in Tampa work under the Gramm-Leach-Bliley Act and its Safeguards Rule, healthcare teams under HIPAA, and every Florida business holding personal data under the Florida Information Protection Act and its 30-day breach notification requirement. We scope data flows early, avoid sending protected data to models that are not covered by the right agreements, and keep human approval on decisions that affect customers.",
          "For defense-adjacent work we do not handle classified or export-controlled data; projects stay on unclassified business processes, and we document hosting locations and access so your security team can assess them.",
        ],
        deliveryHeading: "Delivery model for Tampa teams",
        delivery: [
          "XCLER has no Tampa office. Workshops and status calls run inside Eastern Time business hours, and engineering continues asynchronously with written updates in your Slack or Teams channel.",
          "Projects start with a process map and an evaluation set of real (anonymized) cases. We only move an agent into production when it meets the accuracy threshold you agree on, and we keep monitoring after launch.",
        ],
        faq: [
          { question: "Can you work under a BAA for healthcare data?", answer: "We design around HIPAA requirements and use model and hosting providers that offer BAAs where PHI is involved. Whether a BAA with XCLER is needed depends on the data flow; we clarify that during scoping." },
          { question: "Do you use our data to train models?", answer: "No. We use providers and settings where your data is not used for model training, and we document that in the architecture notes." },
          { question: "Is a Tampa office visit possible?", answer: "XCLER works remotely and has no local office. Everything from discovery to handover is done over video and shared workspaces." },
          { question: "How long does a first automation take?", answer: "A focused triage or document workflow typically takes two to five weeks including evaluation, depending on integrations and review requirements." },
        ],
      },
    },
  },
  {
    slug: "orlando",
    market: "us",
    kind: "city",
    parent: "florida",
    name: { en: "Orlando" },
    area: { type: "City", name: "Orlando", containedIn: { type: "State", name: "Florida" } },
    updatedAt: "2026-12-18",
    services: ["/services/ai-chatbots-agents", "/services/workflow-automation", "/services/app-development"],
    caseStudies: ["visapath", "green-navigator"],
    blogEn: ["offshore-vs-local-ai-agency", "voice-multimodal-workflow-automation", "ai-chatbot-cost-2026", "generative-ai-use-cases-sme"],
    nearby: ["tampa", "jacksonville", "miami"],
    content: {
      en: {
        metaTitle: "AI Chatbots and Automation for Orlando",
        metaDescription:
          "AI guest assistants, voice agents and event workflows for Orlando hospitality, attractions, conventions and simulation companies. Remote delivery on ET.",
        h1: "AI assistants and automation for Orlando businesses",
        eyebrow: "Orlando · Eastern Time · remote delivery",
        intro: [
          "Orlando hosts tens of millions of visitors a year, one of the largest convention centers in the United States and a modeling, simulation and training cluster that grew up around the Central Florida Research Park. Each of these creates a different automation problem: guest questions at scale, event logistics with hard deadlines, and technical documentation that engineers struggle to search.",
          "XCLER builds the AI assistants and workflows behind those problems, remotely and on Eastern Time, with the evaluation and handover discipline that keeps a public-facing bot from embarrassing your brand.",
        ],
        marketHeading: "Orlando's automation profile",
        market: [
          "Hospitality and attractions dominate the local economy: hotels, vacation rentals, ticketing, tours and restaurants that all answer the same pre-arrival questions in several languages. Conventions add bursts of exhibitor and attendee communication with fixed dates and no tolerance for missed messages.",
          "Behind the tourism front, Orlando also has a strong technical base in simulation, training and aerospace suppliers, plus a large university talent pipeline. These teams need internal tools more than chatbots: searchable engineering knowledge, proposal support and automated reporting.",
        ],
        industriesHeading: "Orlando sectors we build for",
        industries: [
          { title: "Hotels, vacation rentals and attractions", body: "Pre-arrival and in-stay assistants, booking modifications, upsell offers and review-request workflows tied to your PMS." },
          { title: "Conventions and event organizers", body: "Exhibitor onboarding, attendee FAQs, badge and schedule questions and deadline reminders automated across email and chat." },
          { title: "Simulation, training and engineering firms", body: "RAG assistants over technical manuals and past proposals, with access control per project and team." },
        ],
        useCasesHeading: "Typical Orlando projects",
        useCases: [
          { title: "Multilingual guest assistant", body: "Answers parking, check-in, ticket and accessibility questions in the guest's language from your verified content, and escalates edge cases to staff." },
          { title: "Event operations automation", body: "n8n or Make.com flows that collect exhibitor forms, chase missing items, update your event platform and alert coordinators about blockers." },
          { title: "After-hours voice agent", body: "Handles overflow reservation and information calls, books simple changes and creates a ticket for anything complex, with AI disclosure at the start of the call." },
        ],
        complianceHeading: "Guest data, payments and consent",
        compliance: [
          "Hospitality assistants touch personal data and sometimes payment questions. We keep card data out of chat entirely (payments go through your PCI-compliant provider), store only what the conversation needs and apply the Florida Information Protection Act's security and 30-day breach notification expectations to the data that is stored.",
          "International visitors bring their own privacy expectations, notably GDPR for European guests, so assistants show a clear privacy notice and avoid unnecessary profiling. Outbound text campaigns follow TCPA and Florida Telephone Solicitation Act consent rules.",
        ],
        deliveryHeading: "How we work with Orlando teams",
        delivery: [
          "XCLER is a remote agency with no Orlando office. Calls take place within Eastern Time business hours, and we plan launches around your season: assistants go live and are tuned before peak periods, not during them.",
          "Each launch includes a test set of real guest or attendee questions, a human handover path and a dashboard showing what the assistant answered, deflected or escalated.",
        ],
        faq: [
          { question: "Can the assistant connect to our property management system?", answer: "In most cases, yes, via the PMS API or through n8n and Make.com. We confirm the integration options during discovery." },
          { question: "Which languages can a guest assistant support?", answer: "English and Spanish are standard, and other languages such as Portuguese can be added. Quality is checked per language with a test set before launch." },
          { question: "Do you handle payments in chat?", answer: "No. We link to your existing PCI-compliant checkout so card data never passes through the assistant." },
          { question: "Do you have staff in Orlando?", answer: "No. XCLER delivers remotely from Lahore, Pakistan, and is transparent about it; all collaboration happens online in Eastern Time." },
        ],
      },
    },
  },
  {
    slug: "jacksonville",
    market: "us",
    kind: "city",
    parent: "florida",
    name: { en: "Jacksonville" },
    area: { type: "City", name: "Jacksonville", containedIn: { type: "State", name: "Florida" } },
    updatedAt: "2026-12-18",
    services: ["/services/workflow-automation", "/services/ai-automation", "/services/app-development"],
    caseStudies: ["aegisflow", "green-navigator"],
    blogEn: ["how-to-choose-n8n-agency", "n8n-vs-make-vs-zapier-2026", "ai-automation-roi-calculation", "enterprise-multi-agent-systems-2026"],
    nearby: ["orlando", "tampa", "miami"],
    content: {
      en: {
        metaTitle: "Workflow Automation for Jacksonville Teams",
        metaDescription:
          "n8n and Make.com workflows plus AI document agents for Jacksonville logistics, rail, fintech and healthcare operations. Remote delivery on Eastern Time.",
        h1: "Workflow and AI automation for Jacksonville",
        eyebrow: "Jacksonville · Eastern Time · remote delivery",
        intro: [
          "Jacksonville is a logistics and financial technology city. The port, a dense rail and interstate network and several distribution centers move freight through Northeast Florida, while large payments, title and financial services companies run major operations there. Healthcare and the Navy round out a workforce that is heavy on process and documentation.",
          "XCLER helps Jacksonville teams turn that documentation into data and those processes into workflows: n8n and Make.com automations, AI document agents and internal tools, delivered remotely on Eastern Time.",
        ],
        marketHeading: "Process-heavy work, ready for automation",
        market: [
          "Freight and distribution teams handle bills of lading, rate confirmations, proof-of-delivery photos and carrier emails that rarely arrive in the same format twice. Fintech and title operations handle forms, identity documents and reconciliations. Both groups share the same pain: skilled people re-keying information between systems.",
          "That makes Jacksonville a strong fit for document AI combined with deterministic workflows: the model reads and classifies, the workflow validates against your rules and writes into your systems, and a person reviews anything uncertain.",
        ],
        industriesHeading: "Jacksonville sectors we support",
        industries: [
          { title: "Freight, port and rail logistics", body: "Shipment document extraction, carrier communication, ETA updates and exception alerts across TMS, email and customer portals." },
          { title: "Fintech, payments and title services", body: "Document intake and validation, reconciliation helpers and customer support assistants with full audit trails." },
          { title: "Healthcare and benefits administration", body: "Referral processing, eligibility questions and appointment workflows built around minimum-necessary data access." },
        ],
        useCasesHeading: "Typical Jacksonville projects",
        useCases: [
          { title: "Freight document agent", body: "Reads BOLs, PODs and rate confirmations from email, extracts the fields, validates them against the load and updates your TMS." },
          { title: "Reconciliation and exception workflows", body: "n8n flows that compare records across systems, resolve the obvious matches and queue the rest for review with context attached." },
          { title: "Operations dashboard and internal app", body: "A lightweight Next.js app that shows automation status, failed runs and review queues so ops leads see everything in one place." },
        ],
        complianceHeading: "Security and compliance considerations",
        compliance: [
          "Financial operations fall under the Gramm-Leach-Bliley Act Safeguards Rule, healthcare workflows under HIPAA, and all Florida personal data under the Florida Information Protection Act, which requires reasonable safeguards and breach notification within 30 days. Our workflows keep sensitive fields encrypted, log every automated action and restrict who can view raw documents.",
          "We prefer self-hosted n8n inside your cloud account when documents contain financial or health information, so data does not leave your environment except to model providers you have approved under the right terms.",
        ],
        deliveryHeading: "Remote delivery for Jacksonville",
        delivery: [
          "There is no XCLER office in Jacksonville. We work remotely, schedule calls in Eastern Time and share progress asynchronously, which suits operations teams that cannot spend whole days in workshops.",
          "We usually start by measuring one workflow end to end (volume, handling time, error rate) so the business case for automation is based on your numbers rather than generic benchmarks.",
        ],
        faq: [
          { question: "Can you self-host n8n in our AWS or Azure account?", answer: "Yes. We deploy and document self-hosted n8n in your own cloud, including backups, monitoring and access control." },
          { question: "How accurate is document extraction?", answer: "It depends on document quality and variety. We measure accuracy on a sample of your real documents before launch and route low-confidence results to human review." },
          { question: "Do you work with our TMS?", answer: "If it has an API, email ingestion or file export, we can usually integrate it. We confirm options during discovery." },
          { question: "Are you a Jacksonville company?", answer: "No. XCLER is a remote agency operating from Lahore, Pakistan, and serves Jacksonville clients online on Eastern Time." },
        ],
      },
    },
  },
];
