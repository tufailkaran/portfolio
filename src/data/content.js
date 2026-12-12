export const profile = {
  name: 'Muhammad Tufail',
  role: 'Senior Magento / Adobe Commerce Developer',
  tagline:
    'Software engineer specializing in Adobe Commerce, warehouse automation, and scalable ecosystem engineering. Co-founder of BeingSoft and YokoTech.',
  availability: 'Open to new opportunities'
};

export const marqueeItems = [
  'Magento 2 / Adobe Commerce',
  'PHP 8.4',
  'Laravel',
  'React + TypeScript',
  'GraphQL',
  'Node.js',
  'MySQL',
  'OpenSearch',
  'Redis / Valkey',
  'Docker',
  'Warehouse Automation',
  'Shipping APIs',
  'AI Integration',
  'Performance Tuning'
];

export const heroRoles = [
  'Adobe Commerce Engineer',
  'Warehouse Automation Specialist',
  'Laravel & React Developer',
  'AI Tooling Builder'
];

export const projectCategories = [
  { key: 'all', label: 'All Projects' },
  { key: 'magento', label: 'Magento / Adobe Commerce' },
  { key: 'warehouse', label: 'Warehouse & Logistics' },
  { key: 'fullstack', label: 'Full Stack' },
  { key: 'ai', label: 'AI & Dev Tools' },
  { key: 'products', label: 'Products & SaaS' },
  { key: 'wordpress', label: 'WordPress' }
];

export const projects = [
  {
    title: 'Magento Sales Order View Optimization',
    category: 'magento',
    featured: true,
    description:
      'Re-architected the Magento admin sales order view with AJAX-based tab loading and on-demand rendering of comments, labels, timelines, and related-order sections.',
    highlights: [
      'Cut initial order-view load time by deferring heavy sections until requested',
      'Button-wise rendering keeps admins productive on large order histories',
      'Built with native Magento UI components for upgrade safety'
    ],
    tech: ['Magento 2', 'AJAX', 'UI Components', 'Performance'],
    image: 'order-opt.png',
    icon: '⚙️'
  },
  {
    title: 'Deals Management System',
    category: 'magento',
    featured: true,
    description:
      'Advanced Magento deals engine supporting percentage and fixed discounts with live preview, storefront widgets, carousels, countdown timers, and restriction rules.',
    highlights: [
      'Live admin preview of deals before publishing',
      'Countdown timers, carousels, and widget placements out of the box',
      'Multi-product assignment with granular restriction rules'
    ],
    tech: ['Magento 2', 'Widgets', 'Promotions', 'JavaScript'],
    image: 'deals-sys.png',
    icon: '🔥'
  },
  {
    title: 'Warehouse ERP Automation System',
    category: 'warehouse',
    featured: true,
    description:
      'End-to-end warehouse management and ERP automation covering order processing, dispatch management, and real-time stock synchronization.',
    highlights: [
      'Automated order-to-dispatch workflows across warehouse stations',
      'Real-time stock synchronization between ERP and storefront',
      'Reduced manual dispatch handling through rule-based routing'
    ],
    tech: ['ERP', 'Warehouse Systems', 'Magento 2', 'Automation'],
    image: 'warehouse.png',
    icon: '🏭'
  },
  {
    title: 'Developer Toolkit Platform',
    category: 'fullstack',
    featured: true,
    description:
      'A DevToolkit platform with a code-analysis UI, integrated GraphQL playground (Altair-style), REST API manager (Postman-style), API registry, and advanced log viewer.',
    highlights: [
      'One workspace replacing several external developer tools',
      'GraphQL playground and REST client wired to environment registries',
      'Advanced log viewer with filtering and trace correlation'
    ],
    tech: ['GraphQL', 'REST APIs', 'DevTools', 'React'],
    image: 'covers/dev-toolkit.svg',
    icon: '🧠'
  },
  {
    title: 'AI Import Export & Image Generator',
    category: 'magento',
    featured: true,
    description:
      'Import/export module with prompt-based AI image generation, validation handling, rollback protection, and exception management workflows.',
    highlights: [
      'AI-generated product imagery from admin-defined prompts',
      'Rollback protection guards catalogs against bad imports',
      'Structured exception workflows for failed rows'
    ],
    tech: ['Magento 2', 'AI Integration', 'Import/Export', 'Automation'],
    image: 'covers/ai-import.svg',
    icon: '🤖'
  },
  {
    title: 'Magento SSO Integration System',
    category: 'magento',
    featured: true,
    description:
      'Secure single sign-on for Magento frontend and backend authentication using GraphQL and direct integrations with centralized user access management.',
    highlights: [
      'Unified authentication across storefront and admin',
      'GraphQL-driven token exchange with centralized access control',
      'Hardened session handling for strict security requirements'
    ],
    tech: ['Magento 2', 'GraphQL', 'Authentication', 'Security'],
    image: 'covers/sso.svg',
    icon: '🔐'
  },
  {
    title: 'Magento Dynamic Branding Module',
    category: 'magento',
    description:
      'Admin-driven module to dynamically manage login page branding, header banners, and storefront visuals directly from system configuration.',
    highlights: [
      'Zero-deploy branding changes from system configuration',
      'Scoped per store view for multi-brand setups'
    ],
    tech: ['Magento 2', 'Admin Config', 'Theming'],
    image: 'covers/branding.svg',
    icon: '🎨'
  },
  {
    title: 'Database Diff & Rollback Management',
    category: 'magento',
    description:
      'Database import system supporting FTP uploads, diff analysis, selective data imports, rollback features, and database comparison workflows.',
    highlights: [
      'Visual diff between candidate and live databases',
      'Selective imports with one-click rollback safety net'
    ],
    tech: ['Magento 2', 'MySQL', 'FTP', 'Tooling'],
    image: 'covers/db-diff.svg',
    icon: '🗄️'
  },
  {
    title: 'Shop Display Order & Draft System',
    category: 'warehouse',
    description:
      'Shop display order system with version control, location-based drafts, dispatch workflows, cron automation, and handheld SKU scanning.',
    highlights: [
      'Versioned drafts per retail location',
      'Handheld SKU scanning integrated with dispatch workflows'
    ],
    tech: ['Magento 2', 'Cron Jobs', 'Handheld Devices'],
    image: 'covers/shop-display.svg',
    icon: '🏬'
  },
  {
    title: '3D Stack Image Warehouse System',
    category: 'warehouse',
    description:
      'Advanced SKU image and dimensions management system integrated with UniFi cameras and handheld warehouse devices.',
    highlights: [
      'Automated SKU photography via UniFi camera integration',
      'Dimension capture feeding carton and pallet planning'
    ],
    tech: ['Magento 2', 'UniFi', 'REST APIs', 'Devices'],
    image: 'covers/stack-image.svg',
    icon: '📸'
  },
  {
    title: 'Return Cross-Docking Workflow',
    category: 'warehouse',
    description:
      'Warehouse automation workflow that redirects returned non-damaged products directly into next-day fulfillment orders.',
    highlights: [
      'Returns re-enter fulfillment without restocking delay',
      'Cuts handling time and shelf churn for resellable stock'
    ],
    tech: ['Magento 2', 'WMS', 'Shipping APIs'],
    image: 'covers/cross-dock.svg',
    icon: '🚛'
  },
  {
    title: 'Shipping & Logistics Integrations',
    category: 'warehouse',
    description:
      'Integrated DHL, Royal Mail, APC, Panther, and Pallex shipping systems with warehouse and workstation management solutions.',
    highlights: [
      'Five carrier APIs unified behind one dispatch workflow',
      'Label generation and tracking wired into warehouse stations'
    ],
    tech: ['DHL', 'Royal Mail', 'APC', 'Pallex', 'Panther'],
    image: 'covers/shipping.svg',
    icon: '📦'
  },
  {
    title: 'Magento Stock Management API System',
    category: 'warehouse',
    description:
      'Magento 2 stock management integrated with warehouse systems using REST APIs for automated inventory synchronization.',
    highlights: [
      'Automated two-way inventory sync with the warehouse',
      'Eliminated manual stock reconciliation'
    ],
    tech: ['Magento 2', 'REST APIs', 'Inventory'],
    image: 'covers/stock-api.svg',
    icon: '📊'
  },
  {
    title: 'Small Item Batch Management System',
    category: 'warehouse',
    description:
      'Tablet-based batch processing system for bulk order handling, scanning, and warehouse item management.',
    highlights: [
      'Batch picking optimized for small-item throughput',
      'Tablet UI purpose-built for warehouse floor use'
    ],
    tech: ['Tablet Systems', 'Warehouse', 'Automation'],
    image: 'covers/batch.svg',
    icon: '📱'
  },
  {
    title: 'Magento Daily Deals Extension',
    category: 'magento',
    description:
      'Custom Magento 2 extension featuring deal scheduling, widgets, CSV imports, restrictions, and advanced admin tools.',
    highlights: [
      'Scheduled deals with CSV bulk import',
      'Restriction engine for customer groups and store views'
    ],
    tech: ['Magento 2', 'PHP', 'MySQL', 'JavaScript'],
    image: 'covers/daily-deals.svg',
    icon: '⏱️'
  },
  {
    title: 'MERN eCommerce Platform',
    category: 'fullstack',
    description:
      'Scalable MERN stack platform with admin dashboards, APIs, role-based access, and advanced backend architecture.',
    highlights: [
      'Role-based dashboards for multi-team operations',
      'API-first architecture ready for headless clients'
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
    image: 'covers/mern.svg',
    icon: '⚡'
  },
  {
    title: 'Tender & Quote Management Platform',
    category: 'fullstack',
    description:
      'Tender management platform supporting quote workflows, printing, multi-company portfolios, sales analytics, and revenue tracking.',
    highlights: [
      'Multi-company portfolios with isolated quote pipelines',
      'Sales analytics and revenue tracking dashboards'
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Reporting'],
    image: 'covers/tender.svg',
    icon: '📑'
  },
  {
    title: 'Personal Expense Tracking System',
    category: 'fullstack',
    description:
      'Modern expense management application with analytics, category tracking, reports, and multi-user financial management.',
    highlights: [
      'Category analytics with periodic reports',
      'Multi-user budgets with per-role visibility'
    ],
    tech: ['Laravel', 'REST APIs', 'Dashboards'],
    image: 'covers/expense.svg',
    icon: '💰'
  },
  {
    title: 'AJAX PHP Ticket Management System',
    category: 'fullstack',
    description:
      'AJAX-driven PHP ticketing system with role management, ticket workflows, notifications, and multi-user handling.',
    highlights: [
      'Role-based ticket queues and escalation workflows',
      'Real-time notifications without page reloads'
    ],
    tech: ['PHP', 'AJAX', 'MySQL'],
    image: 'covers/tickets.svg',
    icon: '🎫'
  },
  {
    title: 'WooCommerce Subscription Plugin',
    category: 'wordpress',
    description:
      'WooCommerce subscription management plugin with advanced controls for pause, cancel, restrictions, and custom workflows.',
    highlights: [
      'Customer self-service pause and cancel flows',
      'Restriction rules and custom lifecycle hooks for merchants'
    ],
    tech: ['WordPress', 'WooCommerce', 'PHP'],
    image: 'covers/woo-subs.svg',
    icon: '🧩'
  },
  {
    title: 'BeingSoft — Software & Extensions Studio',
    category: 'products',
    featured: true,
    description:
      'Software studio I co-founded, delivering websites, eCommerce stores, Laravel and SaaS applications, commercial extensions, and post-launch support under one brand.',
    highlights: [
      'End-to-end delivery: discovery, build, deployment, and ongoing support',
      'Productised extension and SaaS work alongside client projects',
      'Consistent engineering standards across every engagement'
    ],
    tech: ['Laravel', 'Magento 2', 'React.js', 'SaaS', 'WordPress'],
    image: 'covers/beingsoft.svg',
    icon: '🧱'
  },
  {
    title: 'YouTubeFactory — Multi-Channel Automation Platform',
    category: 'ai',
    featured: true,
    description:
      'Multi-tenant content automation platform that researches, scripts, voices, renders, and publishes video across many channels, each with its own AI provider, voice, schedule, and OAuth credentials.',
    highlights: [
      'Per-channel configuration resolved through sparse overrides over global defaults',
      'Multi-tenant publishing: every channel resolves its own credentials',
      'Laravel + React/TypeScript control plane driving a Python/FastAPI media pipeline',
      '~296 automated tests with an enforced quality gate'
    ],
    tech: ['Laravel', 'React', 'TypeScript', 'FastAPI', 'FFmpeg', 'Redis', 'LLM APIs'],
    image: 'covers/youtube-factory.svg',
    icon: '🎬'
  },
  {
    title: 'MAGI — Magento Development Intelligence Platform',
    category: 'ai',
    featured: true,
    description:
      'Fully offline code-intelligence platform for Magento codebases: deterministic resolvers for plugin chains, preferences, observers, routes, and ACL, with hybrid BM25 + vector retrieval over an indexed project.',
    highlights: [
      'Resolvers compute the answer; the language model only narrates it',
      '100% offline — no code or credentials leave the machine',
      'Ships as an MCP server for direct use inside AI coding tools',
      'One-command Docker deployment alongside the Magento source tree'
    ],
    tech: ['FastAPI', 'SQLite', 'Qdrant', 'Ollama', 'RAG', 'Docker', 'MCP'],
    image: 'covers/magi.svg',
    icon: '🧭'
  },
  {
    title: 'ZarPay — Laravel Payment Gateway Package',
    category: 'fullstack',
    featured: true,
    description:
      'Open-source Laravel package providing one unified API across six Pakistani payment gateways — JazzCash, EasyPaisa, Safepay, NayaPay, PayFast, and Raast.',
    highlights: [
      'Subscriptions, payment splits, invoices, QR payments, and automatic refunds',
      '100+ file package validated by a 32-check offline harness and 120 Pest tests',
      'Single driver contract so a new gateway drops in without touching app code'
    ],
    tech: ['Laravel', 'PHP 8', 'Pest', 'Payment APIs', 'Open Source'],
    image: 'covers/zarpay.svg',
    icon: '💳'
  },
  {
    title: 'MTE_Flipbook — PDF to HTML5 Catalog Viewer',
    category: 'magento',
    description:
      'Magento 2 module (plus a standalone WordPress plugin) that converts PDF catalogues into fast, self-hosted HTML5 flipbooks with WebP page bundles and a vanilla-JS viewer.',
    highlights: [
      'Cron-driven async conversion pipeline built on Poppler and Ghostscript',
      'Custom frontend router serving clean /flipbooks/<url-key> URLs',
      'Namespaced BEM markup so it never collides with host theme components',
      'Prepared for open-source release with a stable public API'
    ],
    tech: ['Magento 2.4.9', 'PHP 8.4', 'WordPress', 'Poppler', 'Vanilla JS'],
    image: 'covers/flipbook.svg',
    icon: '📖'
  },
  {
    title: 'MTE_ProductOptimize — AI Catalog Optimizer',
    category: 'magento',
    description:
      'AI-powered Magento 2 module that audits and rewrites catalogue content, with seven interchangeable AI providers behind one pooled, rate-limited interface.',
    highlights: [
      'OpenAI, Anthropic, Gemini, Azure, OpenRouter, Ollama, and custom REST drivers',
      'SEO analyzer running configurable checks against a product snapshot',
      'Full revision history with rollback on every AI-applied change',
      'PHP 8.4, PSR-12, PHPStan max, Rector-safe'
    ],
    tech: ['Magento 2', 'PHP 8.4', 'AI Providers', 'PHPStan', 'SEO'],
    image: 'covers/product-optimize.svg',
    icon: '✨'
  },
  {
    title: 'ATSForge ResumeStudio',
    category: 'magento',
    description:
      'Magento 2 admin module for resume parsing, ATS scoring, and AI-assisted candidate analysis, presented as a modern results dashboard.',
    highlights: [
      'Parses uploaded resumes and scores them against role criteria',
      'AI-assisted analysis layered over a deterministic parser',
      'Admin UI built on classic form blocks for rock-solid grid stability'
    ],
    tech: ['Magento 2', 'PHP', 'AI Integration', 'Admin UI'],
    image: 'covers/atsforge.svg',
    icon: '📄'
  },
  {
    title: 'MTE DeveloperSuite — Magento Dev Assistant',
    category: 'magento',
    description:
      'All-in-one Magento 2 developer suite spanning code quality, performance, security, upgrade, debug, database, documentation, testing, deployment, and monitoring engines.',
    highlights: [
      'Every engine exposes service contracts, REST + GraphQL, CLI, cron, and admin UI',
      'Multi-provider AI engine shared across all analysis modules',
      'Built to Marketplace standards for Adobe Commerce 2.4.9 / PHP 8.4'
    ],
    tech: ['Magento 2.4.9', 'PHP 8.4', 'GraphQL', 'CLI', 'PSR-12'],
    image: 'covers/developer-suite.svg',
    icon: '🛠️'
  },
  {
    title: 'dubuy24 — Production Store Engineering',
    category: 'magento',
    description:
      'Owning and engineering a live Magento 2 marketplace end to end — hosting and deployment, search and caching layers, a commercial theme stack, and custom module development.',
    highlights: [
      'Migrated the daily-deals stack off a third-party extension onto an in-house module',
      'Deal data threaded through listing, PDP, minicart, cart, and checkout',
      'Admin deal wizard rebuilt as a two-column stepper with a live preview panel',
      'CSS custom-property token system introduced across the storefront'
    ],
    tech: ['Magento 2', 'PHP 8.4', 'Search & Caching', 'Docker'],
    image: 'covers/dubuy24.svg',
    icon: '🛍️'
  },
  {
    title: 'Barabar — Shared Expense Splitting SaaS',
    category: 'products',
    description:
      'Splitwise-style expense splitting app for groups, households, and trips, with local payment settlement through Easypaisa.',
    highlights: [
      'Group balances and who-owes-whom settlement maths',
      'Easypaisa payouts routed to the collector, so no merchant account is required',
      'Grew out of a household expense splitter into a general-purpose product'
    ],
    tech: ['Laravel', 'REST APIs', 'Easypaisa', 'SaaS'],
    image: 'covers/barabar.svg',
    icon: '🤝'
  },
  {
    title: 'Restaurant POS with FBR Tax Integration',
    category: 'products',
    description:
      'Point-of-sale system for a Pakistani pizza and burger restaurant, reporting to FBR for tax compliance with a toggle for offline operation, plus receipt printing and multi-branch support.',
    highlights: [
      'FBR tax reporting that can be enabled or disabled per deployment',
      'Thermal receipt printer support for counter and kitchen tickets',
      'Fully database-driven admin panel — menus, pricing, and branches are all dynamic'
    ],
    tech: ['Laravel', 'MySQL', 'FBR API', 'Receipt Printing', 'Multi-Branch'],
    image: 'covers/restaurant-pos.svg',
    icon: '🍕'
  },
  {
    title: "Hameed's Clinic Management Software",
    category: 'products',
    description:
      'Clinic and pharmacy management system covering products and stock, billing and invoicing, loans and debits, and sales reporting — running entirely on the local machine.',
    highlights: [
      'Single-file C++ local server with a browser-based UI, launched from one shortcut',
      'Runs fully offline, so records never leave the premises',
      'Stock, billing, credit ledger, and reporting in one workflow'
    ],
    tech: ['C++', 'HTML/JS', 'Local Server', 'Windows'],
    image: 'covers/clinic.svg',
    icon: '🏥'
  },
  {
    title: 'DANOVA — Step-by-Step Maths Solver',
    category: 'products',
    description:
      'Maths solver for FSc Part 1 / Class XI that accepts a typed question or a photo of an exercise and returns full step-by-step working rather than just the answer.',
    highlights: [
      'Photo-to-solution pipeline for handwritten and printed exercises',
      'Shows the complete derivation, matching how the syllabus expects it written',
      'Self-hosted from a local server and reachable from a phone on the same network'
    ],
    tech: ['Python', 'OCR', 'AI Integration', 'Self-Hosted'],
    image: 'covers/danova.svg',
    icon: '🧮'
  },
  {
    title: 'YokoTech — Retail & Operations Platform',
    category: 'products',
    description:
      'Platform behind yokotech.pk, the retail and IT business I co-founded and lead engineering on — a web presence plus an internal operations layer covering quotes, tenders, reporting, and site health checks.',
    highlights: [
      'Quote and tender pipeline from enquiry through to won or lost',
      'Reporting dashboards built on the operational data model',
      'Operations surface exposed to AI tooling through an MCP server'
    ],
    tech: ['WordPress', 'PHP', 'MySQL', 'MCP', 'Reporting'],
    image: 'covers/yokotech.svg',
    icon: '🔧'
  }
];

export const skillGroups = [
  {
    title: 'eCommerce & CMS',
    icon: '🛒',
    skills: ['Magento 2 / Adobe Commerce', 'Magento 1.x', 'WordPress', 'WooCommerce', 'Multi-Store Setup', 'Checkout Customization']
  },
  {
    title: 'Backend Engineering',
    icon: '⚙️',
    skills: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'MVC Architecture']
  },
  {
    title: 'Frontend',
    icon: '🖥️',
    skills: ['React.js', 'JavaScript', 'jQuery / AJAX', 'Tailwind CSS', 'HTML & CSS', 'UI Components']
  },
  {
    title: 'Data & Infrastructure',
    icon: '🗄️',
    skills: ['MySQL', 'MongoDB', 'SQL Server', 'Elasticsearch', 'Docker', 'Nginx', 'Varnish Cache', 'Linux', 'Git & GitHub']
  },
  {
    title: 'Operations & Integrations',
    icon: '🏭',
    skills: ['Warehouse Management', 'Shipping APIs (DHL, Royal Mail, APC)', 'ERP Integrations', 'SSO & Authentication', 'Cron Automation', 'Google Analytics']
  },
  {
    title: 'Security & Quality',
    icon: '🔐',
    skills: ['Security Analysis', 'Web Vulnerability Assessment', 'Bash Scripting', 'Code Review', 'Performance Optimization']
  }
];

export const experience = [
  {
    period: 'Jan 2024 — Present',
    role: 'Magento Developer (SWE-II)',
    company: 'Tile Mountain',
    location: 'UK-based · Islamabad',
    points: [
      'Developing custom Magento modules, themes, and extensions to enhance functionality and store branding.',
      'Optimizing inventory, performance, and multi-store setups; leading Magento 2 upgrades.',
      'Integrating APIs, Elasticsearch, and customized checkout for improved UX and conversions.',
      'Building analytics, API, and GraphQL layers for seamless external system connections.'
    ]
  },
  {
    period: '2024 — Present',
    role: 'Co-Founder & Lead Engineer',
    company: 'BeingSoft',
    location: 'Pakistan · Remote',
    points: [
      'Co-founded a software studio delivering websites, eCommerce stores, Laravel and SaaS applications, and commercial extensions.',
      'Lead the technical side: architecture, delivery standards, code review, and post-launch support.'
    ]
  },
  {
    period: '2024 — Present',
    role: 'Co-Founder & Lead Engineer',
    company: 'YokoTech (yokotech.pk)',
    location: 'Rawalpindi, Pakistan',
    points: [
      'Co-founded a retail and IT business and lead engineering on yokotech.pk — the web presence plus the internal operations layer behind it.',
      'Built the quote and tender pipeline, reporting dashboards, and site health tooling used day to day.'
    ]
  },
  {
    period: 'Jun 2022 — Jan 2024',
    role: 'Jr. Magento Developer',
    company: 'Tile Mountain',
    location: 'UK-based · Islamabad',
    points: [
      'Delivered module and theme development, multi-store setups, speed optimization, and issue resolution.',
      'Handled API integration, Google Analytics, Elasticsearch, and Magento 1.x → 2.x migration.'
    ]
  },
  {
    period: 'Jan 2022 — Present',
    role: 'Freelance Developer',
    company: 'Independent',
    location: 'Remote',
    points: [
      'WordPress customization: custom post types, plugins, and subscription account flows.',
      'PHP and Magento development: modules, extensions, theme setup, and checkout customization.'
    ]
  },
  {
    period: 'Jan 2022 — May 2022',
    role: 'PHP Developer Intern',
    company: 'Dynamics Inspire Pvt Ltd',
    location: 'Denmark-based · Islamabad',
    points: [
      'Frontend and backend development with PHP, MySQL, JavaScript, AJAX, and jQuery across WordPress and Typo3.'
    ]
  }
];

export const education = {
  degree: 'BCS (Hons) — Bachelor of Computer Science',
  school: 'Abdul Wali Khan University Mardan, Pakistan',
  period: '2017 — 2021',
  note: 'Thesis: Final Year Project Management System (FYPMS) using Core PHP'
};

export const certifications = [
  { title: 'Node.js & UI/UX', issuer: 'UNDP Pakistan' },
  { title: 'Cyber Security & Vulnerability Assessment', issuer: 'KP Cyber Response Center' },
  { title: 'Azure Developer Associate', issuer: 'Genesee Solution' },
  { title: 'Fundamentals of Digital Marketing', issuer: 'Google Digital Garage' }
];

export const stats = [
  { value: '5+', label: 'Years in Magento' },
  { value: '6+', label: 'Years in PHP / Laravel' },
  { value: '40+', label: 'Projects Delivered' },
  { value: '15+', label: 'Custom Magento Modules' }
];

export const services = [
  {
    icon: '🛒',
    title: 'Magento 2 Development',
    desc: 'Custom Magento modules, Adobe Commerce systems, GraphQL APIs, and scalable eCommerce solutions.'
  },
  {
    icon: '🚚',
    title: 'Warehouse Automation',
    desc: 'Cross-docking workflows, WMS integrations, warehouse dashboards, and shipping automation systems.'
  },
  {
    icon: '🔐',
    title: 'SSO & Security Systems',
    desc: 'Frontend/backend authentication, SSO integrations, API security, and centralized access management.'
  },
  {
    icon: '💻',
    title: 'Full Stack Development',
    desc: 'Laravel, React.js, Node.js, REST APIs, admin dashboards, and scalable backend systems.'
  },
  {
    icon: '🌐',
    title: 'WordPress & Plugins',
    desc: 'WordPress customization, custom post types, and high-performance plugin development.'
  },
  {
    icon: '⚡',
    title: 'Performance Optimization',
    desc: 'Speed optimization, Varnish caching, Elasticsearch tuning, and Magento upgrade management.'
  }
];

export const contactInfo = {
  email: 'tufailkaran434@gmail.com',
  phone: '+92 317 9942601',
  linkedin: 'https://www.linkedin.com/in/tufailkaran/',
  github: 'https://github.com/tufailkaran'
};
