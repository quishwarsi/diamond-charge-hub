
import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "default" | "brand-primary" | "brand-secondary";
  size?: "default" | "small" | "large";
  icon?: React.ReactNode;
  className?: string;
}

export const Button = ({ 
  children, 
  variant = "default", 
  size = "default", 
  icon, 
  className,
  ...props 
}: ButtonProps) => {
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    "brand-primary": "bg-brand-600 text-white hover:bg-brand-800",
    "brand-secondary": "bg-white text-brand-900 hover:bg-gray-100",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    small: "h-8 px-3 py-1 text-sm",
    large: "h-12 px-6 py-3 text-lg",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {icon && <span className="flex h-5 w-5 items-center justify-center">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
