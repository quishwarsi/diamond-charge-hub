
import React from "react";
import { cn } from "@/lib/utils";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: "default" | "brand-primary";
  size?: "default" | "small" | "large";
  className?: string;
}

export const IconButton = ({
  icon,
  variant = "default",
  size = "default",
  className,
  ...props
}: IconButtonProps) => {
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    "brand-primary": "bg-brand-600 text-white hover:bg-brand-800",
  };

  const sizes = {
    default: "h-10 w-10",
    small: "h-8 w-8",
    large: "h-12 w-12",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-lg",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      <span className="flex items-center justify-center">
        {icon}
      </span>
    </button>
  );
};

export default IconButton;
