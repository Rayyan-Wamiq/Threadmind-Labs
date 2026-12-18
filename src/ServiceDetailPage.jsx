import React, { useState, useEffect } from "react";
import { TechLogo } from "./TechIcons.jsx";

const ICONS = {
  code: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M8.5 8L4 12L8.5 16M15.5 8L20 12L15.5 16M13.5 6L10.5 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M7.5 18H17C19.2 18 21 16.2 21 14C21 11.95 19.45 10.27 17.45 10.03C16.75 7.15 14.15 5 11 5C7.35 5 4.4 7.95 4.4 11.6C4.4 11.75 4.41 11.9 4.42 12.05C3.05 12.55 2.1 13.85 2.1 15.35C2.1 17.05 3.45 18 5.2 18H7.5Z"
        fill="currentColor"
      />
    </svg>
  ),
  gear: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.4 3.4C10.6 2.6 11.3 2 12 2C12.7 2 13.4 2.6 13.6 3.4L13.9 4.7C14.4 4.9 14.9 5.1 15.4 5.4L16.6 4.7C17.3 4.3 18.2 4.5 18.7 5L19.1 5.4C19.6 5.9 19.8 6.8 19.4 7.5L18.7 8.7C19 9.2 19.2 9.7 19.4 10.2L20.7 10.5C21.5 10.7 22 11.3 22 12C22 12.7 21.5 13.3 20.7 13.5L19.4 13.8C19.2 14.3 19 14.8 18.7 15.3L19.4 16.5C19.8 17.2 19.6 18.1 19.1 18.6L18.7 19C18.2 19.5 17.3 19.7 16.6 19.3L15.4 18.6C14.9 18.9 14.4 19.1 13.9 19.3L13.6 20.6C13.4 21.4 12.7 22 12 22C11.3 22 10.6 21.4 10.4 20.6L10.1 19.3C9.6 19.1 9.1 18.9 8.6 18.6L7.4 19.3C6.7 19.7 5.8 19.5 5.3 19L4.9 18.6C4.4 18.1 4.2 17.2 4.6 16.5L5.3 15.3C5 14.8 4.8 14.3 4.6 13.8L3.3 13.5C2.5 13.3 2 12.7 2 12C2 11.3 2.5 10.7 3.3 10.5L4.6 10.2C4.8 9.7 5 9.2 5.3 8.7L4.6 7.5C4.2 6.8 4.4 5.9 4.9 5.4L5.3 5C5.8 4.5 6.7 4.3 7.4 4.7L8.6 5.4C9.1 5.1 9.6 4.9 10.1 4.7L10.4 3.4ZM12 8.8C10.2 8.8 8.8 10.2 8.8 12C8.8 13.8 10.2 15.2 12 15.2C13.8 15.2 15.2 13.8 15.2 12C15.2 10.2 13.8 8.8 12 8.8Z"
        fill="currentColor"
      />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
        fill="currentColor"
      />
    </svg>
  ),
  blocks: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 6.5C4 5.12 5.12 4 6.5 4H10.5C11.88 4 13 5.12 13 6.5V10.5C13 11.88 11.88 13 10.5 13H6.5C5.12 13 4 11.88 4 10.5V6.5Z"
        fill="currentColor"
      />
      <path
        d="M14.5 11.5C14.5 10.67 15.17 10 16 10H18.5C19.33 10 20 10.67 20 11.5V18.5C20 19.33 19.33 20 18.5 20H11.5C10.67 20 10 19.33 10 18.5V16C10 15.17 10.67 14.5 11.5 14.5H14.5V11.5Z"
        fill="currentColor"
        opacity="0.72"
      />
    </svg>
  ),
  link: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M10 13.5L13.5 10M8.5 15.5L6.8 17.2C5.5 18.5 5.5 20.5 6.8 21.8C8.1 23.1 10.1 23.1 11.4 21.8L13.6 19.6C14.9 18.3 14.9 16.3 13.6 15M15.5 8.5L17.2 6.8C18.5 5.5 18.5 3.5 17.2 2.2C15.9 0.9 13.9 0.9 12.6 2.2L10.4 4.4C9.1 5.7 9.1 7.7 10.4 9"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  ),
  sync: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 12A8 8 0 0 1 17.6 6.3L20 4V10H14L16.2 7.8A6 6 0 0 0 6 12H4ZM20 12A8 8 0 0 1 6.4 17.7L4 20V14H10L7.8 16.2A6 6 0 0 0 18 12H20Z"
        fill="currentColor"
      />
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M14.5 4.5C17.8 4.2 19.8 6.2 19.5 9.5C19.3 11.7 17.8 14.2 15.2 16.2L11.8 19.6L10.3 15.7L6.4 14.2L9.8 10.8C11.8 8.2 14.3 6.7 14.5 4.5Z"
        fill="currentColor"
      />
      <circle cx="15" cy="9" r="1.5" fill="#ffffff" />
      <path
        d="M7 17L4.5 19.5M9.5 18.5L8 20M5.5 14.5L4 16"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3L4.5 6.3V11.8C4.5 16.6 7.7 20.8 12 22C16.3 20.8 19.5 16.6 19.5 11.8V6.3L12 3Z"
        fill="currentColor"
      />
      <path
        d="M8.8 12.2L11 14.4L15.5 9.8"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  radar: (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      <path
        d="M12 12L17.5 6.5M4 13H8.5L10.5 9L13.5 15L15.5 12H20"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
      <path
        d="M8 10.5V7.8C8 5.5 9.8 3.8 12 3.8C14.2 3.8 16 5.5 16 7.8V10.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="15.5" r="1.4" fill="#ffffff" />
    </svg>
  ),
  database: (
    <svg viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="currentColor" />
      <path
        d="M5 6.5V12C5 13.66 8.13 15 12 15C15.87 15 19 13.66 19 12V6.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M5 12V17.5C5 19.16 8.13 20.5 12 20.5C15.87 20.5 19 19.16 19 17.5V12"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  ),
  network: (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="7" y="3" width="10" height="18" rx="2.2" fill="currentColor" />
      <line x1="10.5" y1="18" x2="13.5" y2="18" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="9" y="5.5" width="6" height="9.5" rx="1" fill="#ffffff" opacity="0.24" />
    </svg>
  ),
};

export const SERVICE_PAGES = {
  "Custom Web Development": {
    slug: "#custom-web-development",
    breadcrumb: "Custom Web Development",
    heroPill: "Web & Software Engineering",
    titlePrefix: "Custom Web Development",
    titleAccent: "Built for Scale",
    heroLead:
      "We architect and engineer high-performance web applications, multi-tenant SaaS platforms, and resilient APIs tailored to your exact business workflows.",
    ctaLabel: "Request a Web Development Proposal →",
    badgeIcon: ICONS.code,
    featureBadge: "Enterprise Ready",
    featureTitle: "Engineering Software That Grows With Your Business",
    featureDesc:
      "Off-the-shelf tools force your teams to work around rigid limitations. Threadmind Labs designs and ships bespoke web systems from the ground up — combining intuitive user interfaces, clean domain-driven backends, and battle-tested cloud architecture so you own a fast, maintainable asset built for long-term growth.",
    featureHighlights: [
      "Modern Web Apps",
      "Scalable Architecture",
      "API Integrations",
    ],
    metrics: [
      { value: "< 100ms", label: "Target API Response Latency" },
      { value: "99.95%", label: "Production Release Stability" },
      { value: "2× Faster", label: "Delivery via Modular CI/CD" },
    ],
    capabilities: [
      {
        title: "Full-Stack Web Applications",
        desc: "Responsive, accessible React and TypeScript interfaces paired with strongly typed Node.js, Python, or Go backends.",
        icon: ICONS.bolt,
      },
      {
        title: "SaaS & Multi-Tenant Platforms",
        desc: "Role-based access control, tenant data isolation, subscription billing workflows, and self-serve admin portals.",
        icon: ICONS.blocks,
      },
      {
        title: "API Design & Integrations",
        desc: "Secure REST and GraphQL gateways connecting payment processors, ERPs, CRMs, and real-time webhook pipelines.",
        icon: ICONS.link,
      },
      {
        title: "Legacy System Modernization",
        desc: "Incremental migrations from aging monoliths to modular, containerized services without disrupting live operations.",
        icon: ICONS.sync,
      },
      {
        title: "Performance & Core Web Vitals",
        desc: "Bundle optimization, edge caching, query tuning, and Lighthouse-verified speed across desktop and mobile.",
        icon: ICONS.rocket,
      },
      {
        title: "Automated QA & App Security",
        desc: "End-to-end test suites, OWASP-aligned input/auth hardening, and zero-downtime deployment pipelines.",
        icon: ICONS.shield,
      },
    ],
    deliveryHeading: "How We Deliver Your Software",
    deliverySteps: [
      {
        num: "01",
        title: "Architecture & Discovery",
        desc: "Map user journeys, data models, security requirements, and technical milestones before writing a single line of code.",
      },
      {
        num: "02",
        title: "UI/UX & Iterative Sprints",
        desc: "Ship working builds every two weeks with interactive staging previews so stakeholders can validate early.",
      },
      {
        num: "03",
        title: "Integration & QA Hardening",
        desc: "Connect third-party systems, run automated regression and load tests, and lock down authentication and permissions.",
      },
      {
        num: "04",
        title: "Launch & Ongoing Evolution",
        desc: "Execute zero-downtime rollout with full documentation, observability dashboards, and continuous feature support.",
      },
    ],
    techTitle: "Technologies & Architecture We Deliver With",
    techGroups: [
      {
        label: "FRONTEND",
        items: ["React", "Next.js", "TypeScript", "Vite", "Tailwind CSS"],
      },
      {
        label: "BACKEND & APIS",
        items: ["Node.js", "Python / FastAPI", "Go", "REST", "GraphQL"],
      },
      {
        label: "DATA & STORAGE",
        items: ["PostgreSQL", "Redis", "MongoDB", "S3 Object Storage"],
      },
      {
        label: "QUALITY & DELIVERY",
        items: ["Playwright", "Docker", "GitHub Actions", "OpenAPI"],
      },
    ],
    faqs: [
      {
        q: "How long does a typical custom web application take to launch?",
        a: "Most MVPs and focused internal portals launch within 6 to 10 weeks, while full multi-tenant SaaS platforms typically span 12 to 18 weeks across phased milestones.",
      },
      {
        q: "Do we own 100% of the source code and intellectual property?",
        a: "Yes. Upon milestone completion and final handover, you retain 100% ownership of all custom source code, repositories, architecture documentation, and intellectual property with zero vendor lock-in.",
      },
      {
        q: "Can you integrate with our existing ERP, CRM, or payment gateway?",
        a: "Yes. We regularly build secure, bi-directional integrations with ERPs, CRMs, Stripe and other payment gateways, identity providers (SSO/OAuth), and custom REST, GraphQL, or webhook pipelines.",
      },
      {
        q: "What happens after the application goes live?",
        a: "We provide a structured post-launch stabilization window, full technical documentation, observability and alerting setup, and optional ongoing maintenance or feature-sprint retainers as your product grows.",
      },
    ],
    bottomCtaTitle: "Ready to Build Your Custom Web Platform?",
    bottomCtaDesc:
      "Share your requirements with our engineering team and get a clear architecture plan and timeline.",
    otherServices: [
      {
        title: "Managed IT Services",
        desc: "Cloud, DevOps and 24/7 support for uninterrupted operations.",
        icon: ICONS.cloud,
      },
      {
        title: "Back-Office Solutions",
        desc: "Workflow automation and operations support.",
        icon: ICONS.gear,
      },
    ],
  },
  "Back-Office Solutions": {
    slug: "#back-office-solutions",
    breadcrumb: "Back-Office Solutions",
    heroPill: "Operations & Workflow Automation",
    titlePrefix: "Back-Office Solutions",
    titleAccent: "That Eliminate Bottlenecks",
    heroLead:
      "Streamline repetitive workflows, unify fragmented operational data, and scale dedicated back-office execution without adding administrative overhead.",
    ctaLabel: "Get an Operations Plan →",
    badgeIcon: ICONS.gear,
    featureBadge: "Enterprise Ready",
    featureTitle: "Turn Manual Operational Drag Into Scalable Velocity",
    featureDesc:
      "Growing companies often lose thousands of hours to spreadsheet reconciliation, manual data entry, disconnected CRMs, and routine ticket coordination. Threadmind Labs combines intelligent workflow automation with structured operational execution so your core teams stay focused on customers and strategy.",
    featureHighlights: ["Business Process Automation", "Data Processing", "Operations Support"],
    metrics: [
      { value: "60%", label: "Less Manual Processing Time" },
      { value: "99.5%+", label: "QA Data Accuracy Standard" },
      { value: "24 hr", label: "Operational Turnaround SLA" },
    ],
    capabilities: [
      {
        title: "Business Process Automation",
        desc: "Automated approval routing, document & invoice intake, and cross-app workflows eliminating repetitive copy-paste work.",
        icon: ICONS.bolt,
      },
      {
        title: "Data Processing & Cleansing",
        desc: "High-volume validation, deduplication, enrichment, and structured ingestion across spreadsheets, CRMs, and databases.",
        icon: ICONS.database,
      },
      {
        title: "CRM & ERP Administration",
        desc: "Pipeline hygiene, product catalog updates, order-to-cash syncing, and executive KPI reporting dashboards.",
        icon: ICONS.network,
      },
    ],
    deliveryHeading: "How We Transform Your Back Office",
    deliverySteps: [
      {
        num: "01",
        title: "Process Audit & SOP Mapping",
        desc: "Document current bottlenecks, handoff delays, error hotspots, and tasks ready for automation or delegation.",
      },
      {
        num: "02",
        title: "Automation & Pod Setup",
        desc: "Build reliable API/workflow automations first, then pair remaining human-in-the-loop tasks with dedicated specialists.",
      },
      {
        num: "03",
        title: "Daily Execution & QA Sampling",
        desc: "Operate against documented SLAs with dual-check quality assurance and exception escalation protocols.",
      },
      {
        num: "04",
        title: "Weekly KPI Optimization",
        desc: "Review throughput, accuracy, and cycle-time metrics weekly to keep driving down unit operational costs.",
      },
    ],
    techTitle: "Platforms & Automation Tools We Support",
    techGroups: [
      {
        label: "CRM & HELPDESK",
        items: ["Salesforce", "HubSpot", "Zendesk", "Freshdesk", "Intercom"],
      },
      {
        label: "ERP & FINANCE",
        items: ["NetSuite", "Odoo", "QuickBooks", "Xero", "SAP"],
      },
      {
        label: "AUTOMATION",
        items: ["n8n", "Make", "Zapier", "Python Scripts", "Webhooks"],
      },
      {
        label: "DATA & BI",
        items: ["PostgreSQL", "Excel / Sheets", "Power BI", "Looker Studio"],
      },
    ],
    faqs: [
      {
        q: "How quickly can a back-office team or automation workflow go live?",
        a: "Most process audits and initial automation pods are live within 2 to 4 weeks, with full operational handover typically complete in 8 to 12 weeks.",
      },
      {
        q: "Can we combine automated scripts with human-in-the-loop verification?",
        a: "Yes. We design hybrid workflows where automation handles high-volume repetitive steps and trained specialists review exceptions and edge cases.",
      },
      {
        q: "Can capacity scale up during seasonal spikes or product launches?",
        a: "Yes. Our pod model and automation layer let you flex operational capacity up or down without long-term headcount commitments.",
      },
    ],
    bottomCtaTitle: "Ready to Streamline Your Operations?",
    bottomCtaDesc:
      "Tell us which workflows slow your team down and get a tailored automation and operations plan.",
    otherServices: [
      {
        title: "Custom Web Development",
        desc: "Full-stack web applications, SaaS platforms and APIs.",
        icon: ICONS.code,
      },
      {
        title: "Managed IT Services",
        desc: "Cloud, DevOps and 24/7 support for uninterrupted operations.",
        icon: ICONS.cloud,
      },
    ],
  },
  "Managed IT Services": {
    slug: "#managed-it-services",
    breadcrumb: "Managed IT Services",
    heroPill: "Cloud & Infrastructure Operations",
    titlePrefix: "Managed IT Services with",
    titleAccent: "24/7 Reliability",
    heroLead:
      "Proactive cloud operations, DevSecOps automation, and round-the-clock infrastructure monitoring that keep your enterprise systems fast, secure, and always online.",
    ctaLabel: "Schedule an Infrastructure Audit →",
    badgeIcon: ICONS.cloud,
    featureBadge: "Enterprise Ready",
    featureTitle: "Predictable, Secure Infrastructure Without Operational Stress",
    featureDesc:
      "Unplanned downtime, misconfigured cloud permissions, and manual deployments slow down every engineering and business team. Threadmind Labs operates as your dedicated cloud and DevOps partner — automating provisioning, hardening security posture, and resolving alerts before users ever notice.",
    featureHighlights: [
      "Cloud Solutions",
      "DevOps & Security",
      "24/7 Monitoring",
    ],
    metrics: [
      { value: "99.9%", label: "Uptime SLA Commitment" },
      { value: "< 15 min", label: "Critical Incident Response" },
      { value: "24/7/365", label: "Continuous Infrastructure NOC" },
    ],
    capabilities: [
      {
        title: "Cloud Architecture & Migration",
        desc: "Well-architected AWS, Azure, and GCP environments, zero-downtime migrations, and monthly FinOps cost optimization.",
        icon: ICONS.cloud,
      },
      {
        title: "DevOps & CI/CD Pipelines",
        desc: "Infrastructure as Code with Terraform, Kubernetes orchestration, automated testing gates, and instant rollback safety.",
        icon: ICONS.gear,
      },
      {
        title: "24/7 Monitoring & Alerting",
        desc: "Unified telemetry across uptime probes, logs, APM traces, and database health with automated runbook escalation.",
        icon: ICONS.radar,
      },
      {
        title: "Cybersecurity & Compliance",
        desc: "Zero-trust IAM, WAF & DDoS protection, automated vulnerability scanning, and controls aligned with SOC 2 & ISO 27001.",
        icon: ICONS.lock,
      },
      {
        title: "Backup & Disaster Recovery",
        desc: "Encrypted cross-region backups, scheduled recovery drills, and clearly defined RPO/RTO continuity targets.",
        icon: ICONS.database,
      },
      {
        title: "Network & Endpoint Governance",
        desc: "Secure VPN/Zero-Trust access, device policy management, OS patching schedules, and Tier 1–3 escalation support.",
        icon: ICONS.network,
      },
    ],
    deliveryHeading: "Our Infrastructure Onboarding & Ops Model",
    deliverySteps: [
      {
        num: "01",
        title: "Infrastructure & Risk Audit",
        desc: "Assess topology, single points of failure, cloud spend waste, and access controls within the first week.",
      },
      {
        num: "02",
        title: "Hardening & IaC Standardization",
        desc: "Codify environments in Terraform, enforce least-privilege IAM, and eliminate manual configuration drift.",
      },
      {
        num: "03",
        title: "Observability & Runbooks",
        desc: "Deploy real-time dashboards, threshold alerts, and automated incident runbooks connected to 24/7 on-call response.",
      },
      {
        num: "04",
        title: "Continuous FinOps & Patching",
        desc: "Deliver monthly reliability reviews, capacity planning, security updates, and cost-reduction optimizations.",
      },
    ],
    techTitle: "Cloud, DevOps & Observability Stack",
    techGroups: [
      {
        label: "CLOUD PROVIDERS",
        items: ["AWS", "Microsoft Azure", "Google Cloud", "Cloudflare"],
      },
      {
        label: "AUTOMATION & IAC",
        items: ["Terraform", "Kubernetes", "Docker", "Ansible", "GitHub Actions"],
      },
      {
        label: "OBSERVABILITY",
        items: ["Prometheus", "Grafana", "Datadog", "Sentry", "OpenTelemetry"],
      },
      {
        label: "SECURITY & ACCESS",
        items: ["Zero-Trust IAM", "Vault", "WAF", "SSO / SAML"],
      },
    ],
    faqs: [
      {
        q: "Can you take over an existing AWS, Azure, or on-prem setup without downtime?",
        a: "Yes. We begin with a non-intrusive audit and shadow monitoring phase, then transition IaC, backups, and on-call coverage seamlessly without interrupting live traffic.",
      },
      {
        q: "What are your response times for production incidents?",
        a: "Critical production incidents receive an engineer response in under 15 minutes 24/7/365, backed by automated escalation runbooks and clear SLA commitments.",
      },
      {
        q: "Will we retain full ownership of our cloud accounts?",
        a: "Yes. All AWS, Azure, GCP, and Cloudflare accounts, Terraform repositories, and security credentials remain 100% under your organization's direct ownership and billing.",
      },
      {
        q: "Do you help reduce existing cloud hosting bills?",
        a: "Yes. Monthly FinOps reviews pinpoint idle compute, oversized instances, unattached storage, and reservation opportunities to lower hosting spend without sacrificing headroom.",
      },
    ],
    bottomCtaTitle: "Looking for Hassle-Free 24/7 IT Operations?",
    bottomCtaDesc:
      "Book an infrastructure review and get an actionable roadmap for uptime, security, and cloud efficiency.",
    otherServices: [
      {
        title: "Custom Web Development",
        desc: "Full-stack web applications, SaaS platforms and APIs.",
        icon: ICONS.code,
      },
      {
        title: "Back-Office Solutions",
        desc: "Workflow automation and operations support.",
        icon: ICONS.gear,
      },
    ],
  },
};

function CheckMark() {
  return (
    <span className="sd-check-icon" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none">
        <path
          d="M3.5 8.3L6.5 11.2L12.5 4.8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function ServiceDetailPage({
  serviceTitle,
  onBackHome,
  onBackToServices,
  onRequestProposal,
  onSelectOtherService,
}) {
  const [openFaq, setOpenFaq] = useState(0);
  const page =
    SERVICE_PAGES[serviceTitle] || SERVICE_PAGES["Custom Web Development"];

  useEffect(() => {
    setOpenFaq(0);
  }, [serviceTitle]);

  return (
    <main className="sd-page">
      {/* Top Hero Section */}
      <section className="sd-hero">
        <div className="sd-hero-glow" aria-hidden="true" />
        <div className="w">
          <nav className="sd-breadcrumb" aria-label="Breadcrumb">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onBackToServices();
              }}
            >
              Services
            </a>
            <span aria-hidden="true">/</span>
            <span className="sd-bc-current">{page.breadcrumb}</span>
          </nav>

          <div className="sd-hero-grid">
            <div className="sd-hero-copy">
              <span className="pill">{page.heroPill}</span>
              <h1 className="sd-title">
                {page.titlePrefix}{" "}
                <span className="r">{page.titleAccent}</span>
              </h1>
              <p className="sd-lead">{page.heroLead}</p>
              <div className="sd-hero-actions">
                <button
                  type="button"
                  className="btn"
                  onClick={() => onRequestProposal(serviceTitle)}
                >
                  {page.ctaLabel}
                </button>
                <button
                  type="button"
                  className="btn g sd-back-btn"
                  onClick={onBackToServices}
                >
                  ← All Services
                </button>
              </div>
            </div>

            <div className="sd-feature-card">
              <div className="sd-feature-head">
                <div className="sd-feature-badge" aria-hidden="true">
                  {page.badgeIcon}
                </div>
                <span className="sd-enterprise-pill">{page.featureBadge}</span>
              </div>
              <h2 className="sd-feature-title">{page.featureTitle}</h2>
              <p className="sd-feature-desc">{page.featureDesc}</p>
              <ul className="sd-feature-list">
                {page.featureHighlights.map((item) => (
                  <li key={item}>
                    <CheckMark />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="sd-metrics">
            {page.metrics.map((metric) => (
              <div key={metric.label} className="sd-metric-card">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="sd-capabilities">
        <div className="w">
          <div className="sd-section-head">
            <span className="pill">What's Included</span>
            <h2>
              Core <span className="r">Capabilities</span>
            </h2>
            <p className="sd-sub">
              End-to-end execution designed for reliability, speed, and
              measurable business impact.
            </p>
          </div>

          <div className="sd-cap-grid">
            {page.capabilities.map((cap) => (
              <div key={cap.title} className="sd-cap-card">
                <div className="sd-cap-icon" aria-hidden="true">
                  {cap.icon}
                </div>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Approach & Tech Stack */}
      <section className="sd-delivery">
        <div className="w">
          <div className="sd-delivery-grid">
            <div className="sd-delivery-left">
              <div className="sd-section-head sd-delivery-head">
                <span className="pill">Delivery Approach</span>
                <h2>{page.deliveryHeading}</h2>
                <p className="sd-sub">
                  Clear milestones, transparent communication, and predictable
                  handover at every stage.
                </p>
              </div>

              <div className="sd-steps">
                {page.deliverySteps.map((step) => (
                  <div key={step.num} className="sd-step-card">
                    <span className="sd-step-num">{step.num}</span>
                    <div className="sd-step-body">
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sd-tech-card">
              <div>
                <span className="pill">Ecosystem &amp; Tools</span>
                <h3 className="sd-tech-title">{page.techTitle}</h3>
                <p className="sd-tech-sub">
                  We standardize on proven, well-supported technologies with
                  zero vendor lock-in.
                </p>
              </div>

              <div className="sd-tech-groups">
                {page.techGroups.map((group) => (
                  <div key={group.label} className="sd-tech-group">
                    <h4>{group.label}</h4>
                    <div className="sd-tech-tags">
                      {group.items.map((item) => (
                        <span key={item} className="sd-tech-tag">
                          <TechLogo name={item} />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ, Proposal CTA & Explore Other Services */}
      <section className="sd-bottom">
        <div className="w">
          <div className="sd-section-head">
            <span className="pill">Common Questions</span>
            <h2>
              Frequently Asked <span className="r">Questions</span>
            </h2>
          </div>

          <div className="sd-faq-list">
            {page.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`sd-faq-item ${isOpen ? "open" : ""}`}
                >
                  <button
                    type="button"
                    className="sd-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="sd-faq-symbol" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && <p className="sd-faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>

          <div className="cta sd-cta">
            <div className="sd-cta-copy">
              <h4>{page.bottomCtaTitle}</h4>
              <p>{page.bottomCtaDesc}</p>
            </div>
            <button
              type="button"
              className="cta-btn sd-cta-btn"
              onClick={() => onRequestProposal(serviceTitle)}
            >
              <span>{page.ctaLabel}</span>
            </button>
          </div>

          <div className="sd-other">
            <h3 className="sd-other-title">Explore Our Other Services</h3>
            <div className="sd-other-grid">
              {page.otherServices.map((svc) => (
                <div key={svc.title} className="sd-other-card">
                  <div className="sd-other-icon" aria-hidden="true">
                    {svc.icon}
                  </div>
                  <h4>{svc.title}</h4>
                  <p>{svc.desc}</p>
                  <button
                    type="button"
                    className="sd-other-link"
                    onClick={() => onSelectOtherService(svc.title)}
                  >
                    View Service Page →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
