
import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "error" | "warning";
  icon?: React.ReactNode;
  className?: string;
}

export const Badge = ({ 
  children, 
  variant = "default", 
  icon, 
  className 
}: BadgeProps) => {
  const variants = {
    default: "bg-primary text-primary-foreground",
    error: "bg-destructive text-destructive-foreground",
    warning: "bg-warning text-white",
  };

  return (
    <div
      className={cn(
        "inline-flex h-6 items-center gap-1 rounded-full px-2 text-xs font-semibold",
        variants[variant],
        className
      )}
    >
      {icon && <span className="flex h-4 w-4 items-center justify-center">{icon}</span>}
      {children}
    </div>
  );
};

export default Badge;
