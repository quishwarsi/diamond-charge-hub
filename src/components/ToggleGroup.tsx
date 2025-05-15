
import React, { createContext, useContext, useState } from "react";
import { cn } from "@/lib/utils";

interface ToggleGroupContextType {
  value: string;
  onChange: (value: string) => void;
}

const ToggleGroupContext = createContext<ToggleGroupContextType | undefined>(undefined);

interface ToggleGroupProps {
  children: React.ReactNode;
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export const ToggleGroup = ({
  children,
  value,
  onValueChange,
  className,
}: ToggleGroupProps) => {
  const handleChange = (newValue: string) => {
    onValueChange(newValue);
  };

  return (
    <ToggleGroupContext.Provider value={{ value, onChange: handleChange }}>
      <div
        className={cn(
          "inline-flex items-center rounded-md bg-neutral-100 p-1",
          className
        )}
      >
        {children}
      </div>
    </ToggleGroupContext.Provider>
  );
};

interface ToggleGroupItemProps {
  children: React.ReactNode;
  value: string;
  icon?: React.ReactNode | null;
  className?: string;
}

const ToggleGroupItem = ({
  children,
  value,
  icon,
  className,
}: ToggleGroupItemProps) => {
  const context = useContext(ToggleGroupContext);

  if (!context) {
    throw new Error("ToggleGroupItem must be used within a ToggleGroup");
  }

  const isActive = context.value === value;

  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center gap-2 rounded-md px-3 py-1 text-sm font-medium transition-colors",
        isActive
          ? "bg-white text-brand-900 shadow-sm"
          : "text-gray-500 hover:text-brand-900",
        className
      )}
      onClick={() => context.onChange(value)}
    >
      {icon && <span className="flex h-4 w-4 items-center justify-center">{icon}</span>}
      {children}
    </button>
  );
};

ToggleGroup.Item = ToggleGroupItem;

export default ToggleGroup;
