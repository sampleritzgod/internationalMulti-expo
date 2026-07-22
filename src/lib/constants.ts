import {
  Wheat,
  Factory,
  Cpu,
  GraduationCap,
  Building2,
  Shirt,
  Scissors,
  HeartPulse,
  Sparkles,
  Ship,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "International & Multi-Field Expo Ghazipur 2026",
  shortName: "Expo Ghazipur 2026",
  tagline: "Connecting Innovation, Trade and Growth",
  dates: "16–18 August 2026",
  location: "Ghazipur, Uttar Pradesh, India",
  email: "info@expoghazipur2026.com",
  phone: "+91 98765 43210",
  address: "Expo Grounds, Ghazipur, Uttar Pradesh 233001, India",
  social: {
    facebook: "https://facebook.com",
    twitter: "https://x.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/industries", label: "Industries" },
  { href: "/stall-pricing", label: "Stall" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Expo" },
  { href: "/industries", label: "Industries" },
  { href: "/stall-pricing", label: "Stall Pricing" },
  { href: "/become-exhibitor", label: "Become Exhibitor" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export type Industry = {
  name: string;
  description: string;
  icon: LucideIcon;
};

export const INDUSTRIES: Industry[] = [
  {
    name: "Agriculture",
    description: "Farming technology, agri-inputs, equipment and rural enterprise.",
    icon: Wheat,
  },
  {
    name: "MSME",
    description: "Small and medium enterprises driving local and national growth.",
    icon: Briefcase,
  },
  {
    name: "Manufacturing",
    description: "Industrial products, machinery and production solutions.",
    icon: Factory,
  },
  {
    name: "Technology",
    description: "Software, hardware, digital services and innovation startups.",
    icon: Cpu,
  },
  {
    name: "Education",
    description: "Institutions, ed-tech, training and skill development.",
    icon: GraduationCap,
  },
  {
    name: "Real Estate",
    description: "Developers, property solutions and investment opportunities.",
    icon: Building2,
  },
  {
    name: "Handloom",
    description: "Traditional craftsmanship and artisan-led products.",
    icon: Scissors,
  },
  {
    name: "Textiles",
    description: "Apparel, fabrics, fashion and textile manufacturing.",
    icon: Shirt,
  },
  {
    name: "Healthcare",
    description: "Medical services, devices, wellness and pharma.",
    icon: HeartPulse,
  },
  {
    name: "Beauty",
    description: "Cosmetics, personal care and beauty entrepreneurship.",
    icon: Sparkles,
  },
  {
    name: "Import Export",
    description: "Trade facilitation, logistics and global market access.",
    icon: Ship,
  },
];

export const HIGHLIGHTS = [
  { label: "Dates", value: "16–18 August 2026" },
  { label: "Location", value: "Ghazipur, Uttar Pradesh" },
  { label: "Expected Visitors", value: "50,000+" },
  { label: "Expected Exhibitors", value: "500+" },
  { label: "Countries", value: "20+" },
  { label: "Business Networking", value: "Dedicated B2B Sessions" },
  { label: "Startup Zone", value: "Innovation Pavilion" },
  { label: "Investment Opportunities", value: "Investor Meetups" },
] as const;

export const STALL_PLANS = [
  {
    id: "standard" as const,
    name: "Standard Stall",
    size: "3m × 3m (9 sqm)",
    price: "₹45,000",
    facilities: [
      "Carpeted floor",
      "Fascia with company name",
      "1 table & 2 chairs",
      "2 spotlights",
      "1 power point (5A)",
      "Exhibitor badges (2)",
    ],
    suitableFor: "Startups, MSMEs and first-time exhibitors",
    featured: false,
  },
  {
    id: "premium" as const,
    name: "Premium Stall",
    size: "3m × 6m (18 sqm)",
    price: "₹85,000",
    facilities: [
      "Premium carpet & branding",
      "Custom fascia",
      "2 tables & 4 chairs",
      "4 spotlights",
      "2 power points (5A/15A)",
      "Storage cabinet",
      "Exhibitor badges (4)",
      "Catalogue listing highlight",
    ],
    suitableFor: "Established brands seeking higher visibility",
    featured: true,
  },
  {
    id: "custom" as const,
    name: "Custom Pavilion",
    size: "36 sqm and above",
    price: "Custom Quote",
    facilities: [
      "Open space for custom build",
      "Dedicated power planning",
      "Premium location options",
      "Brand zone design support",
      "Meeting lounge option",
      "Priority listing",
      "Dedicated coordinator",
      "Exhibitor badges (custom)",
    ],
    suitableFor: "Large brands, associations and government pavilions",
    featured: false,
  },
] as const;

export const DEFAULT_FAQS = [
  {
    question: "When and where is the expo being held?",
    answer:
      "International & Multi-Field Expo Ghazipur 2026 will be held from 16–18 August 2026 in Ghazipur, Uttar Pradesh, India.",
  },
  {
    question: "Who can participate as an exhibitor?",
    answer:
      "Businesses across agriculture, MSME, manufacturing, technology, education, real estate, handloom, textiles, healthcare, beauty, and import-export are welcome to register.",
  },
  {
    question: "How do I register for a stall?",
    answer:
      "Visit the Become Exhibitor page, choose your stall type, fill in the registration form, and our team will contact you to confirm booking and payment details.",
  },
  {
    question: "Is visitor entry free?",
    answer:
      "General visitor entry details will be announced closer to the event. Business visitors may require pre-registration for B2B sessions.",
  },
  {
    question: "Can I download the brochure?",
    answer:
      "Yes. Use the Download Brochure button on the home page or contact us and we will share the latest brochure by email.",
  },
  {
    question: "Are international exhibitors allowed?",
    answer:
      "Yes. The expo welcomes participants from India and abroad. Our team can assist with documentation guidance for international exhibitors.",
  },
] as const;

export const DEFAULT_GALLERY = [
  {
    title: "Expo Hall Overview",
    url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    alt: "Large exhibition hall with attendees",
  },
  {
    title: "Networking Session",
    url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80",
    alt: "Professionals networking at a business event",
  },
  {
    title: "Product Showcase",
    url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80",
    alt: "Conference stage and product showcase",
  },
  {
    title: "Startup Pavilion",
    url: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=1200&q=80",
    alt: "Startup exhibition booths",
  },
  {
    title: "Trade Discussions",
    url: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80",
    alt: "Business meeting between partners",
  },
  {
    title: "Opening Ceremony",
    url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&q=80",
    alt: "Audience at an opening ceremony",
  },
  {
    title: "Industry Displays",
    url: "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=1200&q=80",
    alt: "Crowded expo floor with industry displays",
  },
  {
    title: "Investor Meetup",
    url: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&q=80",
    alt: "Investors and founders in discussion",
  },
] as const;

export const ABOUT = {
  summary:
    "International & Multi-Field Expo Ghazipur 2026 is a premier trade and innovation platform bringing together businesses, startups, investors, and institutions across multiple sectors to accelerate growth in Eastern Uttar Pradesh and beyond.",
  mission:
    "To create a high-impact marketplace where innovation meets opportunity—enabling exhibitors and visitors to discover partners, products, and pathways for sustainable business growth.",
  vision:
    "To establish Ghazipur as a recognized hub for multi-sector trade, entrepreneurship, and investment through a world-class expo experience.",
  objectives: [
    "Connect MSMEs, startups and large enterprises with buyers and investors",
    "Showcase innovation across agriculture, industry, technology and services",
    "Promote regional economic development and employment opportunities",
    "Facilitate knowledge exchange through seminars and B2B networking",
    "Strengthen import-export linkages and brand visibility",
  ],
} as const;
