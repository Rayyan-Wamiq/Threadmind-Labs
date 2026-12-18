import React from "react";

const PILLAR_ICONS = {
  bolt: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M13.2 2.5L5.2 13.4H11.6L10.6 21.5L18.8 10.6H12.4L13.2 2.5Z"
        fill="#f97316"
        stroke="#ea580c"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3.2L5 6.3V11.6C5 16.2 8 20.1 12 21.3C16 20.1 19 16.2 19 11.6V6.3L12 3.2Z"
        stroke="#e11d2e"
        strokeWidth="1.9"
        strokeLinejoin="round"
        fill="rgba(225, 29, 46, 0.08)"
      />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" fill="none">
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="3.5"
        fill="rgba(99, 102, 241, 0.1)"
        stroke="#6366f1"
        strokeWidth="1.6"
      />
      <path
        d="M7.5 15.2L10.4 11.8L13.2 13.6L16.5 9.2"
        stroke="#e11d2e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  handshake: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M7.5 12.2L10.4 9.3C11.2 8.5 12.4 8.5 13.2 9.3L14.5 10.6C15.1 11.2 16 11.2 16.6 10.6L18.5 8.7"
        stroke="#d97706"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.8 11.5L7.4 7.9L10.2 9.5M20.2 11.5L16.6 7.9L14.2 9.2M6.2 14.5L9.4 17.7C10.5 18.8 12.3 18.8 13.4 17.7L17.8 13.3"
        stroke="#eab308"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

const DEFAULT_ABOUT_PAGE = {
  slug: "#core-strategic-pillars",
  breadcrumb: "About & Mission",
  heroPill: "Our Mission & Purpose",
  titlePrefix: "Technology Built to",
  titleAccent: "Empower Modern Enterprises",
  heroLead:
    "At Threadmind Labs, our mission is to bridge ambitious business strategy with disciplined engineering — delivering resilient software, dependable cloud infrastructure, and streamlined operations that create measurable, lasting impact.",
  ctaLabel: "Partner With Us →",
  stats: [
    { value: "100+", label: "Projects Successfully Delivered" },
    { value: "50+", label: "Enterprise & Growth Clients Served" },
    { value: "99.9%", label: "Production Uptime Guarantee" },
  ],
  missionCards: [
    {
      kind: "Our Mission",
      title: "Eliminating Friction Between Strategy and Execution",
      desc: "We exist to help growing organizations replace fragmented tools, fragile infrastructure, and manual bottlenecks with cohesive, high-performing digital systems. By combining custom software engineering, managed cloud operations, and structured back-office automation, we give leadership teams the reliability and speed needed to scale with confidence.",
    },
    {
      kind: "Our Vision",
      title: "The Trusted Technology Backbone for Scaling Teams",
      desc: "We envision a landscape where ambitious businesses of every size operate with enterprise-grade software quality, always-on infrastructure resilience, and lean operational workflows — backed by a transparent engineering partner invested in their long-term success.",
    },
  ],
  pillars: [
    {
      iconKey: "bolt",
      title: "Engineering Rigor First",
      desc: "Clean architecture, modular codebases, and automated testing ensure your platforms stay fast, adaptable, and maintainable years after launch.",
    },
    {
      iconKey: "shield",
      title: "Security & Reliability by Design",
      desc: "Least-privilege access, encrypted data pipelines, 24/7 monitoring, and clear SLA standards are embedded into every layer we deliver.",
    },
    {
      iconKey: "chart",
      title: "Outcome-Driven Execution",
      desc: "Every technical decision is anchored to measurable business results — faster cycle times, reduced operational drag, and stronger customer trust.",
    },
    {
      iconKey: "handshake",
      title: "Transparent Long-Term Partnership",
      desc: "Weekly demos, direct engineering access, documented handovers, and 100% client IP ownership with zero vendor lock-in.",
    },
  ],
  trustItems: [
    {
      num: "01",
      title: "Clarity Before Code",
      desc: "We align on architecture, security boundaries, and KPIs upfront so projects stay predictable from kickoff to production.",
    },
    {
      num: "02",
      title: "Full-Stack Ownership",
      desc: "From frontend interfaces to cloud DevOps and back-office automation, one accountable partner bridges every operational gap.",
    },
    {
      num: "03",
      title: "Built for Scale & Continuity",
      desc: "Systems are designed to handle 10x traffic, team growth, and evolving compliance needs without costly rebuilds.",
    },
  ],
  bottomCtaTitle: "Ready to Work With a Mission-Driven Engineering Partner?",
  bottomCtaDesc:
    "Tell us where your technology or operations are slowing you down — let's build a clear path forward.",
  bottomCtaLabel: "Start a Conversation →",
};

export const ABOUT_PAGES = {
  "Core Strategic Pillars": DEFAULT_ABOUT_PAGE,
  "Why Teams Trust Threadmind Labs": {
    ...DEFAULT_ABOUT_PAGE,
    slug: "#why-teams-trust-threadmind-labs",
  },
};

export default function AboutDetailPage({
  pageKey,
  onBackHome,
  onBackToAbout,
  onPartnerWithUs,
}) {
  const page = ABOUT_PAGES[pageKey] || DEFAULT_ABOUT_PAGE;
  const handlePartnerClick = onPartnerWithUs || onBackHome;

  return (
    <main className="sd-page about-detail-page">
      {/* Top Split Hero with Seamless Blended Headquarters Backdrop */}
      <section className="sd-hero about-detail-hero">
        <div className="about-bg-media about-detail-bg-media" aria-hidden="true">
          <img
            src="/haedquarter.png"
            alt=""
            className="about-bg-img"
          />
          <div className="about-bg-fade" />
        </div>
        <div className="w about-detail-hero-inner">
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
            <span className="sd-bc-current">{page.breadcrumb}</span>
          </nav>

          <div className="about-hero-copy">
            <span className="pill">{page.heroPill}</span>
            <h1 className="sd-title">
              {page.titlePrefix} <span className="r">{page.titleAccent}</span>
            </h1>
            <p className="sd-lead">{page.heroLead}</p>
            <div className="about-hero-actions">
              <button
                type="button"
                className="btn"
                onClick={handlePartnerClick}
              >
                {page.ctaLabel}
              </button>
              <button
                type="button"
                className="btn g sd-back-btn"
                onClick={onBackToAbout}
              >
                ← Back to Overview
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip + Our Mission & Vision Section */}
      <section className="mv-section">
        <div className="w">
          <div className="metrics-strip">
            {page.stats.map((metric) => (
              <div key={metric.label} className="metric-card">
                <strong className="metric-value">{metric.value}</strong>
                <span className="metric-label">{metric.label}</span>
              </div>
            ))}
          </div>

          <div className="mission-vision-row">
            {page.missionCards.map((card) => (
              <article key={card.title} className="mv-card">
                <div>
                  <span className="pill mv-pill">{card.kind}</span>
                </div>
                <h2 className="mv-title">{card.title}</h2>
                <p className="mv-desc">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Strategic Pillars Section */}
      <section className="pillars-section">
        <div className="w">
          <div className="sd-section-head">
            <h2>
              Core Strategic <span className="r">Pillars</span>
            </h2>
            <p className="sd-sub pillars-sub">
              Four non-negotiable standards that guide every architecture
              decision, deployment, and client engagement.
            </p>
          </div>
          <div className="pillars-grid">
            {page.pillars.map((pillar) => (
              <div key={pillar.title} className="pillar-card">
                <div className="pillar-icon" aria-hidden="true">
                  {PILLAR_ICONS[pillar.iconKey]}
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Teams Trust Threadmind Labs + CTA Banner */}
      <section className="trust-section">
        <div className="w">
          <div className="trust-grid">
            <div className="trust-copy">
              <span className="pill">Our Standards</span>
              <h2 className="trust-title">
                Why Teams Trust{" "}
                <span className="r">Threadmind Labs</span>
              </h2>
              <p className="sd-sub trust-sub">
                We measure our success by how reliably your systems perform in
                production and how effortlessly your teams can operate them.
              </p>
            </div>
            <div className="trust-cards">
              {page.trustItems.map((item) => (
                <div key={item.num} className="trust-card">
                  <div className="trust-badge">{item.num}</div>
                  <div>
                    <h3 className="trust-card-title">{item.title}</h3>
                    <p className="trust-card-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-cta-banner">
            <div className="about-cta-copy">
              <h4>{page.bottomCtaTitle}</h4>
              <p>{page.bottomCtaDesc}</p>
            </div>
            <button
              type="button"
              className="about-cta-btn"
              onClick={handlePartnerClick}
            >
              {page.bottomCtaLabel}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
