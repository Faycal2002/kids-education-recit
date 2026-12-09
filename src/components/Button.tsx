import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-primary to-violet-500 text-snow shadow-[0_0_24px_-4px_rgb(124_58_237/0.7)] hover:-translate-y-0.5 hover:shadow-[0_0_36px_-2px_rgb(124_58_237/0.9)]",
  secondary:
    "border border-lavender/30 bg-white/5 text-snow backdrop-blur hover:-translate-y-0.5 hover:border-lavender/60 hover:bg-white/10",
  ghost: "text-muted hover:text-snow",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

/** Visual placeholder button. Renders a link when `href` is provided. */
export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
