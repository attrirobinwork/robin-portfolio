export type Project = {
  slug: string;
  title: string;
  /** Short form used where the type is very large. */
  short: string;
  category: string;
  color: string;
  image?: { src: string; width: number; height: number };
  summary: string;
  /** What the product covers. */
  covers: string[];
  tools: string[];
  /**
   * Optional case-study depth. These sections appear on the page only once
   * they are filled in, so nothing unfinished is ever published.
   */
  challenge?: string;
  outcome?: string;
  gallery?: { src: string; width: number; height: number; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "olelo-intelligence",
    title: "Olelo Intelligence",
    short: "Olelo",
    category: "AI SaaS & Analytics",
    color: "#2bb3b1",
    image: { src: "/images/thumbnails/olelo.png", width: 1672, height: 941 },
    summary:
      "An executive dashboard that helps teams monitor performance, analyze conversations, track coaching opportunities and find insights through AI-powered analytics.",
    covers: ["Performance analytics", "Conversation intelligence", "Team coaching", "Executive reporting", "AI insights"],
    tools: ["Figma", "Dashboard Design"],
  },
  {
    slug: "reelreview",
    title: "ReelReview",
    short: "ReelReview",
    category: "SaaS Dashboard",
    color: "#ff7a4d",
    image: { src: "/images/thumbnails/reelreview.png", width: 1672, height: 941 },
    summary:
      "A platform that helps e-commerce brands collect video testimonials from happy customers and publish them as on-brand sales assets.",
    covers: ["Collection pages", "Responses", "Video walls", "Brand customization", "Collections analytics"],
    tools: ["Figma", "FigJam"],
  },
  {
    slug: "workify",
    title: "Workify HRMS",
    short: "Workify",
    category: "Human Resource Management",
    color: "#ff8a1f",
    image: { src: "/images/thumbnails/workify.png", width: 1536, height: 1024 },
    summary:
      "Employee management, attendance tracking, payroll and performance management in one platform.",
    covers: ["Employee management", "Attendance tracking", "Payroll", "Performance management", "Reports"],
    tools: ["Figma", "User Flows", "Wireframing"],
  },
  {
    slug: "erp",
    title: "Enterprise ERP",
    short: "ERP",
    category: "Business Management",
    color: "#5b9dff",
    summary:
      "A complete ERP ecosystem for procurement, inventory, finance and operational management.",
    covers: ["Procurement", "Inventory", "Finance", "Operations"],
    tools: ["Figma", "Design System", "UX Research"],
  },
  {
    slug: "nexushaul",
    title: "Nexushaul Logistics",
    short: "Nexushaul",
    category: "Logistics & Transportation",
    color: "#f2c230",
    summary:
      "Fleet tracking, transportation operations, shipment management and logistics workflows.",
    covers: ["Fleet tracking", "Transportation operations", "Shipment management", "Logistics workflows"],
    tools: ["Figma", "Dashboard Design", "Analytics"],
  },
  {
    slug: "nir-pharma",
    title: "NIR Pharma",
    short: "NIR Pharma",
    category: "Pharmaceutical Industry",
    color: "#4fd08b",
    summary:
      "Inventory management and stock movement platform for pharmaceutical businesses.",
    covers: ["Inventory management", "Stock movement"],
    tools: ["Figma", "UX Research", "Prototyping"],
  },
  {
    slug: "anything-instantly",
    title: "Anything Instantly",
    short: "Anything",
    category: "Retail & E-Commerce",
    color: "#ff6b81",
    summary:
      "Modern grocery ordering platform focused on seamless shopping experiences.",
    covers: ["Grocery ordering", "Shopping experience"],
    tools: ["Figma", "UI Design", "User Testing"],
  },
  {
    slug: "vaultspace",
    title: "VaultSpace",
    short: "VaultSpace",
    category: "Web3 SaaS",
    color: "#b7a4ff",
    summary:
      "Token-gated collaboration platform for investors, startups and communities.",
    covers: ["Token-gated access", "Investor collaboration", "Startup spaces", "Communities"],
    tools: ["Figma", "Product Strategy", "Design System"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
