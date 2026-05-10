export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  year: string;
}

export const SERVICES: Service[] = [
  {
    id: "brand-strategy",
    title: "Brand Strategy",
    description: "Architecting narrative systems that resonate with global audiences.",
    details: [
      "Competitive Intelligence",
      "Market Positioning",
      "Brand Architecture",
      "Value Proposition Design"
    ],
    icon: "Layout"
  },
  {
    id: "corporate-consulting",
    title: "Corporate Consulting",
    description: "Precision-engineered operational frameworks for high-growth enterprises.",
    details: [
      "Management Optimization",
      "Digital Transformation",
      "Change Management",
      "Strategic Planning"
    ],
    icon: "Briefcase"
  },
  {
    id: "creative-direction",
    title: "Creative Direction",
    description: "Visual storytelling that bridging the gap between strategy and aesthetic.",
    details: [
      "Visual Identity",
      "Experience Design",
      "Content Strategy",
      "Art Direction"
    ],
    icon: "Compass"
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "lumina-group",
    title: "Lumina Group",
    category: "Corporate Strategy",
    description: "A complete overhaul of market positioning for a European fintech giant.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    year: "2025"
  },
  {
    id: "aether-v",
    title: "Aether V",
    category: "Brand Identity",
    description: "Forging a premium identity for the next generation of electric mobility.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    year: "2024"
  },
  {
    id: "nexus-labs",
    title: "Nexus Labs",
    category: "Digital Transformation",
    description: "Optimizing operational efficiency for a global research collective.",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop",
    year: "2024"
  }
];
