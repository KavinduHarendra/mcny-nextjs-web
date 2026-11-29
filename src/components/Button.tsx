import React from "react";

export type ButtonVariant =
  | "champagne"
  | "gold"
  | "forest"
  | "dark"
  | "outline-light"
  | "outline-dark"
  | "link-light";

export type ButtonSize = "xs" | "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  champagne:
    "bg-[#E6CFA7] text-[#12231D] font-medium hover:bg-[#EFDDB9] shadow-[0_6px_20px_rgba(0,0,0,0.22)]",
  gold: "bg-gold-metallic text-[#12231D] font-medium shadow-[0_6px_20px_rgba(222,180,94,0.28)] hover:brightness-105",
  forest:
    "bg-[#1A332C] text-[#F4F2ED] font-medium hover:bg-[#24453E] border border-[#F4F2ED]/20",
  dark: "bg-[#12231D]/85 text-[#F4F2ED] font-medium border border-[#F4F2ED]/30 hover:bg-[#1B352D]",
  "outline-light":
    "bg-transparent text-[#F4F2ED] border border-[#F4F2ED]/45 hover:border-[#E6CFA7] hover:bg-[#F4F2ED]/10",
  "outline-dark":
    "bg-transparent text-[#12231D] border border-[#12231D] hover:bg-[#12231D]/8",
  "link-light":
    "bg-transparent text-[#F4F2ED] underline underline-offset-4 decoration-[#F4F2ED]/60 hover:text-[#E6CFA7] hover:decoration-[#E6CFA7] !px-0 !py-0 rounded-none",
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: "px-3.5 py-1 text-[11px]",
  sm: "px-4 py-1.5 text-[12px]",
  md: "px-5 py-2.5 text-[12.5px]",
  lg: "px-7 py-3 text-[13.5px]",
};

export function Button({
  variant = "outline-light",
  size = "md",
  href,
  children,
  className = "",
  disabled,
  ...rest
}: ButtonProps) {
  const isLink = variant === "link-light";
  const base = `inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CFA7] disabled:opacity-45 disabled:cursor-not-allowed ${
    isLink ? "" : "rounded-full"
  }`;

  const classes = `${base} ${variantClasses[variant]} ${
    isLink ? "text-[12.5px]" : sizeClasses[size]
  } ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={
          rest.onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined
        }
        className={classes}
      >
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
