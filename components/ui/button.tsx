import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "dark";

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:brightness-95",
  secondary:
    "border border-on-surface text-on-surface hover:bg-on-surface hover:text-white",
  dark: "bg-on-surface text-white hover:brightness-90",
};

const baseClasses =
  "inline-flex h-14 items-center justify-center px-8 font-geist text-label-sm uppercase tracking-widest transition-all rounded";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  children: ReactNode;
}

export function ButtonLink({ variant = "primary", className = "", children, ...props }: ButtonLinkProps) {
  return (
    <a className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
