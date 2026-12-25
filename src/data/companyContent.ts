export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  icon: string;
  website: string[];
  software: string[];
  automation: string[];
}

export interface SoftwareGroup {
  id: string;
  title: string;
  category: string;
  icon: string;
  description: string;
  features: string[];
  benefits: string[];
  previewMetrics: { label: string; value: string }[];
  previewRows: { label: string; meta: string; status: string }[];
}

export interface AutomationPillar {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: string;
  items: string[];
}

export interface AutomationFlowDiagram {
  id: string;
  title: string;
  problem: string;
  outcome: string;
  steps: { stage: 'Trigger' | 'Process' | 'Action' | 'Result'; title: string; detail: string }[];
}

export const HOW_WE_WORK_STEPS = [
  {
    step: '01',
    title: 'Understand',
    desc: 'We study your business model, manual bottlenecks, customer journey, and practical objectives before proposing technology.',
    icon: 'Compass'
  },
  {
    step: '02',
    title: 'Plan',
    desc: 'We map architecture, modules, integrations, database structure, and clear delivery milestones aligned to your priorities.',
    icon: 'ClipboardList'
  },
  {
    step: '03',
    title: 'Design',
    desc: 'We craft clean, responsive interfaces and straightforward workflows for both your customers and internal staff.',
    icon: 'Palette'
  },
  {
    step: '04',
    title: 'Develop',
    desc: 'We build websites, custom software, mobile apps, APIs, and automation pipelines with security and maintainability in mind.',
    icon: 'Code2'
  },
  {
    step: '05',
    title: 'Test & Deploy',
    desc: 'We verify calculations, device responsiveness, permissions, and live integrations before deploying to production.',
    icon: 'ShieldCheck'
  },
  {
    step: '06',
    title: 'Support & Improve',
    desc: 'We stay available after launch for updates, technical maintenance, staff support, and new features as your business grows.',
    icon: 'Wrench'
  }
];

export const WHY_CHOOSE_VP = [
  {
    index: '01',
    title: 'Complete Ecosystem Thinking',
    description: 'We connect your public website, internal software, payment flows, and automation pipelines instead of handing over isolated tools.'
  },
  {
    index: '02',
    title: 'Built Around Your Process',
    description: 'Rather than forcing you into rigid ready-made templates, every module is shaped around how your team sells, approves, bills, and delivers.'
  },
  {
    index: '03',
    title: 'Practical AI & Automation',
    description: 'We focus on automation that solves real repetitive tasks across WhatsApp, email, spreadsheets, approvals, and document handling.'
  },
  {
    index: '04',
    title: 'Real-Time Cloud Control',
    description: 'Manage products, projects, services, and operational data from clean admin dashboards backed by live cloud databases.'
  },
  {
    index: '05',
    title: 'Direct Technical Accountability',
    description: 'Work directly with the engineering partner building your solution — clear scoping, honest timelines, and straightforward support.'
  },
  {
    index: '06',
    title: 'Modular & Built to Grow',
    description: 'Start with the website, billing module, or workflow you need most today and expand smoothly into full business management over time.'
  }
];

export const SOFTWARE_DELIVERY_PLATFORMS = [
  'Web Applications',
  'Desktop Software',
  'Mobile Applications',
  'Cloud Software',
  'Internal Business Tools',
  'Enterprise Systems',
  'API-Based Systems',
  'Database-Driven Platforms'
];

export const SOFTWARE_ECOSYSTEM_GROUPS: SoftwareGroup[] = [
  {
    id: 'billing-invoicing',
    title: 'Billing & Invoicing Software',
    category: 'Finance',
    icon: 'Receipt',
    description: 'GST-ready billing, quotations, receipts, credit/debit notes, PDF downloads, and clear payment tracking.',
    features: ['GST billing & tax invoices', 'Quotation & receipt generation', 'Customer outstanding reports', 'PDF invoice downloads'],
    benefits: ['Faster, error-free billing cycles', 'Clear visibility into pending payments'],
    previewMetrics: [
      { label: 'Document Type', value: 'GST Invoice' },
      { label: 'Export Format', value: 'PDF Ready' }
    ],
    previewRows: [
      { label: 'Tax Invoice Generation', meta: 'Auto GST calc', status: 'Active' },
      { label: 'Customer Ledger Sync', meta: 'AR Tracking', status: 'Synced' },
      { label: 'Payment Reminders', meta: 'WhatsApp / Email', status: 'Ready' }
    ]
  },
  {
    id: 'po-management',
    title: 'Purchase Order (PO) Management',
    category: 'Procurement',
    icon: 'ClipboardList',
    description: 'Manage purchase requisitions, manager approvals, PO generation, suppliers, and goods received records.',
    features: ['Purchase requisitions & POs', 'Multi-step approval workflows', 'Goods received tracking', 'Supplier payment history'],
    benefits: ['Controlled spending with full audit trails', 'Eliminates missed or duplicate orders'],
    previewMetrics: [
      { label: 'Workflow', value: 'Req → PO' },
      { label: 'Approvals', value: 'Role-Based' }
    ],
    previewRows: [
      { label: 'Purchase Requisition', meta: 'Staff Request', status: 'Submitted' },
      { label: 'Manager Review', meta: 'Approval Gate', status: 'Pending' },
      { label: 'Goods Received Log', meta: 'Inventory Link', status: 'Tracked' }
    ]
  },
  {
    id: 'inventory-stock',
    title: 'Inventory & Stock Management',
    category: 'Operations',
    icon: 'Package',
    description: 'Real-time product and stock visibility across warehouses with transfers, low-stock alerts, and barcode/QR support.',
    features: ['Real-time stock tracking', 'Warehouse transfers & SKUs', 'Low-stock alert rules', 'Barcode & QR code integration'],
    benefits: ['Prevents stockouts and over-ordering', 'Keeps online store and warehouse aligned'],
    previewMetrics: [
      { label: 'Tracking', value: 'Real-Time' },
      { label: 'Support', value: 'QR / Barcode' }
    ],
    previewRows: [
      { label: 'Warehouse Stock Ledger', meta: 'Multi-location', status: 'Live' },
      { label: 'Reorder Threshold Alerts', meta: 'Auto Notify', status: 'Enabled' },
      { label: 'Sales & Purchase Sync', meta: 'Auto Adjust', status: 'Connected' }
    ]
  },
  {
    id: 'complete-business-mgmt',
    title: 'Complete Business Management',
    category: 'Suite',
    icon: 'Building2',
    description: 'Centralized dashboard uniting sales, purchases, inventory, expenses, employees, customers, suppliers, and branches.',
    features: ['Unified executive dashboard', 'Sales, purchase & stock sync', 'Expense & P&L reporting', 'Multi-branch management'],
    benefits: ['One single source of truth for owners', 'Replaces disconnected spreadsheets'],
    previewMetrics: [
      { label: 'Structure', value: 'Multi-Branch' },
      { label: 'Reporting', value: 'P&L + Ops' }
    ],
    previewRows: [
      { label: 'Sales & Billing Module', meta: 'Core Ops', status: 'Linked' },
      { label: 'Inventory & Suppliers', meta: 'Live Stock', status: 'Linked' },
      { label: 'Expense & Profit Reports', meta: 'Executive View', status: 'Ready' }
    ]
  },
  {
    id: 'erp-software',
    title: 'ERP Software',
    category: 'Enterprise',
    icon: 'Layers',
    description: 'Cross-department enterprise resource planning covering finance, procurement, inventory, sales, HR, and production.',
    features: ['Department-level access controls', 'Procurement & production tracking', 'Finance & HR integration', 'Centralized management reports'],
    benefits: ['Smooth coordination across departments', 'Clear accountability on every transaction'],
    previewMetrics: [
      { label: 'Scope', value: 'End-to-End' },
      { label: 'Security', value: 'RBAC' }
    ],
    previewRows: [
      { label: 'Procurement & Production', meta: 'Plant Ops', status: 'Integrated' },
      { label: 'Finance & Accounting', meta: 'Ledger Core', status: 'Integrated' },
      { label: 'HR & Sales Reporting', meta: 'Central BI', status: 'Integrated' }
    ]
  },
  {
    id: 'crm-software',
    title: 'CRM Software',
    category: 'Sales',
    icon: 'Users',
    description: 'Track leads, sales pipelines, customer communication history, follow-up schedules, and team performance.',
    features: ['Customer & lead database', 'Visual sales pipeline', 'Follow-up reminders', 'Conversion & team reports'],
    benefits: ['No enquiry falls through the cracks', 'Clear context on every customer interaction'],
    previewMetrics: [
      { label: 'Pipeline', value: 'Lead → Deal' },
      { label: 'Follow-Ups', value: 'Scheduled' }
    ],
    previewRows: [
      { label: 'Inbound Enquiry Capture', meta: 'Web / WhatsApp', status: 'Auto' },
      { label: 'Sales Rep Assignment', meta: 'Rule-Based', status: 'Active' },
      { label: 'Follow-Up Queue', meta: 'Daily Digest', status: 'Tracked' }
    ]
  },
  {
    id: 'hr-employee',
    title: 'HR & Employee Management',
    category: 'People',
    icon: 'Users',
    description: 'Organize employee records, attendance, shift schedules, leave approvals, payroll processing, and salary slips.',
    features: ['Employee profiles & records', 'Attendance & shift scheduling', 'Leave approval workflows', 'Payroll & PDF salary slips'],
    benefits: ['Accurate, transparent monthly payroll', 'Less administrative work for HR teams'],
    previewMetrics: [
      { label: 'Payroll', value: 'Automated' },
      { label: 'Outputs', value: 'Salary Slips' }
    ],
    previewRows: [
      { label: 'Attendance & Shifts', meta: 'Daily Logs', status: 'Tracked' },
      { label: 'Leave Requests', meta: 'Manager Approval', status: 'Workflow' },
      { label: 'Payroll Sheet Export', meta: 'Monthly Cycle', status: 'Ready' }
    ]
  },
  {
    id: 'finance-accounting',
    title: 'Finance & Accounting Software',
    category: 'Finance',
    icon: 'Wallet',
    description: 'Track income, expenses, cash flow, receivables, payables, budgets, and tax-ready summaries.',
    features: ['Income & expense tracking', 'Accounts receivable & payable', 'Budget & cash-flow views', 'Tax-related summary reports'],
    benefits: ['Timely visibility into business liquidity', 'Cleaner records for accountants'],
    previewMetrics: [
      { label: 'Ledgers', value: 'AR / AP' },
      { label: 'Reports', value: 'Cash Flow' }
    ],
    previewRows: [
      { label: 'Income & Expense Logs', meta: 'Categorized', status: 'Live' },
      { label: 'Receivables Aging', meta: 'Due Alerts', status: 'Tracked' },
      { label: 'Tax Summary Export', meta: 'Audit Ready', status: 'Ready' }
    ]
  },
  {
    id: 'school-college',
    title: 'School & College Management',
    category: 'Education',
    icon: 'GraduationCap',
    description: 'Centralized platform for admissions, student records, attendance, fee tracking, exams, and parent portals.',
    features: ['Student & admission workflows', 'Attendance & exam records', 'Fee billing & receipts', 'Parent access portals'],
    benefits: ['Reduces paperwork for faculty and admins', 'Keeps parents informed with clear updates'],
    previewMetrics: [
      { label: 'Portals', value: 'Admin + Parent' },
      { label: 'Modules', value: 'Fees + Exams' }
    ],
    previewRows: [
      { label: 'Admissions & Roster', meta: 'Student DB', status: 'Active' },
      { label: 'Fee Receipt Tracking', meta: 'Reminders', status: 'Synced' },
      { label: 'Exam & Report Cards', meta: 'PDF Output', status: 'Ready' }
    ]
  },
  {
    id: 'hospital-healthcare',
    title: 'Hospital & Healthcare Management',
    category: 'Healthcare',
    icon: 'Stethoscope',
    description: 'Patient registration, doctor scheduling, appointments, billing, pharmacy inventory, and medical record management.',
    features: ['Patient registration & appointments', 'Doctor schedules & billing', 'Pharmacy inventory tracking', 'Organized medical records'],
    benefits: ['Shorter front-desk wait times', 'Better coordination between doctors and billing'],
    previewMetrics: [
      { label: 'Scheduling', value: 'Doctor Slots' },
      { label: 'Inventory', value: 'Pharmacy' }
    ],
    previewRows: [
      { label: 'Patient Registration', meta: 'Visit History', status: 'Active' },
      { label: 'Appointment Calendar', meta: 'SMS / WhatsApp', status: 'Synced' },
      { label: 'Billing & Pharmacy', meta: 'Stock Linked', status: 'Ready' }
    ]
  },
  {
    id: 'retail-pos',
    title: 'Retail & POS Software',
    category: 'Retail',
    icon: 'Store',
    description: 'Fast counter checkout, barcode billing, discounts, daily sales closing, and online-store stock synchronization.',
    features: ['Fast POS billing screen', 'Barcode & SKU lookup', 'End-of-day sales reports', 'Online inventory sync'],
    benefits: ['Smoother checkout during peak store hours', 'Unified online and in-store stock control'],
    previewMetrics: [
      { label: 'Counter', value: 'Fast POS' },
      { label: 'Sync', value: 'Store + Web' }
    ],
    previewRows: [
      { label: 'Barcode Cart Lookup', meta: 'Instant Scan', status: 'Active' },
      { label: 'Receipt Print / PDF', meta: 'WhatsApp Bill', status: 'Ready' },
      { label: 'Daily Shift Closing', meta: 'Cash + UPI', status: 'Tracked' }
    ]
  },
  {
    id: 'transport-realestate-projects',
    title: 'Industry & Custom Platforms',
    category: 'Specialized',
    icon: 'Truck',
    description: 'Transport & logistics, real estate management, project & task tracking, and custom multi-tenant SaaS platforms.',
    features: ['Fleet, trip & delivery tracking', 'Property & booking management', 'Project boards & task tracking', 'Multi-tenant SaaS architecture'],
    benefits: ['Tailored tools for niche operational models', 'Foundation for commercial software products'],
    previewMetrics: [
      { label: 'Domains', value: 'Logistics · RE' },
      { label: 'Delivery', value: 'Custom SaaS' }
    ],
    previewRows: [
      { label: 'Transport & Fleet Ops', meta: 'Dispatch Log', status: 'Modular' },
      { label: 'Real Estate & Bookings', meta: 'Installments', status: 'Modular' },
      { label: 'Projects & Custom SaaS', meta: 'Multi-Tenant', status: 'Modular' }
    ]
  }
];

export const AUTOMATION_PILLARS: AutomationPillar[] = [
  {
    id: 'customer-facing',
    index: '01',
    title: 'Customer-Facing Automation',
    description: 'Instant, reliable communication across every enquiry, booking, order, and follow-up touchpoint.',
    icon: 'MessageSquare',
    items: [
      'WhatsApp Business replies & product catalogue sharing',
      'Website & WhatsApp AI support assistants with human handover',
      'Automated order confirmations, appointment alerts & payment reminders',
      'Lead qualification, quotation generation & follow-up scheduling',
      'Welcome emails, invoice delivery & scheduled email workflows',
      'Social media scheduling, enquiry collection & engagement capture'
    ]
  },
  {
    id: 'internal-business',
    index: '02',
    title: 'Internal Business Automation',
    description: 'Streamline approvals, task routing, purchasing, and operational alerts so staff spend less time on admin.',
    icon: 'ClipboardList',
    items: [
      'Employee task assignment & status escalation',
      'Purchase request & multi-level manager approval workflows',
      'Automated PDF document & purchase order generation',
      'Low-stock & inventory threshold notifications',
      'Daily business summary reports delivered automatically',
      'Structured record keeping & consent-aware campaign controls'
    ]
  },
  {
    id: 'data-system',
    index: '03',
    title: 'Data & System Automation',
    description: 'Eliminate copy-paste work by keeping your spreadsheets, documents, databases, and apps continuously synced.',
    icon: 'Database',
    items: [
      'Google Sheets & Excel automatic updates and report generation',
      'Excel-to-database & Google Forms synchronization',
      'OCR & AI-based invoice, receipt, and PDF data extraction',
      'Automatic document classification & structured data entry',
      'CRM, ERP, payment gateway & third-party API integrations',
      'Custom webhook pipelines & internal AI knowledge/data agents'
    ]
  }
];

export const AUTOMATION_WORKFLOW_DIAGRAMS: AutomationFlowDiagram[] = [
  {
    id: 'whatsapp-lead-flow',
    title: 'WhatsApp Enquiry to Qualified Lead',
    problem: 'Enquiries go unanswered after hours and sales staff manually copy contact details into trackers.',
    outcome: 'Every message receives an immediate helpful response, structured capture, and scheduled sales follow-up.',
    steps: [
      { stage: 'Trigger', title: 'WhatsApp Enquiry', detail: 'Customer messages your business number asking about products or pricing.' },
      { stage: 'Process', title: 'AI Understands Intent', detail: 'Assistant interprets the question and selects relevant catalogue items.' },
      { stage: 'Action', title: 'Details Captured & Stored', detail: 'Shares products, collects contact details, and saves the lead to CRM/Sheet.' },
      { stage: 'Result', title: 'Team Notified & Scheduled', detail: 'Sales receives an instant alert and automated follow-up is queued.' }
    ]
  },
  {
    id: 'order-invoice-flow',
    title: 'Order Placement to Inventory Sync',
    problem: 'Teams re-enter order data into billing sheets, manually send receipts, and forget to deduct warehouse stock.',
    outcome: 'Orders, invoices, confirmations, and stock levels stay automatically synchronized from one event.',
    steps: [
      { stage: 'Trigger', title: 'Customer Places Order', detail: 'Order is submitted through your website, store, or sales portal.' },
      { stage: 'Process', title: 'Record & Generate Invoice', detail: 'Order is logged and a structured tax invoice PDF is generated automatically.' },
      { stage: 'Action', title: 'Payment Tracked & Confirmed', detail: 'Payment status updates trigger instant WhatsApp/email confirmation.' },
      { stage: 'Result', title: 'Inventory Updated', detail: 'Stock counts deduct accurately and low-stock alerts trigger if needed.' }
    ]
  },
  {
    id: 'purchase-approval-flow',
    title: 'Purchase Request to PO Execution',
    problem: 'Approvals stall in chat threads and procurement teams lack a clean history of approved purchases.',
    outcome: 'Every purchase request routes cleanly through manager approval into a recorded purchase order.',
    steps: [
      { stage: 'Trigger', title: 'Request Submitted', detail: 'Employee submits item quantities, supplier, and estimated cost.' },
      { stage: 'Process', title: 'Manager Notification', detail: 'Instant alert sent with full context to approve or reject.' },
      { stage: 'Action', title: 'Approval & PO Creation', detail: 'Approved requests automatically generate a formatted purchase order.' },
      { stage: 'Result', title: 'Records Updated', detail: 'Procurement log, supplier tracker, and budget sheet update together.' }
    ]
  }
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'retail-wholesale',
    name: 'Retail & Wholesale',
    summary: 'Connect storefronts, counter billing, stock levels, and bulk customer enquiries in one workflow.',
    icon: 'Store',
    website: ['Product catalogues & online ordering', 'Wholesale enquiry portals', 'Store locator & brand site'],
    software: ['POS & GST billing software', 'Inventory & multi-warehouse control', 'Supplier & PO management'],
    automation: ['WhatsApp catalogue sharing', 'Low-stock & reorder alerts', 'Automated payment reminders']
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    summary: 'Digitize procurement, raw material tracking, production workflows, and B2B buyer communication.',
    icon: 'Building2',
    website: ['Industrial product showcase', 'Distributor & RFQ portal', 'Specification downloads'],
    software: ['ERP & production tracking', 'Purchase order & approval suite', 'Raw material inventory'],
    automation: ['Purchase approval pipelines', 'Daily production & stock summaries', 'Invoice & PDF data extraction']
  },
  {
    id: 'automobile',
    name: 'Automobile & Mobility',
    summary: 'Modern fleet showcases, rental booking systems, service reminders, and dealer lead pipelines.',
    icon: 'Truck',
    website: ['Car rental & fleet showcase', 'Vehicle booking & availability', 'Dealer enquiry landing pages'],
    software: ['Fleet & rental management', 'Billing, job card & parts stock', 'Customer CRM history'],
    automation: ['Booking confirmation messages', 'Service & renewal reminders', 'Instant lead assignment']
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Clinics',
    summary: 'Simplify patient onboarding, appointment scheduling, billing, and pharmacy stock coordination.',
    icon: 'Stethoscope',
    website: ['Clinic & doctor profile website', 'Online appointment booking', 'Patient information portal'],
    software: ['Patient registration & records', 'Billing & pharmacy inventory', 'Doctor scheduling system'],
    automation: ['Appointment confirmation alerts', 'Follow-up care reminders', 'Automated report notifications']
  },
  {
    id: 'education',
    name: 'Education & Institutes',
    summary: 'Support admissions, academic records, fee workflows, and clear parent communication.',
    icon: 'GraduationCap',
    website: ['School, college & course site', 'Online admission enquiries', 'Parent & student portals'],
    software: ['Admission & student management', 'Attendance, exams & fee tracking', 'Report card generation'],
    automation: ['Admission enquiry follow-ups', 'Fee due reminders', 'Attendance & notice alerts']
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    summary: 'Present properties clearly, capture qualified buyer leads, and organize bookings and installments.',
    icon: 'Home',
    website: ['Property listing platforms', 'Project launch landing pages', 'Virtual gallery showcases'],
    software: ['Property & unit availability CRM', 'Booking & installment schedules', 'Broker & document management'],
    automation: ['WhatsApp site-visit scheduling', 'Lead routing to sales agents', 'Installment reminder workflows']
  },
  {
    id: 'logistics',
    name: 'Logistics & Transportation',
    summary: 'Coordinate dispatches, drivers, shipment statuses, freight billing, and customer updates.',
    icon: 'Truck',
    website: ['Service & route coverage site', 'Shipment tracking portal', 'Freight quote request forms'],
    software: ['Fleet & trip management', 'Dispatch & delivery logging', 'Freight invoicing & expenses'],
    automation: ['Delivery status notifications', 'Driver task alerts', 'Invoice OCR & sheet syncing']
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Hotels',
    summary: 'Drive direct bookings, simplify guest enquiries, and coordinate front-desk operations.',
    icon: 'Building2',
    website: ['Hotel & room showcase site', 'Direct booking & reservation flow', 'Event & package enquiries'],
    software: ['Reservation & guest records', 'Billing & invoice management', 'Staff task & housekeeping tracker'],
    automation: ['Booking confirmations & check-in info', 'Guest support AI assistant', 'Post-stay feedback workflows']
  },
  {
    id: 'restaurants',
    name: 'Restaurants & Cafes',
    summary: 'Streamline digital menus, table reservations, order workflows, and vendor inventory.',
    icon: 'Store',
    website: ['Digital menu & brand website', 'Online ordering storefront', 'Table reservation page'],
    software: ['Counter POS & billing', 'Ingredient & vendor stock', 'Daily sales & expense reports'],
    automation: ['WhatsApp order updates', 'Reservation confirmations', 'Daily closing summary reports']
  },
  {
    id: 'fashion-ecommerce',
    name: 'Fashion & E-Commerce',
    summary: 'Build mobile-first storefronts paired with real-time orders, payments, and customer follow-ups.',
    icon: 'ShoppingBag',
    website: ['High-speed fashion storefronts', 'Variant & size-guide catalogues', 'Lookbooks & campaign pages'],
    software: ['Order & inventory management', 'Returns & customer CRM', 'Merchant admin dashboard'],
    automation: ['WhatsApp order & tracking alerts', 'Catalogue enquiry assistant', 'Abandoned-cart follow-up flows']
  },
  {
    id: 'finance-professional',
    name: 'Finance & Professional Services',
    summary: 'Organize client documents, quotations, recurring billing, tasks, and structured reporting.',
    icon: 'Wallet',
    website: ['Corporate advisory website', 'Consultation booking page', 'Secure client portal'],
    software: ['Client & case management', 'Billing, receipts & task tracker', 'Expense & financial reporting'],
    automation: ['Document collection reminders', 'AI PDF & invoice extraction', 'Scheduled client status emails']
  },
  {
    id: 'startups-enterprises',
    name: 'Startups & Enterprises',
    summary: 'Launch custom digital products, internal tools, API integrations, and scalable SaaS platforms.',
    icon: 'Layers',
    website: ['Product launch & marketing sites', 'Interactive demo portals', 'Documentation hubs'],
    software: ['Custom SaaS platforms', 'Internal ERP & operations tools', 'API-first cloud backends'],
    automation: ['Cross-platform API orchestration', 'Custom AI agents & copilots', 'Automated lead & ops reporting']
  }
];
