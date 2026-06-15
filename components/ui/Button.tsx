import { cn } from "@/lib/utils";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const variantStyles: Record<string, string> = {
  primary: "bg-brand-gold text-foreground hover:bg-brand-gold-dark hover:text-white transition-colors",
  secondary: "bg-brand-red text-white hover:bg-red-700 transition-colors",
  outline: "border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-foreground transition-colors",
};

const sizeStyles: Record<string, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}>
      {children}
    </a>
  );
}