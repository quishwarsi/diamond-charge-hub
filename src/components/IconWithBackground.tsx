
import React from "react";
import { cn } from "@/lib/utils";

interface IconWithBackgroundProps {
  icon: React.ReactNode;
  size?: "default" | "small" | "large";
  className?: string;
}

export const IconWithBackground = ({
  icon,
  size = "default",
  className,
}: IconWithBackgroundProps) => {
  const sizes = {
    default: "h-10 w-10",
    small: "h-8 w-8",
    large: "h-12 w-12",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-brand-300/30 text-brand-900",
        sizes[size],
        className
      )}
    >
      {icon}
    </div>
  );
};

export default IconWithBackground;
