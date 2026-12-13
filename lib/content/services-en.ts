// Dedicated service landing pages (also used as ad destinations).
// The Arabic file mirrors this one: same slugs, same order.

export type ServicePage = {
  slug: string;
  interest: string; // preselected "What do you need?" value in the form
  short: string; // card and link name
  card: string; // one-line summary on cards
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  kicker: string;
  h1: string;
  intro: string[];
  benefits: { title: string; text: string }[];
  deliverables: string[];
  useCases: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const servicesUiEn = {
  home: "Home",
  services: "Services",
  benefitsTitle: "What you get",
  deliverablesTitle: "What we build for you",
  useCasesTitle: "How UAE businesses use it",
  faqTitle: "Common questions",
  ctaTitle: "Get a free audit for your business",
  ctaText:
    "Tell us what takes your team the most time. We'll reply on WhatsApp within one business day with a clear plan and a fixed quote.",
  relatedTitle: "Related services",
  exploreTitle: "Explore our services",
  exploreText: "Each service has its own page with examples, deliverables and answers to common questions.",
  learnMore: "Learn more",
  waCta: "Chat on WhatsApp",
  auditCta: "Book a free audit",
  breadcrumbAria: "Breadcrumb",
};

export const servicePagesEn: ServicePage[] = [
  {
    slug: "ai-automation-dubai",
    interest: "Workflow automation",
    short: "AI automation",
    card: "Automate enquiries, quotes, invoices, reports and data entry.",
    metaTitle: "AI Automation Agency in Dubai & UAE | Wakeel",
    metaDescription:
      "Automate enquiries, quotes, invoices, reports and data entry with AI. Business process automation for UAE companies, in Arabic and English. Free audit.",
    keywords: [
      "AI automation Dubai",
      "AI automation agency UAE",
      "business process automation Dubai",
      "workflow automation UAE",
      "automation company Dubai",
      "AI automation services Abu Dhabi",
    ],
    kicker: "AI automation agency in Dubai",
    h1: "AI automation that takes repetitive work off your team",
    intro: [
      "Most UAE businesses lose hours every day to the same tasks: answering the same questions, copying data between systems, chasing payments and building reports by hand. Wakeel designs and runs AI automations that do this work for you, connected to the tools you already use.",
      "We start with a free audit of where your team's time goes, automate the task with the biggest payoff in a 30-day pilot, and keep improving it every month. Anything that commits money or needs judgement still goes to a person first.",
    ],
    benefits: [
      { title: "Hours back every week", text: "Automations take over enquiry handling, data entry and follow-ups, so your team spends its time on sales and customers." },
      { title: "Fewer errors", text: "Data is entered once and synced everywhere, which removes copy-paste mistakes between systems." },
      { title: "Faster replies, more sales", text: "Leads get an answer in under a minute, day or night, which is when many UAE customers message." },
      { title: "You stay in control", text: "Sensitive steps wait for approval, every action is logged, and a monthly report shows what ran." },
    ],
    deliverables: [
      "Lead capture and qualification from WhatsApp, web forms and property or booking portals",
      "Quotations and invoices generated from a single message",
      "Payment reminders that stop as soon as the customer pays",
      "Daily and weekly reports sent to managers automatically",
      "Document reading: invoices, passports, contracts and purchase orders",
      "Connections between your CRM, accounting, email and WhatsApp",
    ],
    useCases: [
      { title: "Real estate", text: "Portal and WhatsApp leads answered in a minute, matched to listings and booked for viewings." },
      { title: "Clinics", text: "Appointments booked, confirmed and reminded automatically to cut no-shows." },
      { title: "Travel agencies", text: "Chat enquiries turned into priced quotations, then confirmed bookings and itineraries." },
      { title: "Trading and logistics", text: "Purchase orders read straight into your system and customers updated on every shipment." },
    ],
    faqs: [
      {
        q: "What is AI automation for a business?",
        a: "It is software that handles repetitive work for you: reading messages and documents, deciding the next step with AI and updating your systems. Unlike simple rules, it copes with free text in Arabic and English.",
      },
      {
        q: "Which tasks should we automate first?",
        a: "Usually the ones repeated many times a day: answering enquiries, booking, data entry and follow-ups. The free audit ranks your top five by hours saved.",
      },
      {
        q: "How much does AI automation cost in the UAE?",
        a: "It depends on the number of workflows and systems involved. You get a one-time setup fee and a monthly plan, fixed in writing after the free audit, before you commit.",
      },
      {
        q: "Will it work with our current software?",
        a: "Usually yes. We connect to WhatsApp Business, Google Workspace, Microsoft 365, common CRMs, accounting software and spreadsheets, and build custom connections where needed.",
      },
    ],
  },
  {
    slug: "whatsapp-ai-agent-uae",
    interest: "AI agent (WhatsApp, web or voice)",
    short: "WhatsApp AI agents",
    card: "Answer every chat and call in Arabic and English, 24/7.",
    metaTitle: "WhatsApp AI Chatbot & AI Agents in UAE | Wakeel",
    metaDescription:
      "AI agents that answer WhatsApp, website chat and calls in Arabic and English, qualify leads and book appointments 24/7 for UAE businesses. Free audit.",
    keywords: [
      "WhatsApp chatbot UAE",
      "WhatsApp AI agent Dubai",
      "AI chatbot Dubai",
      "Arabic AI chatbot",
      "AI voice agent Dubai",
      "AI receptionist UAE",
    ],
    kicker: "WhatsApp AI chatbot and voice agents in the UAE",
    h1: "AI agents that answer every customer on WhatsApp, chat and phone",
    intro: [
      "In the UAE, customers message first and expect an answer within minutes, often late in the evening. Wakeel builds AI agents for WhatsApp Business, your website and your phone line that reply in Gulf Arabic and English, qualify the enquiry and book it into your calendar.",
      "The agent works from your real prices, availability and policies, logs every conversation in your CRM, and hands over to your team the moment a customer asks for a person or the question needs a decision.",
    ],
    benefits: [
      { title: "Replies in under a minute, 24/7", text: "No more lost leads because nobody answered at 11 pm or on a busy weekend." },
      { title: "Natural Arabic and English", text: "Understands Gulf, Levantine and Egyptian Arabic, switches language mid-chat and keeps your brand's tone." },
      { title: "Books, not just chats", text: "Checks availability, books appointments and viewings, and sends locations and reminders." },
      { title: "Clean handover to your team", text: "A person takes over with a full summary of the conversation whenever it's needed." },
    ],
    deliverables: [
      "An AI agent on the official WhatsApp Business Platform",
      "The same agent as a chat widget on your website",
      "Voice agents for inbound and outbound calls",
      "Booking into your calendar and CRM",
      "Lead scoring and instant alerts to your sales team",
      "A monthly report on conversations, bookings and handovers",
    ],
    useCases: [
      { title: "Real estate", text: "Enquiries from portals and ads answered instantly, qualified on budget and booked for viewings." },
      { title: "Clinics", text: "Appointments booked and rescheduled on WhatsApp, with reminders that cut no-shows." },
      { title: "E-commerce", text: "Order and delivery questions answered without a support queue, and abandoned carts recovered." },
      { title: "Travel", text: "Package enquiries turned into quotations, with visa checklists sent automatically." },
    ],
    faqs: [
      {
        q: "Is the WhatsApp AI agent official and safe for our number?",
        a: "Yes. We build on the official WhatsApp Business Platform from Meta, so your number is verified and you avoid the ban risk of unofficial automation tools.",
      },
      {
        q: "Can it speak Arabic properly?",
        a: "Yes. It understands Gulf, Levantine and Egyptian dialects and replies in natural Arabic or English, matching the customer.",
      },
      {
        q: "What happens when the AI doesn't know the answer?",
        a: "It says so politely and hands the chat to your team with a summary, instead of guessing.",
      },
      {
        q: "How long does setup take?",
        a: "A first agent usually goes live within 14 days of sign-off. We tell you the exact timeline, including WhatsApp approval, at the audit.",
      },
    ],
  },
  {
    slug: "web-app-development-dubai",
    interest: "Website, web app or customer portal",
    short: "Web apps and websites",
    card: "Bilingual websites, web apps and customer portals that convert.",
    metaTitle: "Web App & Website Development Company in Dubai | Wakeel",
    metaDescription:
      "Custom web apps, websites and customer portals in Arabic and English for UAE businesses: fast, secure, SEO-ready and connected to your systems. Free consultation.",
    keywords: [
      "web app development Dubai",
      "website development company Dubai",
      "web development UAE",
      "custom software development Dubai",
      "Arabic website design UAE",
      "customer portal development",
    ],
    kicker: "Web app and website development in Dubai",
    h1: "Websites and web apps built around how your business works",
    intro: [
      "Wakeel designs and builds bilingual websites, web applications and customer portals for UAE companies. Every project is fast on mobile, laid out properly in Arabic and English, and ready to be found on Google from day one.",
      "Because we also build AI agents and automations, your site doesn't stop at a contact form: bookings, quotations, payments and customer updates can run on their own and feed straight into your CRM.",
    ],
    benefits: [
      { title: "Arabic and English done right", text: "Proper right-to-left layouts, Arabic typography and content, not a translated afterthought." },
      { title: "Built to convert", text: "Clear calls to action, WhatsApp and booking built in, and tracking ready for Google Ads and Meta." },
      { title: "Fast and secure", text: "Modern frameworks, server rendering, SSL, backups and monitoring as standard." },
      { title: "Connected to your systems", text: "Bookings, payments and enquiries flow into your CRM, ERP or accounting software." },
    ],
    deliverables: [
      "Company websites and landing pages for campaigns",
      "Web applications and internal tools",
      "Customer, partner and staff portals with secure logins",
      "Booking, quotation and online payment flows with UAE payment gateways",
      "Technical SEO, structured data and analytics setup",
      "Hosting, monitoring, backups and ongoing support",
    ],
    useCases: [
      { title: "Real estate", text: "Listing websites with lead capture, plus portals for agents and landlords." },
      { title: "Clinics", text: "Patient portals for bookings, reports and invoices." },
      { title: "Travel", text: "Booking engines and B2B portals for partner agents." },
      { title: "Trading", text: "Customer portals for orders, invoices and live stock." },
    ],
    faqs: [
      {
        q: "How much does a website or web app cost in Dubai?",
        a: "A marketing website and a custom web app are very different projects. After a short call we send a fixed quote with scope, timeline and price, so there are no surprises.",
      },
      {
        q: "How long does it take?",
        a: "A company website usually takes a few weeks. Web apps and portals are delivered in phases, and you see working screens every week rather than only at the end.",
      },
      {
        q: "Do you build in Arabic?",
        a: "Yes. Every site we build supports Arabic and English with proper right-to-left design and SEO for both languages.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The code, design and data are yours. We can host and maintain it, or hand everything to your own team with documentation.",
      },
    ],
  },
  {
    slug: "ai-integration-uae",
    interest: "AI integration in existing systems",
    short: "AI integration",
    card: "Add AI to your CRM, ERP, documents and internal tools.",
    metaTitle: "AI Integration Services in Dubai & UAE | Wakeel",
    metaDescription:
      "Add AI to the software you already run: document reading, private assistants, summaries and smart search connected to your CRM, ERP and data. For UAE businesses.",
    keywords: [
      "AI integration services UAE",
      "AI integration Dubai",
      "ChatGPT integration Dubai",
      "AI solutions for business UAE",
      "generative AI development Dubai",
      "AI consulting Abu Dhabi",
    ],
    kicker: "AI integration services in Dubai and the UAE",
    h1: "Add AI to the systems your team already uses",
    intro: [
      "You don't need to replace your software to benefit from AI. Wakeel connects modern AI models to your CRM, ERP, documents and databases, so your team gets answers, summaries and drafts inside the screens it already uses.",
      "We pick the right model for each job from more than one provider, keep your data separated and encrypted, and design for UAE data residency when your sector requires it.",
    ],
    benefits: [
      { title: "Answers from your own data", text: "A private assistant that searches your documents, policies and records and shows where each answer came from." },
      { title: "Less typing", text: "Forms that fill themselves from a photo, PDF or email, plus summaries of calls and chats." },
      { title: "Better decisions", text: "Forecasts, suggestions and alerts inside your dashboards and workflows." },
      { title: "Secure by design", text: "Access controls, audit logs and a data processing agreement aligned with the UAE data protection law." },
    ],
    deliverables: [
      "A private AI assistant over your documents and data",
      "AI document extraction into your ERP, CRM or spreadsheets",
      "Summaries of calls, chats, tickets and meetings",
      "AI features inside your existing apps through APIs",
      "Model selection, prompt design and quality testing",
      "Monitoring, cost control and monthly improvement",
    ],
    useCases: [
      { title: "Clinics", text: "Insurance cards and referral letters read and filed automatically." },
      { title: "Trading and logistics", text: "Purchase orders and invoices extracted into the ERP without retyping." },
      { title: "Real estate", text: "Tenancy contracts summarised and renewal dates tracked." },
      { title: "Travel", text: "Passport details read for visa applications and bookings." },
    ],
    faqs: [
      {
        q: "What does AI integration mean?",
        a: "Connecting AI models to your existing software and data so they can read, write and act inside your workflows, instead of your team copying things into a separate chatbot.",
      },
      {
        q: "Is our data safe?",
        a: "We use business-grade AI services that do not train on your data, separate and encrypt each client's data, and can keep it in the UAE when required.",
      },
      {
        q: "Which AI models do you use?",
        a: "We work with several leading providers and choose per task on quality, speed, cost and Arabic support, so you're never locked to one vendor.",
      },
      {
        q: "Can you integrate AI with our ERP or CRM?",
        a: "Yes. We integrate through APIs with common ERPs, CRMs, accounting software and databases, and build custom connectors where needed.",
      },
    ],
  },
  {
    slug: "crm-development-dubai",
    interest: "CRM or dashboard",
    short: "CRM and dashboards",
    card: "One place for every lead, with live numbers for owners.",
    metaTitle: "Custom CRM & Dashboard Development in Dubai | Wakeel",
    metaDescription:
      "Custom CRM systems and management dashboards for UAE businesses: every lead from WhatsApp, calls and portals in one place, with AI scoring and live reports.",
    keywords: [
      "CRM development Dubai",
      "custom CRM UAE",
      "CRM software Dubai",
      "dashboard development UAE",
      "real estate CRM Dubai",
      "business dashboard Dubai",
    ],
    kicker: "Custom CRM and dashboard development in Dubai",
    h1: "A CRM and dashboards that fit your sales process",
    intro: [
      "Off-the-shelf CRMs often force your team to change how it sells, and leads drift back into WhatsApp chats and spreadsheets. Wakeel builds custom CRM systems and dashboards around your real process, with every lead from every channel landing in one place automatically.",
      "AI agents score and update leads as conversations happen, and owners see sales, bookings, collections and team performance live, on any screen, in Arabic or English.",
    ],
    benefits: [
      { title: "Every lead in one place", text: "WhatsApp, calls, email, portals and web forms flow in automatically, with nothing typed twice." },
      { title: "Built for your process", text: "Your stages, fields, approvals and reports, not a template your team has to work around." },
      { title: "Live numbers for owners", text: "Sales, bookings, collections and team targets on one screen, with alerts when something slips." },
      { title: "AI does the admin", text: "Leads are scored, summarised and followed up automatically, so your team focuses on closing." },
    ],
    deliverables: [
      "A sales pipeline with your own stages and fields",
      "Automatic lead capture from WhatsApp, calls, email, portals and web forms",
      "AI lead scoring and follow-up reminders",
      "Owner and manager dashboards with alerts",
      "Roles and permissions for teams and branches",
      "Integration with accounting, ERP and WhatsApp",
    ],
    useCases: [
      { title: "Real estate", text: "Leads, listings, viewings and commissions tracked per agent." },
      { title: "Clinics", text: "Patient enquiries, bookings and follow-ups in one view." },
      { title: "Travel", text: "Bookings, payments and B2B partner performance on live dashboards." },
      { title: "E-commerce", text: "Orders, stock and sales across every channel in one dashboard." },
    ],
    faqs: [
      {
        q: "Why build a custom CRM instead of using HubSpot or Zoho?",
        a: "If an off-the-shelf CRM fits, we'll say so and connect it for you. A custom CRM makes sense when your process is specific, you pay for many seats, or you need deep WhatsApp, Arabic and AI features.",
      },
      {
        q: "Can you move our existing data?",
        a: "Yes. We import contacts, deals and history from spreadsheets or your current CRM without losing records.",
      },
      {
        q: "Does it work on mobile?",
        a: "Yes. It works in any browser on phones, tablets and computers, in Arabic and English.",
      },
      {
        q: "Can dashboards pull data from our other systems?",
        a: "Yes. Dashboards update automatically from your CRM, accounting, ERP, ad accounts and spreadsheets.",
      },
    ],
  },
];
