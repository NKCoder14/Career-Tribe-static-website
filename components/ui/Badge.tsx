import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "red" | "pink" | "neutral";
  className?: string;
}

const variantStyles: Record<string, string> = {
  gold: "bg-brand-gold/10 text-brand-gold-dark border-brand-gold/20",
  red: "bg-brand-red/10 text-brand-red border-brand-red/20",
  pink: "bg-brand-pink/30 text-brand-red border-brand-pink/40",
  neutral: "bg-muted text-muted-foreground border-border",
};

export function Badge({ children, variant = "gold", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        variantStyles[variant],
        className
      )}>
      {children}
    </span>
  );
}