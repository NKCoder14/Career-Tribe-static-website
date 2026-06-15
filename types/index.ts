export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface SectionProps {
  id?: string;
  className?: string;
  children?: React.ReactNode;
}

export interface CTAButton {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "outline";
  isExternal?: boolean;
}