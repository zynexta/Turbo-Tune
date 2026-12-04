import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "dark" | "outline-light" | "outline-dark";
type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6FF00] disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#B6FF00] text-[#080808] hover:bg-[#a3e600] active:scale-[0.99]",
  dark:
    "border border-[#292929] bg-[#161616] text-white hover:border-[#B6FF00]/60 hover:bg-[#1c1c1c] active:scale-[0.99]",
  "outline-light":
    "border border-[#B6FF00]/60 bg-transparent text-white hover:border-[#B6FF00] hover:bg-[#B6FF00]/10 hover:text-[#B6FF00]",
  "outline-dark":
    "border border-[#292929] bg-[#161616] text-white hover:border-[#B6FF00] hover:bg-[#101010]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-10 sm:h-11 px-5 text-[13px] sm:text-sm",
  lg: "h-10 sm:h-12 px-5 sm:px-7 text-[13px] sm:text-[15px]",
};

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if ("href" in props && props.href !== undefined) {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
