import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium text-sm px-5 py-2.5 transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-hover",
  outline:
    "border border-border text-ink bg-surface hover:border-accent hover:text-accent",
  ghost: "text-ink-muted hover:text-ink hover:bg-black/5",
};

/**
 * Generic button used across the app (retry actions, future CTAs, etc).
 * Keeping this in one place ensures consistent shape, spacing and focus
 * styles wherever a button appears.
 */
export function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
