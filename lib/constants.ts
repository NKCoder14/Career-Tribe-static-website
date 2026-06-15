import type { NavLink } from "@/types";

export const SITE_NAME = "Career Tribe";
export const SITE_DESCRIPTION = "Career Tribe - Empowering careers through innovation and community.";
export const SITE_URL = "https://www.careertribe.co.in";
export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/#product" },
  { label: "Contact", href: "/#footer" },
  { label: "Team", href: "/team" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export const FOOTER_CONTACT = {
  address: [
    "JCE Innovation & Entrepreneurship Foundation",
    "#599/2 T.S. Nagar Hunchanhatti Road Macche,",
    "Belagavi, 590014",
  ],
  phone: "+91 96111 91844",
  email: "team@careertribe.co.in",
} as const;

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/careertribebelagavi/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/careertribe_official/",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1AHvgWN6nK/",
  },
] as const;

export const BRAND_COLORS = {
  gold: "#FFBF23",
  goldDark: "#996E00",
  pink: "#FFD7EF",
  red: "#FE393C",
} as const;