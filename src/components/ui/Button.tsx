"use client";

import { motion } from "framer-motion";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "lg" | "md" | "sm";
  children: React.ReactNode;
  asChild?: boolean;
}

const variants = {
  primary: "bg-primary text-white hover:bg-primary-light shadow-md hover:shadow-lg",
  secondary: "bg-accent text-white hover:bg-amber-500 shadow-md",
  outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  ghost: "text-primary hover:bg-slate-100",
};

const sizes = {
  lg: "text-lg px-8 py-4 rounded-xl min-h-[52px]",
  md: "text-base px-6 py-3 rounded-lg min-h-[48px]",
  sm: "text-sm px-4 py-2 rounded-lg min-h-[44px]",
};

export function Button({
  variant = "primary",
  size = "lg",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  const baseClass = `
    font-display font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:pointer-events-none
    ${variants[variant]} ${sizes[size]} ${className}
  `.trim();

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
      <button type={type} className={baseClass} {...props}>
        {children}
      </button>
    </motion.div>
  );
}
