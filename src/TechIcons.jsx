import React from "react";
import {
  siAnsible,
  siCloudflare,
  siDatadog,
  siDocker,
  siGithubactions,
  siGo,
  siGooglecloud,
  siGooglesheets,
  siGrafana,
  siGraphql,
  siHubspot,
  siIntercom,
  siKubernetes,
  siLooker,
  siMake,
  siMongodb,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siOdoo,
  siOpenapiinitiative,
  siOpentelemetry,
  siPostgresql,
  siPrometheus,
  siPython,
  siQuickbooks,
  siReact,
  siRedis,
  siSap,
  siSentry,
  siTailwindcss,
  siTerraform,
  siTypescript,
  siVault,
  siVite,
  siXero,
  siZapier,
  siZendesk,
} from "simple-icons";

const SIMPLE_ICON_MAP = {
  React: { icon: siReact, color: "#087EA4" },
  "Next.js": { icon: siNextdotjs },
  TypeScript: { icon: siTypescript },
  Vite: { icon: siVite },
  "Tailwind CSS": { icon: siTailwindcss },
  "Node.js": { icon: siNodedotjs },
  "Python / FastAPI": { icon: siPython },
  "Python Scripts": { icon: siPython },
  Go: { icon: siGo },
  GraphQL: { icon: siGraphql },
  PostgreSQL: { icon: siPostgresql },
  Redis: { icon: siRedis },
  MongoDB: { icon: siMongodb },
  Docker: { icon: siDocker },
  "GitHub Actions": { icon: siGithubactions },
  OpenAPI: { icon: siOpenapiinitiative },
  HubSpot: { icon: siHubspot },
  Zendesk: { icon: siZendesk },
  Intercom: { icon: siIntercom, color: "#1F8DED" },
  Odoo: { icon: siOdoo },
  QuickBooks: { icon: siQuickbooks },
  Xero: { icon: siXero },
  SAP: { icon: siSap },
  n8n: { icon: siN8n, color: "#EA4B71" },
  Make: { icon: siMake },
  Zapier: { icon: siZapier },
  "Excel / Sheets": { icon: siGooglesheets },
  "Looker Studio": { icon: siLooker },
  "Google Cloud": { icon: siGooglecloud },
  Cloudflare: { icon: siCloudflare },
  Terraform: { icon: siTerraform },
  Kubernetes: { icon: siKubernetes },
  Ansible: { icon: siAnsible },
  Prometheus: { icon: siPrometheus },
  Grafana: { icon: siGrafana },
  Datadog: { icon: siDatadog },
  Sentry: { icon: siSentry },
  OpenTelemetry: { icon: siOpentelemetry },
  Vault: { icon: siVault, color: "#161618" },
};

const CUSTOM_ICONS = {
  AWS: (
    <svg viewBox="0 0 24 24" fill="none">
      <text
        x="12"
        y="12.8"
        textAnchor="middle"
        fontWeight="800"
        fontSize="9.5"
        letterSpacing="-0.5"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fill="#232F3E"
      >
        aws
      </text>
      <path
        d="M4.2 16.3C8.5 19.2 14.6 19.4 19.2 17"
        stroke="#FF9900"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M17.2 15.8L20.1 16.5L19.1 19.3"
        stroke="#FF9900"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "Microsoft Azure": (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M13.2 3L5.6 19.2H2.2L9.9 3H13.2Z" fill="#0078D4" />
      <path d="M14.1 8.4L19.8 19.2H8.4L11.6 14.3L15.3 14.3L14.1 8.4Z" fill="#50E6FF" />
      <path d="M13.2 3L19.8 19.2H14.5L11.1 10.6L13.2 3Z" fill="#0078D4" />
    </svg>
  ),
  Salesforce: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M9.9 6.6C10.8 5.6 12.1 5 13.5 5C15.8 5 17.7 6.5 18.3 8.6C18.8 8.4 19.3 8.3 19.9 8.3C21.9 8.3 23.5 9.9 23.5 11.9C23.5 13.9 21.9 15.5 19.9 15.5H6.3C4 15.5 2.1 13.6 2.1 11.3C2.1 9.2 3.7 7.4 5.8 7.2C6.5 5.9 7.8 5.1 9.3 5.1C9.5 5.1 9.7 5.1 9.9 5.2V6.6Z"
        fill="#00A1E0"
      />
    </svg>
  ),
  Freshdesk: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3C7.03 3 3 7.03 3 12V19C3 20.1 3.9 21 5 21H12C16.97 21 21 16.97 21 12C21 7.03 16.97 3 12 3Z"
        fill="#25C16F"
      />
      <path
        d="M9.5 8.5H15.5M9.5 12H14M9.5 8.5V16"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  NetSuite: (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="4" y="4" width="6.5" height="6.5" rx="1" fill="#1E4D7B" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" fill="#1E4D7B" />
      <path d="M10.5 4H20V13.5L13.5 13.5V10.5H10.5V4Z" fill="#7094B5" />
      <path d="M4 10.5H10.5V13.5H13.5V20H4V10.5Z" fill="#7094B5" />
    </svg>
  ),
  "Power BI": (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="14.5" y="4" width="4.5" height="16" rx="1.2" fill="#E6AD10" />
      <rect x="9.75" y="8" width="4.5" height="12" rx="1.2" fill="#F2C811" />
      <rect x="5" y="12" width="4.5" height="8" rx="1.2" fill="#F6D743" />
    </svg>
  ),
  Playwright: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 6.5C6.5 5 9.8 5.2 12 6.8C11.2 11 9.3 15 6.4 17.5C4.5 15.2 3.5 11 4 6.5Z"
        fill="#2EAD33"
      />
      <path
        d="M20 7.5C17.5 6 14.2 6.2 12 7.8C12.8 12 14.7 16 17.6 18.5C19.5 16.2 20.5 12 20 7.5Z"
        fill="#D65348"
      />
    </svg>
  ),
  "S3 Object Storage": (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M5 6.5L12 4L19 6.5L17.2 18.5L12 20.5L6.8 18.5L5 6.5Z" fill="#E25444" />
      <ellipse cx="12" cy="6.5" rx="7" ry="2.2" fill="#F39389" />
    </svg>
  ),
  REST: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M7 8L3.5 12L7 16M17 8L20.5 12L17 16M10.5 12H13.5"
        stroke="#0EA5E9"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Webhooks: (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="6" r="2.5" stroke="#C61D4C" strokeWidth="2" />
      <circle cx="6.5" cy="17" r="2.5" stroke="#C61D4C" strokeWidth="2" />
      <circle cx="17.5" cy="17" r="2.5" stroke="#C61D4C" strokeWidth="2" />
      <path
        d="M10.8 8.2L7.7 14.8M13.2 8.2L16.3 14.8M9 17H15"
        stroke="#C61D4C"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  ),
  "Zero-Trust IAM": (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3L5 6V11.6C5 16.2 8 20.1 12 21.3C16 20.1 19 16.2 19 11.6V6L12 3Z"
        fill="#E11D2E"
        fillOpacity="0.14"
        stroke="#E11D2E"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <rect x="9.5" y="11" width="5" height="4" rx="1" fill="#E11D2E" />
      <path
        d="M10.5 11V9.5C10.5 8.7 11.2 8 12 8C12.8 8 13.5 8.7 13.5 9.5V11"
        stroke="#E11D2E"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  ),
  WAF: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3L5 6V11.5C5 16.1 8 20 12 21.2C16 20 19 16.1 19 11.5V6L12 3Z"
        fill="#F38020"
        fillOpacity="0.16"
        stroke="#F38020"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 11.5H15.5M8.5 14.5H15.5"
        stroke="#F38020"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  ),
  "SSO / SAML": (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="8.5" cy="12" r="3.5" stroke="#2563EB" strokeWidth="2" />
      <path
        d="M12 12H20.5M17.5 12V15M20 12V14.2"
        stroke="#2563EB"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
};

export function TechLogo({ name }) {
  const simple = SIMPLE_ICON_MAP[name];
  if (simple) {
    const fill = simple.color || `#${simple.icon.hex}`;
    return (
      <span className="sd-tech-logo" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d={simple.icon.path} fill={fill} />
        </svg>
      </span>
    );
  }

  const custom = CUSTOM_ICONS[name];
  if (custom) {
    return (
      <span className="sd-tech-logo" aria-hidden="true">
        {custom}
      </span>
    );
  }

  return null;
}
