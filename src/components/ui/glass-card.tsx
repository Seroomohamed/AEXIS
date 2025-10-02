import { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "strong";
}

export const GlassCard = ({ children, className, variant = "default", ...props }: GlassCardProps) => {
  return (
    <div className={cn(variant === "strong" ? "glass-strong" : "glass", "rounded-lg p-6", className)} {...props}>
      {children}
    </div>
  );
};
