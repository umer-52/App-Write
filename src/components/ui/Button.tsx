"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", children, className, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink/40 disabled:opacity-50 disabled:cursor-not-allowed select-none";

    const variants = {
      primary:
        "bg-brand-pink hover:bg-brand-pink-dark text-white shadow-glow-sm hover:shadow-glow active:scale-[0.98]",
      secondary:
        "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 backdrop-blur-md active:scale-[0.98]",
      outline:
        "bg-transparent border border-white/20 hover:border-brand-pink/60 text-white hover:text-brand-pink active:scale-[0.98]",
      ghost:
        "bg-transparent hover:bg-white/5 text-white/70 hover:text-white active:scale-[0.98]",
    };

    const sizes = {
      sm: "text-[12px] px-[12px] h-[32px]",
      md: "text-[14px] px-[16px] h-[36px]",
      lg: "text-[14px] px-[20px] h-[44px]",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
