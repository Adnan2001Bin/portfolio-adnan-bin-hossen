/* =========================================================
   Projects data — projects.ts
   Typed content model for the Work mosaic (Phase 3).

   Featured project + ovals + three mosaic tiles are real
   TrendBerry screens (demo data). The remaining mosaic tiles are
   still placeholder pieces with stock photos.
   ========================================================= */

export interface MosaicItem {
  /** Stable id */
  id: string;
  /** Project / piece name (shown as overlay label) */
  title: string;
  /** Short tag: type · stack */
  tag: string;
  /**
   * Gradient shown behind the image (fallback + scrim base).
   */
  gradient: string;
  /** Cover image path (served from /public). */
  image: string;
  /** Alt text for the image. */
  alt: string;
  /** Optional aspect ratio for the frame (width / height). Default 3/2. */
  aspect?: "3/2" | "1/1" | "4/5" | "16/10";
}

export interface FeaturedProject extends MosaicItem {
  /** One-line outcome / positioning shown near the centerpiece */
  blurb: string;
  /** Short stack / feature chips shown under the blurb */
  details?: string[];
  /** Live site (opens in a new tab) */
  url?: string;
}

/* ---- Featured centerpiece (wide stadium frame) ---- */
export const featuredProject: FeaturedProject = {
  id: "trendberry",
  title: "TrendBerry — AI Social Media Assistant",
  tag: "AI SaaS · Next.js · Node · PostgreSQL",
  blurb:
    "An AI marketing assistant for small businesses in any country: it researches the niche, plans the week, writes and checks every post, asks for a one-tap approval on Telegram, then publishes to Facebook, Instagram and LinkedIn and learns from the results. Designed and built end to end — web app, API, workers, browser extension, billing and infra.",
  details: [
    "Next.js",
    "Node API",
    "BullMQ + Redis",
    "PostgreSQL (RLS)",
    "Claude AI",
    "MV3 extension",
    "Paddle billing",
    "Docker + Caddy",
  ],
  url: "https://trendberry.tech",
  gradient:
    "linear-gradient(135deg, #0b3b2e 0%, #0e9f6e 45%, #34d399 100%)",
  image: "/images/trendberry-dashboard.webp",
  alt: "TrendBerry home dashboard: posts waiting for approval with quality scores, a live publishing tracker and the week's plan",
  aspect: "16/10",
};

/* ---- Ovals floating around the centerpiece (TrendBerry screens) ---- */
export const featuredOvals: MosaicItem[] = [
  {
    id: "trendberry-analytics",
    title: "Analytics",
    tag: "Learns from results",
    gradient: "linear-gradient(150deg, #1e293b 0%, #334155 100%)",
    image: "/images/trendberry-analytics.webp",
    alt: "TrendBerry analytics: reach and engagement cards with a reach-over-time chart",
    aspect: "1/1",
  },
  {
    id: "trendberry-approvals",
    title: "Quality check",
    tag: "Price · words · photo fit",
    gradient: "linear-gradient(150deg, #064e3b 0%, #059669 100%)",
    image: "/images/trendberry-approvals.webp",
    alt: "TrendBerry approvals: a quality score of 92 and the automatic quality checklist",
    aspect: "1/1",
  },
  {
    id: "trendberry-telegram",
    title: "Telegram",
    tag: "One-tap approval",
    gradient: "linear-gradient(150deg, #0c1f3a 0%, #1d4ed8 100%)",
    image: "/images/trendberry-telegram.webp",
    alt: "TrendBerry Telegram bot with Approve, Edit and Reject buttons on a post",
    aspect: "1/1",
  },
];

/* ---- Floating mosaic grid (scattered stadium frames) ---- */
export const mosaicItems: MosaicItem[] = [
  {
    id: "trendberry-home",
    title: "TrendBerry",
    tag: "Marketing site · 14-day trial",
    gradient: "linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)",
    image: "/images/trendberry-home.webp",
    alt: "TrendBerry landing page: Your AI marketing team. You just approve.",
  },
  {
    id: "forge",
    title: "Forge",
    tag: "CI/CD · Go",
    gradient: "linear-gradient(135deg, #1e293b 0%, #475569 100%)",
    image: "/images/work-forge.jpg",
    alt: "Programming code on a monitor",
  },
  {
    id: "canvas",
    title: "Canvas",
    tag: "Editor · React",
    gradient: "linear-gradient(135deg, #065f46 0%, #10b981 100%)",
    image: "/images/work-canvas.jpg",
    alt: "User interface design on screen",
  },
  {
    id: "beacon",
    title: "Beacon",
    tag: "Monitoring · Rust",
    gradient: "linear-gradient(135deg, #111827 0%, #374151 100%)",
    image: "/images/work-beacon.jpg",
    alt: "Dark data dashboard with graphs",
  },
  {
    id: "harbor",
    title: "Harbor",
    tag: "E-commerce · Astro",
    gradient: "linear-gradient(135deg, #0b3b2e 0%, #0e9f6e 100%)",
    image: "/images/work-harbor.jpg",
    alt: "Mobile app interface mockup",
  },
  {
    id: "trendberry-research",
    title: "TrendBerry · Research",
    tag: "What works in your niche",
    gradient: "linear-gradient(135deg, #172554 0%, #2563eb 100%)",
    image: "/images/trendberry-research.webp",
    alt: "TrendBerry research page with the week's top opportunity and verified findings",
  },
  {
    id: "vault",
    title: "Vault",
    tag: "Auth · JWT",
    gradient: "linear-gradient(135deg, #134e4a 0%, #2dd4bf 100%)",
    image: "/images/work-vault.jpg",
    alt: "Network servers and cabling",
  },
  {
    id: "quill",
    title: "Quill",
    tag: "CMS · Content",
    gradient: "linear-gradient(135deg, #1f2937 0%, #4b5563 100%)",
    image: "/images/work-quill.jpg",
    alt: "Developer workspace with keyboard and monitor",
  },
  {
    id: "prism",
    title: "Prism",
    tag: "Data viz · D3",
    gradient: "linear-gradient(135deg, #064e3b 0%, #34d399 100%)",
    image: "/images/work-prism.jpg",
    alt: "Colorful data visualization",
  },
  {
    id: "summit",
    title: "Summit",
    tag: "Portfolio · Motion",
    gradient: "linear-gradient(135deg, #0c1f3a 0%, #1e3a8a 100%)",
    image: "/images/work-summit.jpg",
    alt: "Minimal desk workspace",
  },
  {
    id: "trendberry-calendar",
    title: "TrendBerry · Calendar",
    tag: "A week of posts, planned",
    gradient: "linear-gradient(135deg, #14532d 0%, #22c55e 100%)",
    image: "/images/trendberry-calendar.webp",
    alt: "TrendBerry content calendar with a week of scheduled posts",
  },
  {
    id: "atlas-mini",
    title: "Atlas",
    tag: "Dashboard · charts",
    gradient: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
    image: "/images/work-atlas-mini.jpg",
    alt: "Analytics dashboard with charts",
  },
];
