import React from "react";

export type ButtonVariant =
  | "gold"
  | "forest"
  | "dark"
  | "outline-light"
  | "outline-dark"
  | "link-light"
  | "link-dark";

export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  gold: "bg-gold-metallic text-[#11241F] font-medium shadow-[0_6px_22px_rgba(176,139,63,0.28)] hover:shadow-[0_8px_26px_rgba(205,175,78,0.38)]",
  forest:
    "bg-[#1C352F] text-[#F4F2ED] font-medium hover:bg-[#24453E] border border-[#2C5249]",
  dark: "bg-[#101C19] text-[#F4F2ED] font-medium border border-[#F4F2ED]/18 hover:bg-[#192A25] hover:border-[#F4F2ED]/30",
  "outline-light":
    "bg-transparent text-[#F4F2ED] border border-[#F4F2ED]/50 hover:border-[#F4F2ED] hover:bg-[#F4F2ED]/10",
  "outline-dark":
    "bg-transparent text-[#1C352F] border border-[#1C352F] hover:bg-[#1C352F]/8",
  "link-light":
    "bg-transparent text-[#F4F2ED] underline underline-offset-4 decoration-[#F4F2ED]/65 hover:decoration-[#E8D3A6] hover:text-[#E8D3A6] !px-0 !py-0 rounded-none",
  "link-dark":
    "bg-transparent text-[#1C352F] underline underline-offset-4 decoration-[#1C352F]/65 hover:decoration-[#1C352F] !px-0 !py-0 rounded-none",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-xs",
  md: "px-5 py-2.5 text-[13px]",
  lg: "px-7 py-3.5 text-sm",
};

/**
 * Pill-shaped CTA system aligned with "Branding Parking lot.pdf":
 * Calm, confident pill geometry; metallic gold reserved for highest-value actions.
 */
export function Button({
  variant = "outline-light",
  size = "md",
  href,
  children,
  className = "",
  disabled,
  ...rest
}: ButtonProps) {
  const isLink = variant === "link-light" || variant === "link-dark";
  const base = `inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D3A6] disabled:opacity-45 disabled:cursor-not-allowed ${
    isLink ? "" : "rounded-full"
  }`;

  const classes = `${base} ${variantClasses[variant]} ${
    isLink ? "text-[13px]" : sizeClasses[size]
  } ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  );
}
