import { Project, Service, Skill, Experience, Testimonial, WebsiteSettings } from '../types';

export const defaultSettings: WebsiteSettings = {
  name: "VP CREATIONS",
  tagline: "Digital Transformation · AI Automation · Custom Software",
  personName: "Vishwam Kumar",
  profession: "Digital Transformation, AI Automation, Custom Software & Web Solutions",
  phone: "7845292609",
  email: "contact@vpcreations.in",
  whatsappNumber: "917845292609",
  linkedinUrl: "https://linkedin.com/in/vishwam-kumar",
  githubUrl: "https://github.com/vishwamkumar",
  instagramUrl: "https://instagram.com/vpcreations.dev",
  heroTitle: "We Build Digital Solutions That Power Businesses.",
  heroSubtitle: "Digital Transformation · AI Automation · Custom Software",
  heroDescription: "We design, develop, automate, and manage digital solutions tailored to your business needs. Whether you need a website, mobile application, AI-powered automation, billing software, ERP, CRM, or a complete business management platform, VP Creations turns your ideas into working digital solutions.",
  heroImage: "/images/hero-workspace.jpg",
  resumePdfUrl: "/resume-vishwam-kumar.pdf",
  seoTitle: "VP Creations | Digital Transformation, AI Automation & Custom Software",
  seoDescription: "From websites to complete business systems — VP Creations builds custom websites, e-commerce platforms, AI automation, billing software, ERP, CRM, and mobile applications.",
  favicon: "/images/vp-logo.jpg",
  footerText: "© 2026 VP Creations. All rights reserved. From Websites to Complete Business Systems."
};

export const defaultServices: Service[] = [
  {
    id: "website-development",
    slug: "website-development",
    category: "Web & E-Commerce",
    title: "Website & E-Commerce Development",
    subtitle: "High-performing websites, online stores, portals, and connected web backends.",
    description: "We engineer modern websites and complete e-commerce ecosystems — from corporate websites and product catalogues to multi-vendor marketplaces, booking platforms, and custom customer portals backed by databases, payment gateways, authentication, analytics, and automation.",
    businessProblem: "Outdated or static websites struggle to convert visitors, lack mobile responsiveness, and force teams to handle orders, bookings, and customer enquiries manually.",
    howItWorks: "We architect your website with a responsive frontend, secure backend APIs, database integration, admin dashboard, payment gateway, authentication, and automated enquiry/order workflows so your site operates as a real business engine.",
    icon: "Globe",
    featured: true,
    order: 1,
    deliveryTypes: [
      "Business Websites",
      "E-Commerce Platforms",
      "Multi-Vendor Marketplaces",
      "Custom Admin Dashboards",
      "Customer Portals",
      "Booking Systems"
    ],
    features: [
      "Responsive mobile-first design across phones, tablets, and desktops",
      "Backend systems and cloud database integration",
      "Custom admin dashboards for products, orders, and content",
      "Payment gateway integration (Razorpay, UPI, Stripe)",
      "User authentication, customer accounts, and role permissions",
      "Analytics, conversion tracking, and technical SEO",
      "Automated order confirmation, WhatsApp, and email notifications"
    ],
    benefits: [
      "Establish credible online authority across every device",
      "Convert visitors into enquiries, bookings, or repeat buyers",
      "Manage inventory, orders, and content from one dashboard",
      "Connect your storefront directly with billing and automation workflows"
    ],
    technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "Firebase", "MongoDB", "Razorpay"],
    subServices: [
      {
        title: "Business & Corporate Websites",
        description: "Structured company websites designed to communicate capabilities, build trust, and capture enquiries.",
        features: ["Brand-aligned design", "Lead capture forms", "SEO-ready structure"]
      },
      {
        title: "Professional Portfolio Websites",
        description: "Editorial showcases for founders, studios, agencies, and service providers.",
        features: ["Dynamic project pages", "Filterable galleries", "Fast mobile experience"]
      },
      {
        title: "E-Commerce Websites",
        description: "Complete online stores with product browsing, cart, checkout, order management, and payments.",
        features: ["Smart filters & search", "Razorpay / Stripe checkout", "Merchant admin panel"]
      },
      {
        title: "Multi-Vendor Marketplace Platforms",
        description: "Platforms allowing multiple sellers to list products, manage stock, and track payouts.",
        features: ["Vendor onboarding", "Commission tracking", "Centralized admin controls"]
      },
      {
        title: "Online Shopping Platforms",
        description: "High-speed retail storefronts built for apparel, lifestyle, electronics, and specialty brands.",
        features: ["Variant & size guides", "Wishlists & coupons", "Order status tracking"]
      },
      {
        title: "Product Catalogue Websites",
        description: "Digital catalogues for wholesale, retail, and manufacturing teams needing instant enquiry routing.",
        features: ["Structured categories", "Bulk enquiry CTAs", "Easy admin updates"]
      },
      {
        title: "Landing Pages",
        description: "Focused campaign and product launch pages structured to maximize qualified leads.",
        features: ["Clear conversion hierarchy", "Analytics tracking", "Fast edge loading"]
      },
      {
        title: "Booking & Reservation Websites",
        description: "Scheduling platforms for rentals, appointments, clinics, hospitality, and services.",
        features: ["Availability management", "Instant booking confirmations", "Reminder automation"]
      },
      {
        title: "Real Estate Listing Platforms",
        description: "Property discovery portals with location filters, galleries, and enquiry routing.",
        features: ["Property filters", "Map & gallery views", "Agent lead assignment"]
      },
      {
        title: "Educational Websites",
        description: "Web platforms for schools, colleges, coaching institutes, and online course delivery.",
        features: ["Course & admission pages", "Parent/student portals", "Enquiry pipelines"]
      },
      {
        title: "Custom Admin Dashboards",
        description: "Real-time operational control panels tailored to your team's daily tasks and data.",
        features: ["Role-based access", "Live CRUD controls", "Exportable reports"]
      },
      {
        title: "Customer Portals",
        description: "Secure self-service portals where clients view orders, invoices, documents, and support status.",
        features: ["Authenticated accounts", "Document access", "Status tracking"]
      }
    ],
    developmentProcess: [
      { step: "01", title: "Understand", desc: "Mapping business goals, audience, catalog structure, and required integrations." },
      { step: "02", title: "Plan", desc: "Defining sitemap, database schema, backend APIs, and admin controls." },
      { step: "03", title: "Design", desc: "Creating responsive layouts and clear conversion paths." },
      { step: "04", title: "Develop", desc: "Building frontend, backend, payments, auth, and automation hooks." },
      { step: "05", title: "Test & Deploy", desc: "Cross-device testing, SEO checks, speed tuning, and live launch." },
      { step: "06", title: "Support & Improve", desc: "Ongoing updates, monitoring, and feature enhancements." }
    ],
    faq: [
      {
        question: "Do your websites include backend systems and admin panels?",
        answer: "Yes. Every website can include a backend API, cloud database, authentication, custom admin dashboard, payment gateway, analytics, and workflow automation."
      },
      {
        question: "Will the site work smoothly on mobile phones?",
        answer: "Yes. We design mobile-first and verify responsiveness across smartphones, tablets, laptops, and wide desktop screens."
      },
      {
        question: "Can I update products, content, or listings myself later?",
        answer: "Yes. We build custom admin dashboards with real-time cloud updates so authorized owners can manage listings without touching code."
      }
    ]
  },
  {
    id: "ai-business-automation",
    slug: "ai-business-automation",
    category: "AI & Automation",
    title: "AI & Business Automation Services",
    subtitle: "Eliminate repetitive manual tasks across WhatsApp, email, sales, sheets, and internal workflows.",
    description: "We automate repetitive business processes by connecting your communication channels, spreadsheets, CRMs, ERPs, payment systems, and AI assistants into reliable end-to-end workflows that save team hours and eliminate manual errors.",
    businessProblem: "Teams lose hours every day replying to identical WhatsApp enquiries, copying leads into spreadsheets, generating invoices manually, chasing approvals, and updating inventory across disconnected tools.",
    howItWorks: "We audit your manual process, map trigger → action → result rules using n8n, APIs, webhooks, and AI models, test edge cases with human-handover safeguards, and deploy monitored workflows integrated directly with your existing tools.",
    icon: "Workflow",
    featured: true,
    order: 2,
    deliveryTypes: [
      "WhatsApp Business Automation",
      "AI Customer Support",
      "n8n Workflows",
      "API & Webhook Pipelines",
      "Document Processing",
      "Custom AI Agents"
    ],
    features: [
      "Automated WhatsApp replies, catalogues, order confirmations, and payment reminders",
      "24/7 AI chatbots for websites and WhatsApp with human-agent handover",
      "End-to-end lead collection, qualification, assignment, and follow-up automation",
      "Scheduled email workflows for onboarding, invoices, and reminders",
      "Google Sheets, Excel, and database real-time synchronization",
      "Approval workflows, purchase requests, and daily automated reports",
      "OCR and AI-powered invoice/PDF data extraction",
      "Bulk campaign automation built with consent and opt-out safeguards"
    ],
    benefits: [
      "Respond to customer enquiries consistently around the clock",
      "Prevent lost leads through instant capture and scheduled follow-ups",
      "Eliminate copy-paste errors across spreadsheets, CRM, and billing tools",
      "Free your team to focus on sales, service, and business growth"
    ],
    technologies: ["n8n", "WhatsApp Business API", "Gemini API", "Webhooks", "REST APIs", "Google Sheets API", "Node.js"],
    subServices: [
      {
        title: "1. WhatsApp Business Automation",
        description: "End-to-end automated customer communication directly inside WhatsApp.",
        features: ["Automated replies & product catalogue sharing", "Order confirmations, follow-ups & payment reminders", "Appointment confirmations & support automation", "Bulk campaigns with consent & opt-out mechanisms"]
      },
      {
        title: "2. AI-Powered Customer Support",
        description: "Intelligent support assistants that understand questions and escalate when needed.",
        features: ["Website AI chatbots & WhatsApp AI assistants", "Automated FAQ responses & enquiry classification", "Lead qualification & 24/7 automated support", "Smooth human-agent handover"]
      },
      {
        title: "3. Sales & Lead Generation Automation",
        description: "Capture, organize, quote, and follow up with prospects automatically.",
        features: ["Automated lead collection & assignment", "Follow-up scheduling & pipeline automation", "Automated quotation generation", "Lead status alerts & conversion tracking"]
      },
      {
        title: "4. Email Automation",
        description: "Reliable transactional and lifecycle email workflows without manual sending.",
        features: ["Welcome & order confirmation emails", "Invoice delivery & payment reminders", "Customer follow-ups & marketing workflows", "Scheduled email campaigns"]
      },
      {
        title: "5. Google Sheets & Excel Automation",
        description: "Turn messy spreadsheets into automatically synced operational dashboards.",
        features: ["Automatic data collection & updates", "Data cleaning, formatting & report generation", "Excel-to-database synchronization", "Google Forms integration & data processing"]
      },
      {
        title: "6. Business Process Automation",
        description: "Streamline internal tasks, approvals, records, and alerts across departments.",
        features: ["Employee task assignment & approval workflows", "Purchase request & document generation", "Daily business reports & inventory alerts", "Automated record management"]
      },
      {
        title: "7. Social Media Automation",
        description: "Publish consistently and capture enquiries directly from social channels.",
        features: ["Scheduled posts & publishing workflows", "Enquiry collection & lead capture", "Customer engagement workflows", "Automated social reporting"]
      },
      {
        title: "8. AI Document Processing",
        description: "Extract structured data from invoices, receipts, forms, and PDFs automatically.",
        features: ["Invoice data extraction & PDF processing", "OCR-based data extraction", "Automatic document classification", "Data entry & report preparation"]
      },
      {
        title: "9. Workflow Integration & API Automation",
        description: "Connect isolated apps so every update flows accurately across your stack.",
        features: ["CRM, ERP & third-party API integrations", "Payment gateway integrations", "Webhook-based automation", "Cross-platform data synchronization"]
      },
      {
        title: "10. Custom AI Agents",
        description: "Purpose-built AI assistants tailored to your data, SOPs, and internal workflows.",
        features: ["Business, sales & customer service agents", "Internal knowledge assistants", "Data analysis assistants", "Controlled task execution workflows"]
      }
    ],
    examples: [
      {
        title: "WhatsApp Lead-to-Sales Pipeline",
        steps: [
          "Customer sends a WhatsApp enquiry",
          "AI understands the enquiry",
          "Shares relevant products automatically",
          "Collects customer details",
          "Stores the lead in database / CRM",
          "Notifies the sales team",
          "Schedules automated follow-up"
        ]
      },
      {
        title: "Order-to-Inventory Sync",
        steps: [
          "Customer places an order",
          "Order is recorded in system",
          "Invoice is generated automatically",
          "Payment status is tracked",
          "Customer receives confirmation",
          "Inventory stock is updated"
        ]
      },
      {
        title: "Purchase Request Approval Flow",
        steps: [
          "Employee submits a purchase request",
          "Manager receives instant notification",
          "Manager approves or rejects",
          "Purchase order is generated",
          "Procurement records are updated"
        ]
      }
    ],
    developmentProcess: [
      { step: "01", title: "Understand", desc: "Mapping repetitive steps, channels, bottlenecks, and manual handoffs." },
      { step: "02", title: "Plan", desc: "Designing trigger → condition → action flow diagrams and fallback paths." },
      { step: "03", title: "Design", desc: "Structuring message templates, data schemas, and human-handover rules." },
      { step: "04", title: "Develop", desc: "Building n8n pipelines, webhooks, API connectors, and AI agent logic." },
      { step: "05", title: "Test & Deploy", desc: "Simulating real enquiries, verifying retries, and activating live workflows." },
      { step: "06", title: "Support & Improve", desc: "Monitoring execution reliability and extending automation as you grow." }
    ],
    faq: [
      {
        question: "Can automation connect with my existing Google Sheets, CRM, or billing system?",
        answer: "Yes. Using APIs, webhooks, and n8n, we integrate WhatsApp, email, Google Sheets, Excel, CRMs, ERPs, payment gateways, and custom databases."
      },
      {
        question: "Do AI support assistants support human takeover?",
        answer: "Yes. We design clear escalation paths so complex or sensitive enquiries hand over smoothly to your team with conversation context intact."
      },
      {
        question: "Is bulk WhatsApp automation handled responsibly?",
        answer: "Yes. Campaign workflows are built with proper opt-in consent records and opt-out controls."
      }
    ]
  },
  {
    id: "custom-software-development",
    slug: "custom-software-development",
    category: "Custom Software",
    title: "Custom Software Development",
    subtitle: "Not just ready-made software — systems built around how your business actually operates.",
    description: "If you can describe your business process, we can help turn it into a custom software solution. From GST billing, PO management, and inventory tracking to complete ERP, CRM, HR, finance, and industry-specific platforms, we engineer software tailored to your exact workflows.",
    businessProblem: "Generic off-the-shelf software forces businesses to compromise their processes, pay for unused features, and maintain disconnected spreadsheets alongside rigid tools.",
    howItWorks: "We map your operational roles, approvals, documents, and reports, then engineer a centralized database-driven application available on web, desktop, mobile, or cloud with secure role-based access.",
    icon: "Cpu",
    featured: true,
    order: 3,
    deliveryTypes: [
      "Web Applications",
      "Desktop Software",
      "Mobile Applications",
      "Cloud Software",
      "Internal Business Tools",
      "Enterprise Systems",
      "API-Based Systems",
      "Database-Driven Platforms"
    ],
    features: [
      "Custom role-based permissions for owners, managers, and staff",
      "Centralized real-time database replacing scattered Excel files",
      "Automated PDF generation for invoices, quotes, POs, and salary slips",
      "Approval workflows, audit trails, and automated notifications",
      "Real-time operational dashboards and exportable business reports",
      "Multi-branch and warehouse synchronization support",
      "API integration with payment gateways, WhatsApp, and accounting tools"
    ],
    benefits: [
      "Own software built strictly around your workflow, not a generic template",
      "Eliminate duplicate data entry across departments",
      "Gain clear real-time visibility into sales, stock, purchases, and cash flow",
      "Scale smoothly with new branches, users, and modules over time"
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB", "Firebase", "REST APIs"],
    subServices: [
      {
        title: "1. Billing & Invoicing Software",
        description: "Accurate GST billing, invoicing, quotation, and customer payment tracking.",
        features: ["GST billing & tax invoices", "Quotations, receipts & credit/debit notes", "Payment tracking & outstanding reports", "PDF invoice downloads & sales reports"]
      },
      {
        title: "2. Purchase Order (PO) Management",
        description: "Structured procurement from requisition through goods receipt and supplier payments.",
        features: ["Purchase requisitions & PO creation", "Supplier management & approval workflows", "Purchase tracking & goods received records", "Purchase history & supplier payments"]
      },
      {
        title: "3. Inventory & Stock Management",
        description: "Real-time visibility across products, SKUs, warehouses, and stock movements.",
        features: ["Real-time stock & product management", "Warehouse management & stock transfers", "Low-stock alerts & barcode/QR integration", "Stock reports & purchase/sales sync"]
      },
      {
        title: "4. Complete Business Management",
        description: "Unified operational suite bringing every core function under one roof.",
        features: ["Business dashboard & P&L reports", "Sales, purchase & inventory management", "Expense, employee, customer & supplier records", "Multi-branch management"]
      },
      {
        title: "5. ERP Software",
        description: "Enterprise resource planning connecting departments with centralized reporting.",
        features: ["Finance, procurement & inventory", "Sales, HR & production management", "Department workflows & approvals", "Centralized executive reporting"]
      },
      {
        title: "6. CRM Software",
        description: "Organize customer relationships, lead pipelines, and team follow-ups.",
        features: ["Customer database & lead management", "Sales pipeline & follow-up tracking", "Customer communication history", "Sales performance reports"]
      },
      {
        title: "7. HR & Employee Management",
        description: "Manage staff records, attendance, leave requests, and payroll cleanly.",
        features: ["Employee records & shift scheduling", "Attendance & leave management", "Payroll management & salary slips", "Employee performance & HR reports"]
      },
      {
        title: "8. Finance & Accounting Software",
        description: "Monitor cash flow, receivables, payables, and budgets accurately.",
        features: ["Income & expense tracking", "Cash flow, AR & AP management", "Budget management", "Financial & tax-related reports"]
      },
      {
        title: "9. School & College Management",
        description: "Streamline academics, admissions, attendance, fees, and parent communication.",
        features: ["Student & admission management", "Attendance & examination management", "Fee management & receipts", "Parent portals & student reports"]
      },
      {
        title: "10. Hospital & Healthcare Management",
        description: "Coordinate patient care, scheduling, billing, and pharmacy stock.",
        features: ["Patient registration & appointments", "Doctor schedules & medical records", "Billing & pharmacy inventory", "Clinical & operational reports"]
      },
      {
        title: "11. Retail & POS Software",
        description: "Fast counter billing, barcode scanning, loyalty, and multi-outlet sync.",
        features: ["Quick counter billing & receipts", "Barcode & SKU lookup", "Daily cash & sales closing reports", "Stock sync with online store"]
      },
      {
        title: "12. Transport & Logistics Software",
        description: "Track shipments, fleet schedules, drivers, trips, and delivery status.",
        features: ["Fleet & driver records", "Trip & dispatch tracking", "Delivery status & proof logs", "Freight billing & expense reports"]
      },
      {
        title: "13. Real Estate Management Software",
        description: "Manage property inventory, bookings, client enquiries, and payment schedules.",
        features: ["Property & unit availability tracking", "Lead & site visit management", "Installment & booking schedules", "Document & broker records"]
      },
      {
        title: "14. Project & Task Management",
        description: "Keep teams aligned on deliverables, milestones, deadlines, and workload.",
        features: ["Project boards & task assignment", "Milestone & deadline tracking", "Status approvals & team updates", "Progress & time reports"]
      },
      {
        title: "15. Custom SaaS Platforms",
        description: "Multi-tenant subscription products engineered from MVP to commercial scale.",
        features: ["Tenant isolation & authentication", "Subscription & billing integration", "Admin analytics & user controls", "Scalable cloud API architecture"]
      }
    ],
    developmentProcess: [
      { step: "01", title: "Understand", desc: "Documenting your exact business workflows, roles, forms, and bottlenecks." },
      { step: "02", title: "Plan", desc: "Architecting modules, database schema, security rules, and delivery milestones." },
      { step: "03", title: "Design", desc: "Creating clear operational interfaces built for fast daily staff use." },
      { step: "04", title: "Develop", desc: "Engineering modular frontend, APIs, reporting, PDFs, and integrations." },
      { step: "05", title: "Test & Deploy", desc: "Validating calculations, permissions, backups, and deploying securely." },
      { step: "06", title: "Support & Improve", desc: "Training staff, monitoring uptime, and adding modules as operations expand." }
    ],
    faq: [
      {
        question: "Can we start with one module like Billing and add Inventory or CRM later?",
        answer: "Yes. We architect software modularly so you can launch your highest-priority module first and expand seamlessly into a complete business ecosystem."
      },
      {
        question: "What platforms can our custom software run on?",
        answer: "We deliver web applications, desktop software, mobile apps, cloud platforms, internal business tools, API-based systems, and database-driven platforms."
      }
    ]
  },
  {
    id: "mobile-app-development",
    slug: "mobile-app-development",
    category: "Mobile Applications",
    title: "Mobile Application Development",
    subtitle: "Purpose-built Android, iOS, and cross-platform apps for customers and field teams.",
    description: "We build responsive mobile applications and Progressive Web Apps that bring your storefront, booking engine, CRM, delivery operations, or employee tools directly into your users' pockets.",
    businessProblem: "Field staff, delivery partners, and mobile-first customers struggle with desktop-oriented systems and miss time-sensitive updates, orders, and approvals.",
    howItWorks: "We design intuitive touch-first screens backed by real-time cloud APIs, push notifications, offline-friendly patterns, and seamless synchronization with your web admin dashboard.",
    icon: "Smartphone",
    featured: true,
    order: 4,
    deliveryTypes: [
      "Android Apps",
      "iOS Apps",
      "Cross-Platform Apps",
      "Progressive Web Apps (PWA)",
      "Admin Companion Apps"
    ],
    features: [
      "Smooth touch-first mobile UI/UX optimized for one-hand use",
      "Real-time cloud synchronization with web dashboards",
      "Secure login, OTP/OAuth authentication, and role access",
      "Order tracking, notifications, and live status updates",
      "Camera, barcode/QR scanning, and document uploads",
      "Payment gateway integration inside mobile flows"
    ],
    benefits: [
      "Give customers convenient mobile ordering, booking, and tracking",
      "Equip field sales and delivery staff with real-time operational tools",
      "Keep owners connected to live sales and approvals anywhere"
    ],
    technologies: ["React Native", "TypeScript", "PWA", "Firebase", "Node.js", "REST APIs"],
    subServices: [
      { title: "Android & iOS Applications", description: "Consumer and business apps engineered for reliable performance across smartphones.", features: ["Native-feel navigation", "Push notifications", "Secure auth"] },
      { title: "Cross-Platform Mobile Apps", description: "Single shared codebase targeting both Android and iOS efficiently.", features: ["Consistent UI", "Faster delivery", "Unified API integration"] },
      { title: "Business & Field Operations Apps", description: "Mobile tools for site visits, attendance, inventory audits, and task updates.", features: ["Quick data entry", "QR/barcode scanning", "Instant cloud sync"] },
      { title: "E-Commerce & Shopping Apps", description: "Mobile storefronts built for repeat browsing, fast checkout, and order tracking.", features: ["Catalog search", "Cart & UPI checkout", "Order alerts"] },
      { title: "Customer Service & Booking Apps", description: "Appointment scheduling, service requests, and live status updates for clients.", features: ["Slot booking", "Reminders", "Support chat hooks"] },
      { title: "Employee & Attendance Apps", description: "Self-service tools for shift schedules, leave requests, and payroll access.", features: ["Attendance check-in", "Leave approvals", "Payslip view"] },
      { title: "Delivery & Tracking Apps", description: "Dispatch, route status, and proof-of-delivery capture for logistics teams.", features: ["Assigned order queue", "Status updates", "Customer alerts"] },
      { title: "Admin Dashboard Companion Apps", description: "Compact mobile views for monitoring orders, leads, stock, and approvals.", features: ["Real-time summaries", "One-tap approvals", "Alert notifications"] },
      { title: "Progressive Web Apps (PWA)", description: "Installable browser-based apps delivering fast app-like access without store friction.", features: ["Add to home screen", "Fast caching", "Cross-device reach"] }
    ],
    developmentProcess: [
      { step: "01", title: "Understand", desc: "Identifying core mobile user journeys and field constraints." },
      { step: "02", title: "Plan", desc: "Defining API contracts, offline states, and notification triggers." },
      { step: "03", title: "Design", desc: "Crafting thumb-friendly screens and clean visual hierarchy." },
      { step: "04", title: "Develop", desc: "Coding mobile UI, backend connections, auth, and device features." },
      { step: "05", title: "Test & Deploy", desc: "Verifying across device sizes, performance tuning, and release." },
      { step: "06", title: "Support & Improve", desc: "Iterative updates, compatibility maintenance, and enhancements." }
    ]
  },
  {
    id: "ai-intelligent-solutions",
    slug: "ai-intelligent-solutions",
    category: "AI Solutions",
    title: "AI & Intelligent Solutions",
    subtitle: "Practical AI integrations embedded safely into your real business tools and data.",
    description: "We move beyond hype to implement practical AI systems — from business assistants and internal knowledge search to automated document extraction, smart recommendations, and AI-assisted data reporting.",
    businessProblem: "Businesses sit on valuable documents, product catalogues, customer messages, and operational data that take hours of manual effort to search, summarize, or act upon.",
    howItWorks: "We integrate reliable AI models via secure server-side APIs with structured validation, grounded business knowledge, and human review checkpoints so outputs stay accurate and brand-safe.",
    icon: "Bot",
    featured: true,
    order: 5,
    deliveryTypes: [
      "AI Chatbots",
      "Document Intelligence",
      "Knowledge Assistants",
      "Recommendation Systems",
      "AI Analytics"
    ],
    features: [
      "Secure server-side AI API integration (keys never exposed to browsers)",
      "Structured JSON extraction from invoices, forms, and PDFs",
      "Internal knowledge assistants grounded in company SOPs and catalogues",
      "Smart enquiry classification and automated routing",
      "Human-in-the-loop approval and escalation workflows",
      "AI-assisted summarization and operational report drafting"
    ],
    benefits: [
      "Cut hours spent manually reading, tagging, and summarizing documents",
      "Give staff instant answers drawn from your internal knowledge",
      "Deliver smarter search and tailored suggestions to customers"
    ],
    technologies: ["Gemini API", "OpenAI API", "Node.js", "TypeScript", "OCR Pipelines", "Structured Outputs"],
    subServices: [
      { title: "AI Assistants & Chatbots", description: "Brand-aligned assistants for websites, customer portals, and internal teams.", features: ["Context-aware replies", "Lead capture", "Agent handover"] },
      { title: "Internal Knowledge Search", description: "Searchable AI assistants over policies, product specs, and SOP documents.", features: ["Grounded responses", "Citation-friendly answers", "Role-safe access"] },
      { title: "AI Document Intelligence", description: "Extract structured line items, dates, and totals from bills, PDFs, and forms.", features: ["Invoice parsing", "OCR cleanup", "Database export"] },
      { title: "Smart Recommendations", description: "Product, service, and content matching tuned to customer intent.", features: ["Catalogue matching", "Filter intelligence", "Cross-sell logic"] },
      { title: "Automated Content Workflows", description: "Drafting structured product descriptions, responses, and summaries for review.", features: ["Consistent tone", "Approval step", "Multi-channel format"] },
      { title: "Enquiry Classification & Routing", description: "Automatically tagging incoming messages by urgency, intent, and department.", features: ["Priority tagging", "Team routing", "CRM logging"] },
      { title: "AI Business Data Insights", description: "Plain-language summaries over sales, inventory, and enquiry records.", features: ["Trend highlights", "Periodic briefings", "Anomaly flags"] },
      { title: "Custom AI Feature Integration", description: "Embedding targeted AI capabilities directly inside existing web or software apps.", features: ["API proxy security", "Rate controls", "Error fallbacks"] }
    ],
    developmentProcess: [
      { step: "01", title: "Understand", desc: "Evaluating high-impact AI use cases grounded in real data." },
      { step: "02", title: "Plan", desc: "Defining accuracy boundaries, privacy controls, and fallback flows." },
      { step: "03", title: "Design", desc: "Designing clear prompts, structured schemas, and review interfaces." },
      { step: "04", title: "Develop", desc: "Building secure server-side AI pipelines integrated into your app." },
      { step: "05", title: "Test & Deploy", desc: "Testing edge cases, hallucination guards, and latency behavior." },
      { step: "06", title: "Support & Improve", desc: "Refining prompts and expanding capabilities based on real usage." }
    ]
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-digital-experience-design",
    category: "Design",
    title: "UI/UX & Digital Experience Design",
    subtitle: "Clear, intuitive, conversion-focused interfaces built for both customers and internal teams.",
    description: "Good design makes complex software feel effortless. We craft responsive UI/UX systems, customer journeys, dashboard layouts, and reusable component libraries that elevate usability across websites, stores, and enterprise applications.",
    businessProblem: "Confusing layouts, cluttered dashboards, and inconsistent mobile screens frustrate customers, increase drop-offs, and slow down employee adoption.",
    howItWorks: "We map user goals and screen hierarchies, establish clean typography and color systems, build interactive responsive prototypes, and translate designs directly into maintainable production components.",
    icon: "Palette",
    featured: true,
    order: 6,
    deliveryTypes: [
      "Website UI/UX",
      "Dashboard Design",
      "Mobile App UI",
      "Design Systems",
      "Interactive Prototypes"
    ],
    features: [
      "Information architecture and user-journey mapping",
      "Responsive desktop, tablet, and mobile interface layouts",
      "High-contrast, WCAG-accessible typography and color systems",
      "Clean dashboard and data-table ergonomics for operational tools",
      "Reusable component libraries aligned with production code",
      "Subtle, purposeful micro-interactions respecting reduced motion"
    ],
    benefits: [
      "Reduce visitor confusion and improve enquiry or checkout completion",
      "Make complex ERP, CRM, and billing software fast for staff to learn",
      "Maintain consistent brand credibility across every page and screen"
    ],
    technologies: ["Figma", "Design Systems", "Tailwind CSS", "Responsive Typography", "Accessibility"],
    subServices: [
      { title: "Website & Storefront UI/UX", description: "Conversion-focused layouts presenting products and services with clarity.", features: ["Clear hierarchy", "Mobile-first grids", "Trust-first structure"] },
      { title: "SaaS & Admin Dashboard Design", description: "Scannable control panels, forms, filters, and operational tables.", features: ["Clean data density", "Fast navigation", "Action clarity"] },
      { title: "Mobile App Interface Design", description: "Touch-friendly screens engineered for smooth smartphone ergonomics.", features: ["Thumb-zone actions", "Minimal friction", "Adaptive layouts"] },
      { title: "Wireframing & Prototyping", description: "Validating page flows and core interactions before full engineering.", features: ["Flow clarity", "Early feedback", "Reduced rework"] },
      { title: "Design Systems & Component Kits", description: "Reusable buttons, inputs, cards, spacing, and typography standards.", features: ["Visual consistency", "Faster iteration", "Maintainable tokens"] },
      { title: "UX Audits & Redesigns", description: "Upgrading existing websites or tools to remove bottlenecks and modernize feel.", features: ["Usability review", "Mobile fixes", "Visual refresh"] }
    ],
    developmentProcess: [
      { step: "01", title: "Understand", desc: "Reviewing user goals, brand positioning, and current friction points." },
      { step: "02", title: "Plan", desc: "Structuring navigation, content hierarchy, and responsive breakpoints." },
      { step: "03", title: "Design", desc: "Establishing visual language, typography, components, and key screens." },
      { step: "04", title: "Develop", desc: "Translating designs faithfully into clean Tailwind and React components." },
      { step: "05", title: "Test & Deploy", desc: "Checking contrast, touch targets, and responsiveness across viewports." },
      { step: "06", title: "Support & Improve", desc: "Refining layouts as real user needs and features evolve." }
    ]
  },
  {
    id: "cloud-api-integration",
    slug: "cloud-api-integration",
    category: "Cloud & Integration",
    title: "Cloud, API & Technology Integration",
    subtitle: "Connect databases, payment gateways, third-party tools, and cloud hosting into one reliable stack.",
    description: "Modern businesses depend on multiple tools working reliably together. We handle cloud deployment, database architecture, payment gateways, REST APIs, webhooks, security rules, and ongoing technical integration so your ecosystem stays fast, secure, and synchronized.",
    businessProblem: "Fragmented apps, insecure deployments, broken webhooks, and unreliable manual exports cause downtime, lost orders, and inconsistent business data.",
    howItWorks: "We architect clean API layers, hardened database rules, webhook verification, and automated cloud deployments so data flows safely and accurately between every connected platform.",
    icon: "Cloud",
    featured: true,
    order: 7,
    deliveryTypes: [
      "Cloud Hosting",
      "API Development",
      "Payment Gateways",
      "Database Architecture",
      "Third-Party Integrations"
    ],
    features: [
      "Custom REST API and webhook engineering with validation",
      "Payment gateway integration (Razorpay, UPI, Stripe) with verification",
      "Cloud database modeling and hardened access security rules",
      "Real-time synchronization across web apps, dashboards, and external tools",
      "Production cloud deployment on Vercel, Firebase, and Node.js hosts",
      "Error handling, monitoring, backups, and maintenance support"
    ],
    benefits: [
      "Keep orders, payments, inventory, and customer records in sync",
      "Protect sensitive business and customer data with strict access controls",
      "Depend on fast, reliable cloud infrastructure built to scale"
    ],
    technologies: ["Firebase", "Node.js", "Express", "REST APIs", "Webhooks", "Vercel", "MongoDB", "Git / CI-CD"],
    subServices: [
      { title: "REST API Development", description: "Clean, validated backend APIs connecting frontends, mobile apps, and partners.", features: ["Input validation", "Auth middleware", "Structured errors"] },
      { title: "Webhook & Event Pipelines", description: "Instant event-driven sync between payments, forms, orders, and alerts.", features: ["Signature verification", "Retry safety", "Real-time triggers"] },
      { title: "Payment Gateway Integration", description: "Secure checkout, UPI, card, and subscription billing integration.", features: ["Razorpay & Stripe", "Payment status sync", "Receipt triggers"] },
      { title: "CRM & ERP Integrations", description: "Bridging websites, stores, and operational systems without manual exports.", features: ["Bidirectional sync", "Lead routing", "Status updates"] },
      { title: "Cloud Database Architecture", description: "Structured Firestore, MongoDB, and SQL schemas built for speed and integrity.", features: ["Data modeling", "Query efficiency", "Backup awareness"] },
      { title: "Authentication & Security Rules", description: "Owner/admin/staff role controls and hardened data access policies.", features: ["Google OAuth & RBAC", "Server-side checks", "Safe data isolation"] },
      { title: "Cloud Hosting & Deployment", description: "Smooth production deployments with SSL, custom domains, and CDN speed.", features: ["Vercel & Cloud hosts", "Domain & DNS setup", "Environment config"] },
      { title: "Performance & SEO Optimization", description: "Speed audits, asset compression, structured metadata, and reliability tuning.", features: ["Core Web Vitals", "Image optimization", "Open Graph tags"] },
      { title: "Ongoing Maintenance & Support", description: "Technical stewardship keeping your websites, APIs, and automations running smoothly.", features: ["Bug fixes", "Dependency updates", "Feature additions"] }
    ],
    developmentProcess: [
      { step: "01", title: "Understand", desc: "Auditing existing platforms, APIs, hosting, and data flows." },
      { step: "02", title: "Plan", desc: "Mapping integration architecture, auth boundaries, and error handling." },
      { step: "03", title: "Design", desc: "Defining payload contracts, security rules, and retry strategies." },
      { step: "04", title: "Develop", desc: "Building APIs, connectors, cloud config, and verification logic." },
      { step: "05", title: "Test & Deploy", desc: "Verifying end-to-end data sync, webhooks, and security policies." },
      { step: "06", title: "Support & Improve", desc: "Monitoring health and extending integrations as tools evolve." }
    ]
  }
];

export const defaultProjects: Project[] = [
  {
    id: "sureka-trendz",
    slug: "sureka-trendz",
    title: "SUREKA TRENDZ",
    subtitle: "Fancy store E-Commerce",
    browserUrl: "sureka-trendz.vercel.app",
    bannerHeadline: "Trendsetting Fashion & Lifestyle",
    bannerSubheadline: "Contemporary Styles & Smooth Online Shopping",
    category: "Fancy store E-Commerce",
    shortDescription: "A modern fashion e-commerce website like fancy store created to showcase products and provide customers with a smooth online shopping experience.",
    description: "A modern fashion e-commerce website like fancy store created to showcase products and provide customers with a smooth online shopping experience.",
    clientType: "Fashion & Apparel Retail",
    image: "/images/sureka-trendz.jpg",
    gallery: [
      "/images/sureka-trendz.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "React"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Node.js", "Responsive Design"],
    architecture: {
      frontend: "React SPA with dynamic product catalog and mobile-first shopping UI",
      backend: "Node.js & Express API with secure order handling",
      database: "MongoDB for real-time inventory and product catalogs",
      payments: "Integrated digital payment checkout",
      hosting: "Vercel edge CDN"
    },
    features: [
      "Modern product catalog showcasing apparel & accessories",
      "Dynamic filtering by collection, style, and category",
      "Interactive shopping cart with seamless item management",
      "Clean, mobile-optimized checkout workflow"
    ],
    liveUrl: "https://sureka-trendz.vercel.app/",
    featured: true,
    order: 1,
    createdAt: "2026-02-10"
  },
  {
    id: "topfashion",
    slug: "topfashion",
    title: "TOP FASHION",
    subtitle: "Fashion E-Commerce",
    browserUrl: "topfashion-final-green.vercel.app",
    bannerHeadline: "Style For Every Man",
    bannerSubheadline: "Trendy Looks. Timeless Style.",
    category: "Fashion E-Commerce",
    shortDescription: "A complete fashion e-commerce website focused on product discovery, categories, shopping, checkout, orders, payments and business management.",
    description: "A complete fashion e-commerce website focused on product discovery, categories, shopping, checkout, orders, payments and business management.",
    clientType: "Men's Apparel & Fashion Brand",
    image: "/images/topfashion.jpg",
    gallery: [
      "/images/topfashion.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "MongoDB"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "Razorpay"],
    architecture: {
      frontend: "React + Vite SPA with high-contrast urban streetwear aesthetics",
      backend: "Node.js & Express REST API with input validation",
      database: "MongoDB Atlas with real-time stock management",
      payments: "Razorpay Checkout integration (UPI, Cards, NetBanking)",
      hosting: "Vercel edge deployment"
    },
    features: [
      "Product discovery with multi-tier category browsing",
      "Interactive cart drawer and persistent shopping session",
      "Comprehensive checkout, order processing, and payment integration",
      "Merchant business and catalog management controls"
    ],
    liveUrl: "https://topfashion-final-green.vercel.app/",
    featured: true,
    order: 2,
    createdAt: "2025-06-15"
  },
  {
    id: "shine-n-fine",
    slug: "shine-n-fine",
    title: "SHINE N FINE",
    subtitle: "Women accesories",
    browserUrl: "shine-n-fine.vercel.app",
    bannerHeadline: "Women's Accessories & Bridal Jewelry",
    bannerSubheadline: "Modern Responsive Brand Digital Interface",
    category: "Women accesories",
    shortDescription: "A professional business website designed to establish a strong women earrings, necklace , bridal related productsthrough a modern responsive interface.",
    description: "A professional business website designed to establish a strong women earrings, necklace , bridal related productsthrough a modern responsive interface.",
    clientType: "Women's Accessories & Jewelry",
    image: "/images/shine-n-fine.jpg",
    gallery: [
      "/images/shine-n-fine.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "React"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    architecture: {
      frontend: "Fast responsive React single-page application with modular layout",
      backend: "Serverless contact & inquiry routing pipeline",
      database: "Cloud document storage for client inquiries",
      hosting: "Vercel edge network with automated SSL"
    },
    features: [
      "Showcase for women's earrings, necklaces, and bridal products",
      "Detailed visual galleries and product categorization",
      "Responsive inquiry forms with instant validation",
      "Interactive company information and customer contact hub"
    ],
    liveUrl: "https://shine-n-fine.vercel.app/",
    featured: true,
    order: 3,
    createdAt: "2026-01-20"
  },
  {
    id: "thenmozhi-design",
    slug: "thenmozhi-design",
    title: "THENMOZHI DESIGN",
    subtitle: "Fashion / Design Women clothing Website",
    browserUrl: "thenmozhi-design.vercel.app",
    bannerHeadline: "Artistic Design & Couture",
    bannerSubheadline: "Visual Showcasing & Designer Collections",
    category: "Fashion / Design Women clothing Website",
    shortDescription: "A modern fashion and design website focused on visual women clothings sarees, kurtis etc...presentation, product/design showcasing and creating a customer-friendly digital presence.",
    description: "A modern fashion and design website focused on visual women clothings sarees, kurtis etc...presentation, product/design showcasing and creating a customer-friendly digital presence.",
    clientType: "Design Studio & Women's Fashion Boutique",
    image: "/images/thenmozhi-design.jpg",
    gallery: [
      "/images/thenmozhi-design.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "React"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Design Systems"],
    architecture: {
      frontend: "Visual-forward React portfolio interface with custom typography",
      backend: "Lightweight API for portfolio catalogs and appointment inquiries",
      hosting: "Vercel edge network"
    },
    features: [
      "Showcasing women's sarees, kurtis, and designer wear",
      "Interactive design showcase with high-resolution imagery",
      "Customer-friendly digital presence with custom inquiry options",
      "Fluid responsive layout optimized for handheld devices"
    ],
    liveUrl: "https://thenmozhi-design.vercel.app/",
    featured: true,
    order: 4,
    createdAt: "2026-01-15"
  },
  {
    id: "rockstar-cloth",
    slug: "rockstar-cloth",
    title: "ROCKSTAR CLOTH",
    subtitle: "Fashion E-Commerce Mens wear",
    browserUrl: "rockstar-cloth.vercel.app",
    bannerHeadline: "Urban Fashion & Streetwear",
    bannerSubheadline: "Clean, Responsive Shopping Experience",
    category: "Fashion E-Commerce Mens wear",
    shortDescription: "A fashion e-commerce website designed to present clothing products through a clean, responsive and customer-focused online shopping experience its mens wear.",
    description: "A fashion e-commerce website designed to present clothing products through a clean, responsive and customer-focused online shopping experience its mens wear.",
    clientType: "Men's Apparel & Streetwear Retail",
    image: "/images/rockstar-cloth.jpg",
    gallery: [
      "/images/rockstar-cloth.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "React"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Node.js", "E-Commerce"],
    architecture: {
      frontend: "Modern React web storefront with rapid product grid filtering",
      backend: "Node.js REST service for cart calculation and inventory",
      database: "MongoDB for product SKUs and customer records",
      hosting: "Vercel edge CDN"
    },
    features: [
      "Vibrant menswear clothing catalog with category navigation",
      "Quick product view modals and size selector",
      "Cart management with real-time price tally",
      "Customer-centric mobile navigation and checkout"
    ],
    liveUrl: "https://rockstar-cloth.vercel.app/",
    featured: true,
    order: 5,
    createdAt: "2026-02-01"
  },
  {
    id: "right-now",
    slug: "right-now",
    title: "RIGHT NOW",
    subtitle: "Fashion mens wear E-Commerce",
    browserUrl: "rightnowfinal.vercel.app",
    bannerHeadline: "Modern Business Solutions",
    bannerSubheadline: "Seamless Digital Customer Experience",
    category: "Fashion mens wear E-Commerce",
    shortDescription: "A responsive business-oriented website created to provide a professional digital presence and a smooth customer experience.",
    description: "A responsive business-oriented website created to provide a professional digital presence and a smooth customer experience.",
    clientType: "Fashion & Menswear Retail",
    image: "/images/right-now.jpg",
    gallery: [
      "/images/right-now.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "React"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Web Applications"],
    architecture: {
      frontend: "High-performance React application with clear service hierarchy",
      backend: "Express microservices handling business inquiries and orders",
      hosting: "Vercel edge infrastructure"
    },
    features: [
      "Men's fashion product discovery and catalog browsing",
      "Intuitive navigation designed for quick customer conversion",
      "Mobile-first responsive architecture across all breakpoints",
      "Direct customer interaction and inquiry capture channels"
    ],
    liveUrl: "https://rightnowfinal.vercel.app/",
    featured: true,
    order: 6,
    createdAt: "2026-02-14"
  },
  {
    id: "pm-cars",
    slug: "pm-cars",
    title: "PM CARS",
    subtitle: "Car rental Website",
    browserUrl: "pmcars.vercel.app",
    bannerHeadline: "Automotive & Car Rental Services",
    bannerSubheadline: "Modern Fleet Showcase & Booking Experience",
    category: "Car rental Website",
    shortDescription: "A professional automotive website created to give the business a modern digital presence and present its services and offerings through a responsive web experience car rental website.",
    description: "A professional automotive website created to give the business a modern digital presence and present its services and offerings through a responsive web experience car rental website.",
    clientType: "Car Rental & Automotive Fleet",
    image: "/images/pmcars.jpg",
    gallery: [
      "/images/pmcars.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "React"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    architecture: {
      frontend: "Vehicle rental showcase portal engineered in React with responsive media gallery",
      backend: "Vehicle inquiry and rental booking service",
      hosting: "Vercel edge network"
    },
    features: [
      "Car rental fleet showroom with vehicle specifications",
      "Rental service catalog and inquiry booking workflows",
      "Modern automotive responsive design system",
      "Location details, availability info, and quick call integration"
    ],
    liveUrl: "https://pmcars.vercel.app/",
    featured: true,
    order: 7,
    createdAt: "2026-01-28"
  },
  {
    id: "dh-casuals",
    slug: "dh-casuals",
    title: "DH CASUALS",
    subtitle: "Fashion / E-Commerce",
    browserUrl: "dhcasuals.vercel.app",
    bannerHeadline: "Everyday Casuals & Comfort",
    bannerSubheadline: "Clean & Convenient Shopping Experience",
    category: "Fashion / E-Commerce",
    shortDescription: "A modern fashion e-commerce website created for showcasing casual clothing and providing customers with a clean and convenient online shopping experience mens wear.",
    description: "A modern fashion e-commerce website created for showcasing casual clothing and providing customers with a clean and convenient online shopping experience mens wear.",
    clientType: "Men's Casual Wear Retail",
    image: "/images/dh-casuals.jpg",
    gallery: [
      "/images/dh-casuals.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "React"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    architecture: {
      frontend: "Clean React storefront prioritizing rapid browsing and easy filtering",
      backend: "Node.js order processing backend",
      database: "MongoDB for casual collections and stock records",
      hosting: "Vercel edge CDN"
    },
    features: [
      "Curated menswear casual clothing collections for daily wear",
      "Fast client-side category and price filtering",
      "Streamlined shopping bag and checkout process",
      "Fully responsive touch layout for smartphone shoppers"
    ],
    liveUrl: "https://dhcasuals.vercel.app/",
    featured: true,
    order: 8,
    createdAt: "2026-02-05"
  },
  {
    id: "dressup-closet",
    slug: "dressup-closet",
    title: "DRESSUP CLOSET",
    subtitle: "Fashion / E-Commerce",
    browserUrl: "dressup-closet.vercel.app",
    bannerHeadline: "Dress Your Story",
    bannerSubheadline: "Contemporary Wardrobes & Curated Styles",
    category: "Fashion / E-Commerce",
    shortDescription: "A fashion-focused e-commerce website designed to showcase clothing collections and provide customers with a modern and user-friendly shopping experience women clothings.",
    description: "A fashion-focused e-commerce website designed to showcase clothing collections and provide customers with a modern and user-friendly shopping experience women clothings.",
    clientType: "Women's Fashion & Lifestyle Boutique",
    image: "/images/dressup.jpg",
    gallery: [
      "/images/dressup.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "Node.js"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    architecture: {
      frontend: "React SPA with client-side indexing and instant product search",
      backend: "Node.js backend with session caching",
      database: "MongoDB Atlas with indexing on tags and categories",
      hosting: "Vercel edge CDN"
    },
    features: [
      "Showcase for women's clothing and seasonal wardrobes",
      "Instant client-side filter with zero page reload latency",
      "Saved items, wishlists, and guest checkout support",
      "User-friendly shopping cart and responsive order flow"
    ],
    liveUrl: "https://dressup-closet.vercel.app/",
    featured: true,
    order: 9,
    createdAt: "2025-11-10"
  },
  {
    id: "aaa-menswear",
    slug: "aaa-menswear",
    title: "AAA MENSWEAR",
    subtitle: "Fashion / E-Commerce",
    browserUrl: "aaamenswear.vercel.app",
    bannerHeadline: "Sophisticated Menswear",
    bannerSubheadline: "Premium Men's Fashion & Apparel",
    category: "Fashion / E-Commerce",
    shortDescription: "A modern menswear e-commerce website designed to present men's fashion products and provide a professional online shopping experience mens wear.",
    description: "A modern menswear e-commerce website designed to present men's fashion products and provide a professional online shopping experience mens wear.",
    clientType: "Men's Tailored & Everyday Fashion",
    image: "/images/aaa-menswear.jpg",
    gallery: [
      "/images/aaa-menswear.jpg"
    ],
    keyBadges: ["HTML5", "CSS3", "JavaScript", "React"],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    architecture: {
      frontend: "Tailored React e-commerce experience with dark navy luxury styling",
      backend: "Node.js REST service for orders and customer inquiries",
      database: "MongoDB for menswear catalog and sizing charts",
      hosting: "Vercel edge CDN"
    },
    features: [
      "Men's formal and casual fashion collections",
      "Detailed size guides and fit specifications",
      "Interactive cart with quick checkout options",
      "Mobile-optimized shopping experience"
    ],
    liveUrl: "https://aaamenswear.vercel.app/",
    featured: true,
    order: 10,
    createdAt: "2026-02-12"
  }
];

export const defaultSkills: Skill[] = [
  // Frontend
  { id: "s1", name: "HTML5 / Semantic Web", category: "Frontend", level: 95, icon: "Code2", order: 1 },
  { id: "s2", name: "CSS3 / Modern Styling", category: "Frontend", level: 92, icon: "FileCode", order: 2 },
  { id: "s3", name: "JavaScript (ES6+)", category: "Frontend", level: 94, icon: "Braces", order: 3 },
  { id: "s4", name: "TypeScript", category: "Frontend", level: 90, icon: "FileCode2", order: 4 },
  { id: "s5", name: "React.js & Hooks", category: "Frontend", level: 95, icon: "Atom", order: 5 },
  { id: "s6", name: "Tailwind CSS", category: "Frontend", level: 96, icon: "Palette", order: 6 },
  
  // Backend
  { id: "s7", name: "Node.js", category: "Backend", level: 88, icon: "Server", order: 7 },
  { id: "s8", name: "Express.js", category: "Backend", level: 86, icon: "Cpu", order: 8 },
  { id: "s9", name: "Firebase (Auth / Firestore)", category: "Backend", level: 92, icon: "Flame", order: 9 },
  { id: "s10", name: "REST APIs Architecture", category: "Backend", level: 90, icon: "Network", order: 10 },
  
  // Database
  { id: "s11", name: "MongoDB & Mongoose", category: "Database", level: 86, icon: "Database", order: 11 },
  { id: "s12", name: "Cloud Firestore", category: "Database", level: 92, icon: "HardDrive", order: 12 },
  
  // Payments
  { id: "s13", name: "Razorpay Payment Gateway", category: "Payments", level: 94, icon: "CreditCard", order: 13 },
  
  // Automation
  { id: "s14", name: "n8n Workflow Automation", category: "Automation", level: 90, icon: "Workflow", order: 14 },
  { id: "s15", name: "WhatsApp Automation", category: "Automation", level: 88, icon: "MessageSquare", order: 15 },
  { id: "s16", name: "Multi-App Webhook Pipelines", category: "Automation", level: 89, icon: "Zap", order: 16 },
  
  // Deployment
  { id: "s17", name: "Git & Version Control", category: "Deployment", level: 92, icon: "GitBranch", order: 17 },
  { id: "s18", name: "GitHub & CI/CD", category: "Deployment", level: 90, icon: "Github", order: 18 },
  { id: "s19", name: "Vercel / Cloud Run", category: "Deployment", level: 94, icon: "Cloud", order: 19 },
  
  // AI
  { id: "s20", name: "AI API Integration (Gemini/OpenAI)", category: "AI", level: 88, icon: "Bot", order: 20 },
  { id: "s21", name: "AI Chatbot Integration", category: "AI", level: 87, icon: "Cpu", order: 21 },
  { id: "s22", name: "AI Automation Workflows", category: "AI", level: 86, icon: "Sparkles", order: 22 }
];

export const defaultExperiences: Experience[] = [
  {
    id: "exp-2024",
    year: "2024",
    title: "Modern Web Application Engineering",
    role: "Full Stack Developer",
    description: "Started engineering responsive single-page applications, custom business portals, and resilient frontend experiences using React, TypeScript, and modern styling libraries.",
    technologies: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5/CSS3", "Git"],
    order: 1
  },
  {
    id: "exp-2025",
    year: "2025",
    title: "E-Commerce & Scalable Business Solutions",
    role: "Lead E-Commerce Developer",
    description: "Expanded core focus into building high-converting digital storefronts (TopFashion, Tiara Clothing, Dressup Closets), robust checkout systems, Razorpay payment integrations, and inventory control dashboards.",
    technologies: ["Node.js", "Express", "MongoDB", "Razorpay", "Firebase", "Redux"],
    order: 2
  },
  {
    id: "exp-2026",
    year: "2026",
    title: "AI Integrations & Workflow Automation Specialist",
    role: "AI & Automation Engineer",
    description: "Architected enterprise automated workflows using n8n, WhatsApp Business automation, and integrated cutting-edge Gemini AI assistants to streamline end-to-end business operations.",
    technologies: ["n8n", "AI APIs", "WhatsApp Automation", "Vercel", "Cloud Firestore"],
    order: 3
  }
];

export const defaultTestimonials: Testimonial[] = [
  {
    id: "test-1",
    clientName: "Rahul Sharma",
    business: "TopFashion Founder",
    testimonial: "Vishwam transformed our fashion brand into an elite digital store. Our mobile conversions spiked immediately, and the payment gateway integration with Razorpay has been bulletproof.",
    rating: 5,
    featured: true
  },
  {
    id: "test-2",
    clientName: "Ananya Mehta",
    business: "Tiara Clothing Director",
    testimonial: "The website designed by VP Creations captures the royal luxury of our apparel collection. Customers constantly compliment the smooth aesthetics, and the custom WhatsApp order system has saved us hours daily.",
    rating: 5,
    featured: true
  },
  {
    id: "test-3",
    clientName: "Vikram Sengupta",
    business: "Dressup Closets Co-Founder",
    testimonial: "Incredible attention to detail, lightning-fast performance, and rock-solid code. Vishwam is one of the most dedicated and talented full-stack developers we have ever collaborated with.",
    rating: 5,
    featured: true
  }
];
