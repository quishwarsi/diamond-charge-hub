
import React from "react";
import { cn } from "@/lib/utils";

interface DefaultPageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export const DefaultPageLayout = ({
  children,
  className,
}: DefaultPageLayoutProps) => {
  return (
    <div className={cn("flex min-h-screen flex-col", className)}>
      {children}
    </div>
  );
};

export default DefaultPageLayout;
