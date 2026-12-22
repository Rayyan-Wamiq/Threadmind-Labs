import React, { useState, useEffect, useRef } from "react";
import "./styles.css";
import ServiceDetailPage, { SERVICE_PAGES } from "./ServiceDetailPage.jsx";
import AboutDetailPage, { ABOUT_PAGES } from "./AboutDetailPage.jsx";
import { CONTACT_CONFIG } from "./config.js";
const WHATSAPP_URL = CONTACT_CONFIG.whatsappUrl;
const go = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
};
const Logo = () => (
  <div className="logo-block">
    <img
      src="/logo.png"
      alt="Threadmind Labs TM Mark"
      className="h-12 w-auto object-contain shrink-0"
      style={{ mixBlendMode: "multiply" }}
    />
    <div className="logo-text">
      <div className="logo-title">
        <span>Threadmind</span>
        <span className="logo-red">Labs</span>
      </div>
      <div className="logo-tagline">
        <span className="logo-tagline-line"></span>
        <span className="logo-tagline-text">BUILD <span className="logo-tagline-dot">•</span> INNOVATE <span className="logo-tagline-dot">•</span> SCALE</span>
        <span className="logo-tagline-line"></span>
      </div>
    </div>
  </div>
);
function Rv({ children, d = 0, className = "", ...p }) {
  const r = useRef();
  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          r.current.classList.add("in");
          o.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    o.observe(r.current);
    return () => o.disconnect();
  }, []);
  return (
    <div
      ref={r}
      className={"rv " + className}
      style={{ transitionDelay: d + "s" }}
      {...p}
    >
      {children}
    </div>
  );
}
function Count({ to, suf }) {
  const [n, setN] = useState(0),
    r = useRef();
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      let t0 = performance.now();
      const f = (t) => {
        const k = Math.min((t - t0) / 1500, 1);
        setN(+(to * (1 - Math.pow(1 - k, 3))).toFixed(to % 1 ? 1 : 0));
        k < 1 && requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    });
    o.observe(r.current);
  }, []);
  return (
    <b ref={r}>
      {n}
      {suf}
    </b>
  );
}
function Nav({ activePage, onNavigate }) {
  const [s, setS] = useState(false),
    [a, setA] = useState("home"),
    [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const f = () => {
      setS(scrollY > 30);
      if (activePage) {
        setA(activePage);
        return;
      }
      const ids = ["home", "services", "process", "about", "contact"];
      let c = "home";
      ids.forEach((i) => {
        const el = document.getElementById(i);
        if (el && el.getBoundingClientRect().top < 220) c = i;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        c = "contact";
      }
      setA(c);
    };
    addEventListener("scroll", f);
    f();
    return () => removeEventListener("scroll", f);
  }, [activePage]);
  useEffect(() => {
    setMenuOpen(false);
  }, [activePage]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  const L = [
    ["home", "Home"],
    ["services", "Services"],
    ["process", "Process"],
    ["about", "About"],
    ["contact", "Contact"],
  ];
  const handleNav = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      go(id)(e);
    }
  };
  return (
    <nav className={s || activePage || menuOpen ? "s" : ""}>
      <div className="w">
        <a href="#home" className="logo-link" onClick={handleNav("home")}>
          <Logo />
        </a>
        <div className="links">
          {L.map(([i, t]) => (
            <a
              key={i}
              href={"#" + i}
              className={a === i ? "on" : ""}
              onClick={handleNav(i)}
            >
              {t}
            </a>
          ))}
        </div>
        <a className="btn nav-cta" href="#contact" onClick={handleNav("contact")}>
          Get Started →
        </a>
        <button
          type="button"
          className={`nav-toggle${menuOpen ? " open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-nav-drawer" className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <div className="mobile-menu-inner">
          {L.map(([i, t]) => (
            <a
              key={i}
              href={"#" + i}
              className={`mobile-menu-link${a === i ? " on" : ""}`}
              onClick={handleNav(i)}
            >
              {t}
            </a>
          ))}
          <a className="btn mobile-menu-cta" href="#contact" onClick={handleNav("contact")}>
            Get Started →
          </a>
        </div>
      </div>
    </nav>
  );
}
function Laptop() {
  return (
    <svg className="lap" viewBox="0 0 460 320">
      <defs>
        <linearGradient id="sc" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff5f6" />
          <stop offset="1" stopColor="#ffe8eb" />
        </linearGradient>
        <linearGradient id="bs" x1="0" x2="1">
          <stop stopColor="#e2e5ee" />
          <stop offset="50%" stopColor="#c7ccd8" />
          <stop offset="100%" stopColor="#9aa0b2" />
        </linearGradient>
        <linearGradient id="bz" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#261217" />
          <stop offset="100%" stopColor="#120709" />
        </linearGradient>
        <clipPath id="screenClip">
          <path d="M100 40 L380 29 L388 205 L92 214Z" />
        </clipPath>
        <linearGradient id="screenSheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="screenEdge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e11d2e" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#1a060a" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Laptop body / bezel */}
      <path
        d="M90 30 L390 18 L400 215 L80 225Z"
        fill="url(#bz)"
        stroke="#e11d2e"
        strokeWidth="3.5"
      />

      {/* Screen background */}
      <path d="M100 40 L380 29 L388 205 L92 214Z" fill="url(#sc)" />

      {/* Laptop screen wallpaper — bright, crisp, full-bleed inside angled display */}
      <g clipPath="url(#screenClip)">
        <image
          href="/Laptop.png"
          x="91"
          y="28"
          width="299"
          height="188"
          preserveAspectRatio="xMidYMid slice"
          opacity="1"
          style={{ filter: "brightness(1.06) contrast(1.08) saturate(1.12)" }}
        />
        {/* Subtle glossy glass reflection streak */}
        <path d="M98 36 L245 31 L168 212 L90 214Z" fill="url(#screenSheen)" />
        {/* Very subtle inner edge depth without dulling the artwork */}
        <path
          d="M100 40 L380 29 L388 205 L92 214Z"
          fill="url(#screenEdge)"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
        />
      </g>

      {/* Animated process indicators on screen */}
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={116 + i * 18}
          y={54}
          width="10"
          height="4"
          rx="2"
          fill="#e11d2e"
          opacity={0.45 + i * 0.15}
        >
          <animate
            attributeName="opacity"
            values=".25;1;.25"
            dur="2s"
            begin={i * 0.3 + "s"}
            repeatCount="indefinite"
          />
        </rect>
      ))}

      {/* Laptop base */}
      <path d="M40 232 L420 220 L450 262 L10 276Z" fill="url(#bs)" />
      <path d="M60 236 L410 226 L428 254 L38 266Z" fill="#2b0b11" />
      <path d="M185 262 L300 258 L305 268 L180 272Z" fill="#b4b9c8" />
    </svg>
  );
}
function Hero() {
  return (
    <section id="home" className="hero">
      <div
        className="blob"
        style={{ width: 420, height: 420, right: -80, top: 40 }}
      />
      <div className="w">
        <div>
          <Rv>
            <span className="pill">Next-Gen IT Solutions</span>
          </Rv>
          <Rv d=".1">
            <h1>
              Scale Your Business
              <br />
              with <span className="r">Threadmind Labs</span>
            </h1>
          </Rv>
          <Rv d=".2">
            <p className="l">
              We build innovative software, deliver reliable IT services, and
              streamline operations for modern startups and enterprises.
            </p>
          </Rv>
        </div>
        <div className="stage">
          <Laptop />
          <div className="chip" style={{ left: "6%", top: "18%" }}>
            ☁↑
          </div>
          <div
            className="chip"
            style={{ right: "4%", top: "36%", animationDelay: "-1s" }}
          >
            &lt;/&gt;
          </div>
          <div
            className="chip"
            style={{ right: "12%", bottom: "12%", animationDelay: "-2s" }}
          >
            ▤
          </div>
        </div>
      </div>
      <div className="w">
        <Rv style={{ gridColumn: "1/-1" }}>
          <div className="trust">
            <span>Trusted by Growing Businesses</span>
            <span className="brand" style={{ color: "#2674AF" }}>Microsoft</span>
            <span className="brand" style={{ color: "#4285F4" }}>Google</span>
            <span className="brand" style={{ color: "#1877F2" }}>Meta</span>
            <span className="brand" style={{ color: "#FF9900" }}>AWS</span>
            <span className="brand" style={{ color: "#F80000" }}>Oracle</span>
          </div>
        </Rv>
      </div>
    </section>
  );
}
const SV = [
  [
    "</>",
    "Custom Web Development",
    "Full-stack web applications, SaaS platforms and APIs.",
    ["Modern Web Apps", "Scalable Architecture", "API Integrations"],
  ],
  [
    "☁",
    "Managed IT Services",
    "Cloud, DevOps and 24/7 support for uninterrupted operations.",
    ["Cloud Solutions", "DevOps & Security", "24/7 Monitoring"],
  ],
  [
    "⚙",
    "Back-Office Solutions",
    "Workflow automation and operations support.",
    ["Business Process Automation", "Data Processing", "Operations Support"],
  ],
];

const PROCESS_STEPS = [
  {
    title: "Discover & Strategize",
    desc: "Understand your goals and plan the right strategy.",
    tilt: "-8deg",
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <defs>
          <linearGradient id="ps-g1" x1="6" y1="6" x2="30" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff4d5c" />
            <stop offset="55%" stopColor="#e11d2e" />
            <stop offset="100%" stopColor="#990916" />
          </linearGradient>
        </defs>
        <path
          d="M8 9.5C8 7.57 9.57 6 11.5 6H25.5C27.43 6 29 7.57 29 9.5V20.5C29 22.43 27.43 24 25.5 24H19.8L14.6 29.2C14 29.8 13 29.38 13 28.5V24H11.5C9.57 24 8 22.43 8 20.5V9.5Z"
          fill="url(#ps-g1)"
        />
        <circle cx="14.2" cy="15" r="1.75" fill="#fff" />
        <circle cx="18.5" cy="15" r="1.75" fill="#fff" />
        <circle cx="22.8" cy="15" r="1.75" fill="#fff" />
      </svg>
    ),
  },
  {
    title: "Design & Develop",
    desc: "Build innovative solutions with your vision in mind.",
    tilt: "6deg",
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <defs>
          <linearGradient id="ps-g2" x1="7" y1="29" x2="29" y2="7" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#990916" />
            <stop offset="55%" stopColor="#e11d2e" />
            <stop offset="100%" stopColor="#ff5362" />
          </linearGradient>
        </defs>
        <path
          d="M23.6 6.8L29.2 12.4L14.4 27.2L7.5 28.5L8.8 21.6L23.6 6.8Z"
          fill="url(#ps-g2)"
        />
        <path
          d="M21.2 9.2L26.8 14.8"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M8.8 21.6L14.4 27.2L7.5 28.5L8.8 21.6Z"
          fill="#ffffff"
          fillOpacity="0.9"
        />
        <path
          d="M7.5 28.5L9.9 27.9L8.1 26.1L7.5 28.5Z"
          fill="#8f0814"
        />
      </svg>
    ),
  },
  {
    title: "Integrate & Optimize",
    desc: "Ensure seamless integration and peak performance.",
    tilt: "-6deg",
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <defs>
          <linearGradient id="ps-g3" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff4d5c" />
            <stop offset="55%" stopColor="#e11d2e" />
            <stop offset="100%" stopColor="#930814" />
          </linearGradient>
        </defs>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M15.8 5.2C16.1 4.1 17 3.4 18 3.4C19 3.4 19.9 4.1 20.2 5.2L20.6 7C21.3 7.2 22 7.5 22.6 7.9L24.2 6.9C25.1 6.3 26.3 6.5 27 7.2L28.8 9C29.5 9.7 29.7 10.9 29.1 11.8L28.1 13.4C28.5 14 28.8 14.7 29 15.4L30.8 15.8C31.9 16.1 32.6 17 32.6 18C32.6 19 31.9 19.9 30.8 20.2L29 20.6C28.8 21.3 28.5 22 28.1 22.6L29.1 24.2C29.7 25.1 29.5 26.3 28.8 27L27 28.8C26.3 29.5 25.1 29.7 24.2 29.1L22.6 28.1C22 28.5 21.3 28.8 20.6 29L20.2 30.8C19.9 31.9 19 32.6 18 32.6C17 32.6 16.1 31.9 15.8 30.8L15.4 29C14.7 28.8 14 28.5 13.4 28.1L11.8 29.1C10.9 29.7 9.7 29.5 9 28.8L7.2 27C6.5 26.3 6.3 25.1 6.9 24.2L7.9 22.6C7.5 22 7.2 21.3 7 20.6L5.2 20.2C4.1 19.9 3.4 19 3.4 18C3.4 17 4.1 16.1 5.2 15.8L7 15.4C7.2 14.7 7.5 14 7.9 13.4L6.9 11.8C6.3 10.9 6.5 9.7 7.2 9L9 7.2C9.7 6.5 10.9 6.3 11.8 6.9L13.4 7.9C14 7.5 14.7 7.2 15.4 7L15.8 5.2ZM18 13.2C15.35 13.2 13.2 15.35 13.2 18C13.2 20.65 15.35 22.8 18 22.8C20.65 22.8 22.8 20.65 22.8 18C22.8 15.35 20.65 13.2 18 13.2Z"
          fill="url(#ps-g3)"
        />
      </svg>
    ),
  },
  {
    title: "Scale & Support",
    desc: "Launch, monitor, and provide ongoing support.",
    tilt: "7deg",
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <defs>
          <linearGradient id="ps-g4" x1="8" y1="5" x2="28" y2="31" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff4d5c" />
            <stop offset="55%" stopColor="#e11d2e" />
            <stop offset="100%" stopColor="#910814" />
          </linearGradient>
        </defs>
        <path
          d="M18 4.8L8.2 9.1V17C8.2 23.4 12.4 28.9 18 30.8C23.6 28.9 27.8 23.4 27.8 17V9.1L18 4.8Z"
          fill="url(#ps-g4)"
        />
        <path
          d="M13.3 17.8L16.5 21L23 14.2"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const SERVICE_DETAILS = {
  "Custom Web Development": {
    titlePrefix: "Custom",
    titleAccent: "Web Development",
    variant: "web",
    overview:
      "Full-stack web applications, SaaS platforms, custom portals, REST/GraphQL APIs, scalable cloud-ready architecture, responsive UI/UX, performance optimization, and third-party integrations built to grow with your business.",
    deliverables: [
      "Full-stack web applications & SaaS platforms",
      "Custom client portals & admin dashboards",
      "REST & GraphQL APIs",
      "Scalable cloud-ready architecture",
      "Responsive UI/UX design",
      "Performance optimization",
      "Third-party service integrations",
    ],
    idealFor:
      "Startups, growing businesses, and enterprises that need a custom digital presence tailored to their workflow.",
    businessImpact:
      "Faster time-to-market, scalable growth, seamless user experiences, and integrated systems that scale as your business expands.",
    whyChoose: [
      "Clean, scalable code built for long-term maintenance",
      "Transparent communication and regular progress updates",
      "Responsive design that looks great on every device",
    ],
  },
  "Managed IT Services": {
    titlePrefix: "Managed",
    titleAccent: "IT Services",
    variant: "cloud",
    overview:
      "Cloud infrastructure setup & migration (AWS, Azure, GCP), CI/CD DevOps pipelines, automated backups, security hardening & compliance monitoring, and 24/7 proactive uptime support for uninterrupted operations.",
    deliverables: [
      "Cloud infrastructure setup & migration (AWS, Azure, GCP)",
      "CI/CD DevOps pipelines",
      "Automated backups & disaster recovery",
      "Security hardening & compliance monitoring",
      "24/7 proactive uptime support",
    ],
    idealFor:
      "Businesses that need reliable, secure, and always-on IT infrastructure without managing it in-house.",
    businessImpact:
      "Reduced downtime, a stronger security posture, predictable IT costs, and round-the-clock peace of mind.",
    whyChoose: [
      "Reliable uptime with 24/7 proactive monitoring",
      "Fast incident response and rapid resolution",
      "Security-focused infrastructure and compliance assurance",
    ],
  },
  "Back-Office Solutions": {
    titlePrefix: "Back-Office",
    titleAccent: "Solutions",
    variant: "ops",
    overview:
      "End-to-end business process automation, CRM/ERP workflow integration, structured data processing & reporting, internal dashboards, and dedicated operational support to streamline your operations.",
    deliverables: [
      "End-to-end business process automation",
      "CRM/ERP workflow integration",
      "Structured data processing & reporting",
      "Internal dashboards & analytics",
      "Dedicated operational support",
    ],
    idealFor:
      "Teams looking to eliminate manual work and streamline internal operations across departments.",
    businessImpact:
      "Increased operational efficiency, fewer manual errors, real-time visibility into operations, and freed-up team capacity.",
    whyChoose: [
      "Accuracy in data processing and reporting",
      "Significant time savings through automation",
      "Streamlined workflows across departments",
    ],
  },
};

function ModalCheckIcon() {
  return (
    <span className="modal-check-circle" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none">
        <path
          d="M3.5 8.3L6.5 11.2L12.5 4.8"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function ModalFloatingBadge({ variant, position }) {
  const renderIcon = () => {
    if (variant === "web" && position === "top") {
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M8.5 7.5L4 12L8.5 16.5M15.5 7.5L20 12L15.5 16.5M13.5 6L10.5 18"
            stroke="#fff"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    if (
      (variant === "web" && position === "bottom") ||
      (variant === "cloud" && position === "top")
    ) {
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M7.5 18H16.8C19 18 20.5 16.4 20.5 14.4C20.5 12.6 19.2 11.1 17.5 10.9C17 7.9 14.5 5.8 11.5 5.8C8.3 5.8 5.8 8.3 5.7 11.4C4.1 11.9 3 13.3 3 15C3 16.7 4.4 18 6.2 18H7.5Z"
            fill="#fff"
          />
        </svg>
      );
    }
    if (variant === "cloud" && position === "bottom") {
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3.5L5 6.5V11.8C5 16 8 19.6 12 20.8C16 19.6 19 16 19 11.8V6.5L12 3.5Z"
            stroke="#fff"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9 12L11.2 14.2L15.3 9.8"
            stroke="#fff"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    if (variant === "ops" && position === "top") {
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3.2" stroke="#fff" strokeWidth="2.1" />
          <path
            d="M12 4V6.2M12 17.8V20M4 12H6.2M17.8 12H20M6.3 6.3L7.9 7.9M16.1 16.1L17.7 17.7M17.7 6.3L16.1 7.9M7.9 16.1L6.3 17.7"
            stroke="#fff"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M5 18V12M10.5 18V7.5M16 18V10.5M20 18H4"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  };

  return (
    <div className={`hero-float-chip ${position}`}>{renderIcon()}</div>
  );
}

function ModalHeroVisual({ variant }) {
  return (
    <div className="modal-hero-visual" aria-hidden="true">
      <div className="hero-visual-glow" />
      <ModalFloatingBadge variant={variant} position="top" />

      <div className="hero-laptop-stage">
        <svg className="hero-laptop-svg" viewBox="0 0 360 245" fill="none">
          <defs>
            <linearGradient id="ml-bezel" x1="65" y1="22" x2="295" y2="178" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2c2427" />
              <stop offset="100%" stopColor="#0f0a0c" />
            </linearGradient>
            <linearGradient id="ml-screen" x1="80" y1="30" x2="285" y2="170" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1b070b" />
              <stop offset="55%" stopColor="#0e0507" />
              <stop offset="100%" stopColor="#26080e" />
            </linearGradient>
            <radialGradient id="ml-screen-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#e11d2e" stopOpacity="0.48" />
              <stop offset="65%" stopColor="#a30c18" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ml-deck" x1="26" y1="184" x2="320" y2="218" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f2eff2" />
              <stop offset="50%" stopColor="#d2cbd1" />
              <stop offset="100%" stopColor="#a79ea6" />
            </linearGradient>
            <linearGradient id="ml-deck-lip" x1="20" y1="208" x2="255" y2="226" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#b9b0b7" />
              <stop offset="100%" stopColor="#7a6f77" />
            </linearGradient>
            <linearGradient id="ml-orbit-back" x1="40" y1="150" x2="345" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff4a58" stopOpacity="0.2" />
              <stop offset="60%" stopColor="#d81324" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8f0914" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="ml-orbit-front" x1="125" y1="168" x2="342" y2="75" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff5b68" stopOpacity="0.1" />
              <stop offset="45%" stopColor="#e11d2e" />
              <stop offset="100%" stopColor="#990814" />
            </linearGradient>
            <clipPath id="ml-screen-clip">
              <path d="M84 42 L286 24 C290 23.6 293 26.5 292.4 30.8 L277 156 C276.6 159.2 274 161.6 270.8 162 L92 179 C88.5 179.3 85.8 176.6 85.4 173 L79 48 C78.7 44.8 81 42.3 84 42 Z" />
            </clipPath>
          </defs>

          {/* Back portion of red orbital ring */}
          <path
            d="M 48 145 C 32 105, 118 48, 232 42 C 308 38, 344 58, 336 86"
            stroke="url(#ml-orbit-back)"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />

          {/* Soft floor shadow */}
          <ellipse cx="168" cy="218" rx="118" ry="13" fill="#b31222" opacity="0.14" />

          {/* Laptop lid outer frame */}
          <path
            d="M78 36 L290 17 C296 16.5 300 20.5 299 26.5 L283 160 C282.3 165 278.5 168.5 273.5 169 L88 186 C83 186.5 79.2 182.8 78.6 177.5 L72 43 C71.6 39 74.2 36.4 78 36 Z"
            fill="url(#ml-bezel)"
            stroke="#59484d"
            strokeWidth="1.2"
          />

          {/* Laptop dark glossy display */}
          <g clipPath="url(#ml-screen-clip)">
            <rect x="70" y="18" width="232" height="168" fill="url(#ml-screen)" />
            <ellipse cx="186" cy="100" rx="88" ry="62" fill="url(#ml-screen-glow)" />
            {/* Subtle diagonal screen glass reflection */}
            <path d="M74 20 L185 20 L125 182 L74 182 Z" fill="#ffffff" opacity="0.045" />
            {/* Authentic TM swoosh logo centered on angled screen */}
            <g transform="translate(186, 102) skewY(-4.5) scale(1.0)">
              <image
                href="/logo-mark.png"
                x="-58"
                y="-50"
                width="116"
                height="100"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>
          </g>

          {/* Laptop aluminum base deck */}
          <path
            d="M84 185 L278 167 L334 196 C337 197.5 336 201 332 201.6 L156 225 C150 225.8 143 225.2 137 223 L24 198 C20 197 21 193.5 25 192.6 L84 185 Z"
            fill="url(#ml-deck)"
          />
          {/* Recessed keyboard area */}
          <path
            d="M89 187 L262 172 L292 187 L119 204 Z"
            fill="#2b2125"
            opacity="0.82"
          />
          {/* Trackpad */}
          <path
            d="M150 205 L210 198 L226 206 L166 214 Z"
            fill="#b6aeb5"
            stroke="#988e96"
            strokeWidth="0.7"
          />
          {/* Front metallic edge */}
          <path
            d="M22 196 L146 223 L334 198 L333 203 L147 229 L23 201 Z"
            fill="url(#ml-deck-lip)"
          />
          {/* Crimson bottom edge accent */}
          <path
            d="M148 228 L295 208"
            stroke="#e11d2e"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Front sweeping red orbital swoosh crossing in front of laptop */}
          <path
            d="M 105 162 C 180 176, 305 142, 336 86 C 340 78, 338 69, 331 64 C 336 74, 326 94, 294 114 C 248 143, 165 168, 105 162 Z"
            fill="url(#ml-orbit-front)"
          />
        </svg>
      </div>

      <ModalFloatingBadge variant={variant} position="bottom" />
    </div>
  );
}

function ServiceModal({ service, onClose, onViewMore }) {
  const detail = SERVICE_DETAILS[service.title];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative diagonal rose-crimson swoosh backdrop & dot matrix */}
        <div className="modal-bg-fx" aria-hidden="true">
          <div className="modal-bg-swoosh" />
          <div className="modal-bg-streak modal-bg-streak-1" />
          <div className="modal-bg-streak modal-bg-streak-2" />
          <div className="modal-bg-blush-bottom" />
          <div className="modal-bg-dots" />
        </div>

        <div className="modal-inner">
          {/* Top bar — Glossy TM mark + Threadmind Labs left, close button right */}
          <div className="modal-topbar">
            <div className="modal-brand">
              <div className="tm-badge">
                <img
                  src="/logo-mark-white.png"
                  alt="Threadmind Labs TM"
                  className="tm-badge-img"
                />
              </div>
              <span className="modal-brand-sep" aria-hidden="true" />
              <div className="modal-brand-text">
                <span className="modal-brand-name">Threadmind</span>
                <span className="modal-brand-sub">Labs</span>
              </div>
            </div>
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close modal"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M5.5 5.5L14.5 14.5M14.5 5.5L5.5 14.5"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Hero block — two-tone title + overview left, 3D TM laptop visual right */}
          <div className="modal-hero">
            <div className="modal-hero-text">
              <h2 id="service-modal-title" className="modal-title">
                {detail.titlePrefix}{" "}
                <span className="red">{detail.titleAccent}</span>
              </h2>
              <p className="modal-overview">{detail.overview}</p>
            </div>
            <ModalHeroVisual variant={detail.variant} />
          </div>

          {/* Key Deliverables card — 2-column grid with blush circle checkmarks */}
          <div className="modal-card">
            <div className="card-header">
              <div className="card-icon-halo" aria-hidden="true">
                <div className="card-icon-core">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M14.5 4.5C17.8 4.2 19.8 6.2 19.5 9.5C19.3 11.7 17.8 14.2 15.2 16.2L11.8 19.6L10.3 15.7L6.4 14.2L9.8 10.8C11.8 8.2 14.3 6.7 14.5 4.5Z"
                      fill="#fff"
                    />
                    <circle cx="15" cy="9" r="1.5" fill="#e11d2e" />
                    <path
                      d="M7 17L4.5 19.5M9.5 18.5L8 20M5.5 14.5L4 16"
                      stroke="#fff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="card-title-wrap">
                <h3 className="card-title">Key Deliverables</h3>
                <span className="card-title-underline" aria-hidden="true" />
              </div>
            </div>
            <div className="deliverables-grid">
              {detail.deliverables.map((item, i) => (
                <div key={i} className="deliverable-item">
                  <ModalCheckIcon />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom 3-card row */}
          <div className="modal-bottom-grid">
            <div className="bottom-card">
              <div className="bottom-card-head">
                <div className="bottom-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9.5 18H14.5M10.5 20.5H13.5M12 4.5C8.9 4.5 6.5 6.9 6.5 9.9C6.5 11.9 7.6 13.7 9.2 14.7C9.6 15 9.9 15.5 9.9 16H14.1C14.1 15.5 14.4 15 14.8 14.7C16.4 13.7 17.5 11.9 17.5 9.9C17.5 6.9 15.1 4.5 12 4.5Z"
                      stroke="#e11d2e"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="#e11d2e1a"
                    />
                  </svg>
                </div>
                <h4 className="card-title">Ideal For</h4>
              </div>
              <p className="card-copy">{detail.idealFor}</p>
            </div>

            <div className="bottom-card">
              <div className="bottom-card-head">
                <div className="bottom-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6.5 18.5V14.5M11.5 18.5V11M16.5 18.5V8"
                      stroke="#e11d2e"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M5.5 12L10.5 8.2L14 10.2L19 5.5M19 5.5H15.5M19 5.5V9"
                      stroke="#1a1114"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h4 className="card-title">Business Impact</h4>
              </div>
              <p className="card-copy">{detail.businessImpact}</p>
            </div>

            <div className="bottom-card">
              <div className="bottom-card-head">
                <div className="bottom-card-icon solid-red" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10.4 3.4C10.6 2.6 11.3 2 12 2C12.7 2 13.4 2.6 13.6 3.4L13.9 4.7C14.4 4.9 14.9 5.1 15.4 5.4L16.6 4.7C17.3 4.3 18.2 4.5 18.7 5L19.1 5.4C19.6 5.9 19.8 6.8 19.4 7.5L18.7 8.7C19 9.2 19.2 9.7 19.4 10.2L20.7 10.5C21.5 10.7 22 11.3 22 12C22 12.7 21.5 13.3 20.7 13.5L19.4 13.8C19.2 14.3 19 14.8 18.7 15.3L19.4 16.5C19.8 17.2 19.6 18.1 19.1 18.6L18.7 19C18.2 19.5 17.3 19.7 16.6 19.3L15.4 18.6C14.9 18.9 14.4 19.1 13.9 19.3L13.6 20.6C13.4 21.4 12.7 22 12 22C11.3 22 10.6 21.4 10.4 20.6L10.1 19.3C9.6 19.1 9.1 18.9 8.6 18.6L7.4 19.3C6.7 19.7 5.8 19.5 5.3 19L4.9 18.6C4.4 18.1 4.2 17.2 4.6 16.5L5.3 15.3C5 14.8 4.8 14.3 4.6 13.8L3.3 13.5C2.5 13.3 2 12.7 2 12C2 11.3 2.5 10.7 3.3 10.5L4.6 10.2C4.8 9.7 5 9.2 5.3 8.7L4.6 7.5C4.2 6.8 4.4 5.9 4.9 5.4L5.3 5C5.8 4.5 6.7 4.3 7.4 4.7L8.6 5.4C9.1 5.1 9.6 4.9 10.1 4.7L10.4 3.4ZM12 8.8C10.2 8.8 8.8 10.2 8.8 12C8.8 13.8 10.2 15.2 12 15.2C13.8 15.2 15.2 13.8 15.2 12C15.2 10.2 13.8 8.8 12 8.8Z"
                      fill="#fff"
                    />
                  </svg>
                </div>
                <h4 className="card-title">Why Choose Us?</h4>
              </div>
              <ul className="check-list">
                {detail.whyChoose.map((item, i) => (
                  <li key={i}>
                    <ModalCheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom footer row — View More Details CTA left + signature accent strip right */}
          <div className="modal-footer">
            <button
              type="button"
              className="modal-details-btn"
              onClick={() => onViewMore?.(service)}
            >
              <span>View More Details</span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 4L10 8L6 12"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="modal-footer-accent" aria-hidden="true">
              <span className="accent-line" />
              <span className="accent-slash" />
              <span className="accent-slash" />
              <span className="accent-slash" />
              <span className="accent-slash" />
              <span className="accent-bar" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Services({ modalService, setModalService, onViewMore }) {
  useEffect(() => {
    document.body.classList.toggle("no-scroll", !!modalService);
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [modalService]);

  const handleOpen = (svc) => (e) => {
    e.preventDefault();
    setModalService(svc);
  };

  const handleClose = () => setModalService(null);

  return (
    <section id="services">
      <div className="stripe" />
      <div className="w">
        <Rv>
          <span className="pill">Our Services</span>
          <h2>
            Comprehensive Technology
            <br />
            Solutions for Your Business
          </h2>
          <p className="l" style={{ maxWidth: 600 }}>
            From development to operations — we've got you covered.
          </p>
        </Rv>
        <div className="grid3" style={{ marginTop: 34 }}>
          {SV.map(([i, t, d, l], k) => (
            <Rv key={t} d={k * 0.12}>
              <div className="card sv">
                <div className="ic">{i}</div>
                <h3>{t}</h3>
                <p>{d}</p>
                <ul>
                  {l.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <a
                  className="more"
                  onClick={handleOpen({ icon: i, title: t })}
                  role="button"
                >
                  Learn More →
                </a>
              </div>
            </Rv>
          ))}
        </div>
        {modalService && (
          <ServiceModal
            service={modalService}
            onClose={handleClose}
            onViewMore={onViewMore}
          />
        )}
        <Rv>
          <div className="proc-showcase" id="process">
            <div className="proc-bg-fx" aria-hidden="true">
              <div className="proc-glow-left" />
              <div className="proc-glow-right" />
              <div className="proc-dots-left" />
              <div className="proc-dots-right" />
            </div>

            <div className="proc-head">
              <div className="proc-pill-row">
                <span className="proc-pill-line" aria-hidden="true" />
                <span className="pill proc-pill">Our Engagement Process</span>
                <span className="proc-pill-line" aria-hidden="true" />
              </div>
              <h2 className="proc-title">
                Our <span className="r">Engagement</span> Process
              </h2>
              <p className="proc-sub">
                A structured approach to turn your ideas into scalable, impactful solutions.
              </p>
              <span className="proc-underline" aria-hidden="true" />
            </div>

            <div className="proc-steps">
              <div className="proc-connector-line" aria-hidden="true" />
              {PROCESS_STEPS.map((step, i) => (
                <React.Fragment key={step.title}>
                  <div className="proc-card">
                    <div
                      className="proc-icon-tile"
                      style={{ "--tile-tilt": step.tilt }}
                      aria-hidden="true"
                    >
                      <div className="proc-icon-inner">{step.icon}</div>
                    </div>
                    <span className="proc-step-num">{i + 1}</span>
                    <h4 className="proc-step-title">{step.title}</h4>
                    <p className="proc-step-desc">{step.desc}</p>
                    <span className="proc-step-dash" aria-hidden="true" />
                  </div>
                  {i < PROCESS_STEPS.length - 1 && (
                    <div
                      className={`proc-arrow-badge proc-arrow-${i + 1}`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 16 16" fill="none">
                        <path
                          d="M6 4.2L9.8 8L6 11.8"
                          stroke="currentColor"
                          strokeWidth="2.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Rv>
        <Rv>
          <div className="cta">
            <div className="cta-left">
              <div className="cta-rocket" aria-hidden="true">
                <svg viewBox="0 0 28 28" fill="none">
                  <path
                    d="M17.2 4.6C21.2 4.2 23.8 6.8 23.4 10.8C23.1 13.6 21.2 16.6 18 19L13.8 23.2L12 18.4L7.2 16.6L11.4 12.4C13.8 9.2 16.8 7.3 17.2 4.6Z"
                    fill="#ffffff"
                  />
                  <circle cx="17.8" cy="10.2" r="1.8" fill="#c90f1f" />
                  <path
                    d="M8.2 19.8L5 23M11.2 21.6L9.2 23.6M6.4 16.8L4.4 18.8"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span className="cta-sep" aria-hidden="true" />
              <div className="cta-copy">
                <h4>Ready to Start Your Project?</h4>
                <p>Let's discuss your ideas and turn them into reality.</p>
              </div>
            </div>
            <a
              className="cta-btn cursor-pointer"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book a Consultation</span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 4L10 8L6 12"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </Rv>
      </div>
    </section>
  );
}
const CORE_VALUES = [
  {
    title: "Innovation",
    desc: "Always building what's next with modern tech.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none">
        <path
          d="M17.2 4.6C21.2 4.2 23.8 6.8 23.4 10.8C23.1 13.6 21.2 16.6 18 19L13.8 23.2L12 18.4L7.2 16.6L11.4 12.4C13.8 9.2 16.8 7.3 17.2 4.6Z"
          fill="#ffffff"
        />
        <circle cx="17.8" cy="10.2" r="1.8" fill="#d91424" />
        <path
          d="M8.2 19.8L5 23M11.2 21.6L9.2 23.6M6.4 16.8L4.4 18.8"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Excellence",
    desc: "Delivering the highest engineering quality.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12.2 3.8C12.4 2.9 13.1 2.3 14 2.3C14.9 2.3 15.6 2.9 15.8 3.8L16.2 5.3C16.8 5.5 17.3 5.7 17.8 6L19.1 5.2C19.9 4.7 20.9 4.9 21.5 5.5L22.5 6.5C23.1 7.1 23.3 8.1 22.8 8.9L22 10.2C22.3 10.7 22.5 11.2 22.7 11.8L24.2 12.2C25.1 12.4 25.7 13.1 25.7 14C25.7 14.9 25.1 15.6 24.2 15.8L22.7 16.2C22.5 16.8 22.3 17.3 22 17.8L22.8 19.1C23.3 19.9 23.1 20.9 22.5 21.5L21.5 22.5C20.9 23.1 19.9 23.3 19.1 22.8L17.8 22C17.3 22.3 16.8 22.5 16.2 22.7L15.8 24.2C15.6 25.1 14.9 25.7 14 25.7C13.1 25.7 12.4 25.1 12.2 24.2L11.8 22.7C11.2 22.5 10.7 22.3 10.2 22L8.9 22.8C8.1 23.3 7.1 23.1 6.5 22.5L5.5 21.5C4.9 20.9 4.7 19.9 5.2 19.1L6 17.8C5.7 17.3 5.5 16.8 5.3 16.2L3.8 15.8C2.9 15.6 2.3 14.9 2.3 14C2.3 13.1 2.9 12.4 3.8 12.2L5.3 11.8C5.5 11.2 5.7 10.7 6 10.2L5.2 8.9C4.7 8.1 4.9 7.1 5.5 6.5L6.5 5.5C7.1 4.9 8.1 4.7 8.9 5.2L10.2 6C10.7 5.7 11.2 5.5 11.8 5.3L12.2 3.8ZM14 10.2C11.9 10.2 10.2 11.9 10.2 14C10.2 16.1 11.9 17.8 14 17.8C16.1 17.8 17.8 16.1 17.8 14C17.8 11.9 16.1 10.2 14 10.2Z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    title: "Collaboration",
    desc: "Partnering closely to grow together.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none">
        <path
          d="M14 4.2L16.3 10.7L22.8 13L16.3 15.3L14 21.8L11.7 15.3L5.2 13L11.7 10.7L14 4.2Z"
          fill="#ffffff"
        />
        <circle cx="21.5" cy="7" r="1.7" fill="#ffffff" fillOpacity="0.88" />
        <circle cx="7" cy="21" r="1.4" fill="#ffffff" fillOpacity="0.88" />
      </svg>
    ),
  },
  {
    title: "Impact",
    desc: "Creating real, measurable business value.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none">
        <path
          d="M14 4L6.2 7.5V13.8C6.2 19 9.5 23.4 14 25C18.5 23.4 21.8 19 21.8 13.8V7.5L14 4Z"
          fill="#ffffff"
        />
        <path
          d="M10.4 14.3L12.9 16.8L17.9 11.5"
          stroke="#d91424"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function About({ openAboutPage }) {
  return (
    <section id="about" className="about">
      <div className="about-hero-band">
        <div className="about-bg-media" aria-hidden="true">
          <img
            src="/haedquarter.png"
            alt=""
            className="about-bg-img"
          />
          <div className="about-bg-fade" />
        </div>
        <div className="w about-hero-inner">
          <div className="about-mission-copy">
            <Rv>
              <span className="pill">About Threadmind Labs</span>
              <h2 style={{ fontSize: "clamp(32px,4.4vw,48px)" }}>
                Our <span className="r">Mission</span>{" "}
                <span className="about-and">and</span>{" "}
                <span className="r">Vision</span>
              </h2>
              <p className="l" style={{ maxWidth: 500 }}>
                Our mission is to empower ambitious businesses with resilient
                custom software, dependable cloud infrastructure, and automated
                back-office operations that eliminate bottlenecks and drive
                measurable growth.
              </p>
              <p className="l about-sub-copy">
                Our vision is to serve as the trusted long-term engineering
                backbone for scaling teams — turning complex technology into
                reliable, secure digital systems built to create lasting impact.
              </p>
            </Rv>
            <Rv d=".15">
              <div className="stats">
                <div>
                  <Count to={100} suf="+" />
                  <span>Projects Delivered</span>
                </div>
                <div>
                  <Count to={50} suf="+" />
                  <span>Happy Clients</span>
                </div>
              </div>
              <a
                href="#core-strategic-pillars"
                className="btn"
                onClick={(e) => {
                  e.preventDefault();
                  openAboutPage("Core Strategic Pillars");
                }}
              >
                Learn More About Us →
              </a>
            </Rv>
          </div>
        </div>
      </div>
      <div className="w values-section">
        <Rv>
          <div className="values-head">
            <div className="proc-pill-row">
              <span className="proc-pill-line" aria-hidden="true" />
              <span className="pill proc-pill">Our Core Values</span>
              <span className="proc-pill-line" aria-hidden="true" />
            </div>
            <h3 className="values-title">
              What <span className="r">Drives Us</span>
            </h3>
            <p className="values-sub">
              The principles that guide every solution we engineer and deliver.
            </p>
            <span className="proc-underline" aria-hidden="true" />
          </div>
        </Rv>
        <div className="vals">
          {CORE_VALUES.map((val, k) => (
            <Rv key={val.title} d={k * 0.1} className="val-rv">
              <div className="val-card">
                <div className="val-icon-halo" aria-hidden="true">
                  <div className="val-icon-core">{val.icon}</div>
                </div>
                <h4 className="val-title">{val.title}</h4>
                <p className="val-desc">{val.desc}</p>
                <span className="val-dash" aria-hidden="true" />
              </div>
            </Rv>
          ))}
        </div>
      </div>
    </section>
  );
}
function Contact({ serviceInterest, setServiceInterest }) {
  const [ok, setOk] = useState(false);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");
  const sub = async (e) => {
    e.preventDefault();
    if (sending) return;
    setErr("");

    const accessKey = CONTACT_CONFIG.web3formsKey;
    if (!accessKey || accessKey === "your_web3forms_access_key_here") {
      setErr(
        `Form is not configured yet. Please email us at ${CONTACT_CONFIG.email} or use WhatsApp.`,
      );
      return;
    }

    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("botcheck")) return;

    setSending(true);
    try {
      const payload = {
        access_key: accessKey,
        subject: `New Inquiry from ${fd.get("name") || "Website Visitor"}`,
        from_name: "Threadmind Labs Website",
        name: String(fd.get("name") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        company: String(fd.get("company") || "").trim() || "Not specified",
        service: String(fd.get("service") || "").trim() || "Not specified",
        message: String(fd.get("message") || "").trim(),
      };
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setOk(true);
        form.reset();
        setServiceInterest("");
      } else {
        setErr(
          data.message || "Could not send inquiry. Please try again shortly.",
        );
      }
    } catch {
      setErr("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };
  return (
    <section id="contact" className="contact">
      <div
        className="blob"
        style={{ width: 380, height: 380, right: -100, top: 60 }}
      />
      <div className="w">
        <Rv>
          <span className="pill">Get in Touch</span>
          <h2>
            Let's Build Something
            <br />
            <span className="r">Great Together</span>
          </h2>
          <p className="l">
            Have a project in mind? Reach out to us and our team will get back
            to you shortly.
          </p>
          <form className="form card" style={{ marginTop: 24 }} onSubmit={sub}>
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: "none" }}
            />
            <div>
              <label>Full Name *</label>
              <input name="name" required placeholder="John Doe" />
            </div>
            <div>
              <label>Work Email *</label>
              <input name="email" required type="email" placeholder="you@company.com" />
            </div>
            <div>
              <label>Company Name</label>
              <input name="company" placeholder="Your Company" />
            </div>
            <div>
              <label>Service Interest</label>
              <select
                name="service"
                value={serviceInterest}
                onChange={(e) => setServiceInterest(e.target.value)}
              >
                <option value="" disabled>
                  Select a Service
                </option>
                <option>Custom Web Development</option>
                <option>Managed IT Services</option>
                <option>Back-Office Solutions</option>
              </select>
            </div>
            <div className="f">
              <label>Project Brief *</label>
              <textarea name="message" required placeholder="Tell us about your project..." />
            </div>
            {err && <div className="err">{err}</div>}
            {ok ? (
              <div className="ok">✓ Thanks! We'll reply within 24 hours.</div>
            ) : (
              <button
                type="submit"
                className="btn f"
                disabled={sending}
                style={{ justifyContent: "center", opacity: sending ? 0.7 : 1 }}
              >
                {sending ? "Sending..." : "✈ Send Inquiry"}
              </button>
            )}
          </form>
        </Rv>
        <Rv d=".15">
          <div className="side">
            <div style={{ fontSize: 30 }}>🕐</div>
            <p>Our Response SLA</p>
            <h3 style={{ fontSize: 24 }}>Within 24 Hours</h3>
            <p>We value your time.</p>
            <h5>Contact Us Directly</h5>
            <p>📞 {CONTACT_CONFIG.phone}</p>
            <p>✉ {CONTACT_CONFIG.email}</p>
            <p>📍 123 Tech Avenue, Islamabad, PK</p>
            <h5>Book a Consultation</h5>
            <p>Choose a time slot that works for you.</p>
            <a
              className="btn g cursor-pointer"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 8 }}
            >
              📅 Schedule a Meeting →
            </a>
          </div>
        </Rv>
      </div>
    </section>
  );
}
function App() {
  const [activeServicePage, setActiveServicePage] = useState(() => {
    const match = Object.entries(SERVICE_PAGES).find(
      ([, p]) => window.location.hash === p.slug,
    );
    return match ? match[0] : null;
  });
  const [activeAboutPage, setActiveAboutPage] = useState(() => {
    const match = Object.entries(ABOUT_PAGES).find(
      ([, p]) => window.location.hash === p.slug,
    );
    return match ? match[0] : null;
  });
  const [modalService, setModalService] = useState(null);
  const [serviceInterest, setServiceInterest] = useState("");

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const resetToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    resetToTop();
    const raf = requestAnimationFrame(resetToTop);
    window.addEventListener("beforeunload", resetToTop);
    window.addEventListener("pageshow", resetToTop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("beforeunload", resetToTop);
      window.removeEventListener("pageshow", resetToTop);
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const serviceMatch = Object.entries(SERVICE_PAGES).find(
        ([, p]) => window.location.hash === p.slug,
      );
      setActiveServicePage(serviceMatch ? serviceMatch[0] : null);
      const aboutMatch = Object.entries(ABOUT_PAGES).find(
        ([, p]) => window.location.hash === p.slug,
      );
      setActiveAboutPage(aboutMatch ? aboutMatch[0] : null);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openServicePage = (svc) => {
    if (!svc || !SERVICE_PAGES[svc.title]) return;
    setModalService(null);
    setActiveAboutPage(null);
    document.body.classList.remove("no-scroll");
    const slug = SERVICE_PAGES[svc.title].slug;
    if (slug && window.location.hash !== slug) {
      window.history.pushState(null, "", slug);
    }
    setActiveServicePage(svc.title);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  const openAboutPage = (pageKey) => {
    if (!pageKey || !ABOUT_PAGES[pageKey]) return;
    setModalService(null);
    setActiveServicePage(null);
    document.body.classList.remove("no-scroll");
    const slug = ABOUT_PAGES[pageKey].slug;
    if (slug && window.location.hash !== slug) {
      window.history.pushState(null, "", slug);
    }
    setActiveAboutPage(pageKey);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  const navigateToSection = (sectionId, options = {}) => {
    const wasOnDetail = !!activeServicePage;
    const wasOnAbout = !!activeAboutPage;
    if (wasOnDetail || wasOnAbout) {
      setActiveServicePage(null);
      setActiveAboutPage(null);
      const currentSlug =
        Object.values(SERVICE_PAGES).find((p) => window.location.hash === p.slug) ||
        Object.values(ABOUT_PAGES).find((p) => window.location.hash === p.slug);
      if (currentSlug) {
        window.history.pushState(
          null,
          "",
          window.location.pathname + window.location.search,
        );
      }
    }
    if (options.serviceInterest) {
      setServiceInterest(options.serviceInterest);
    }
    const scrollTarget = () => {
      if (sectionId === "home") {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }
      if (options.openModalTitle) {
        const match = SV.find(([, title]) => title === options.openModalTitle);
        if (match) {
          setModalService({ icon: match[0], title: match[1] });
        }
      }
    };
    if (wasOnDetail || wasOnAbout) {
      requestAnimationFrame(() => requestAnimationFrame(scrollTarget));
    } else {
      scrollTarget();
    }
  };

  return (
    <>
      <Nav
        activePage={
          activeServicePage ? "services" : activeAboutPage ? "about" : null
        }
        onNavigate={navigateToSection}
      />
      {activeServicePage && SERVICE_PAGES[activeServicePage] ? (
        <ServiceDetailPage
          serviceTitle={activeServicePage}
          onBackHome={() => navigateToSection("home")}
          onBackToServices={() => navigateToSection("services")}
          onRequestProposal={(svcName) =>
            navigateToSection("contact", { serviceInterest: svcName })
          }
          onSelectOtherService={(svcTitle) =>
            navigateToSection("services", { openModalTitle: svcTitle })
          }
        />
      ) : activeAboutPage && ABOUT_PAGES[activeAboutPage] ? (
        <AboutDetailPage
          pageKey={activeAboutPage}
          onBackHome={() => navigateToSection("home")}
          onBackToAbout={() => navigateToSection("about")}
          onPartnerWithUs={() => navigateToSection("contact")}
        />
      ) : (
        <>
          <Hero />
          <Services
            modalService={modalService}
            setModalService={setModalService}
            onViewMore={openServicePage}
          />
          <About
            openAboutPage={openAboutPage}
          />
          <Contact
            serviceInterest={serviceInterest}
            setServiceInterest={setServiceInterest}
          />
        </>
      )}
      <footer>© 2026 Threadmind Labs. All rights reserved.</footer>
    </>
  );
}
export default App;
