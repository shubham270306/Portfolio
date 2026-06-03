"use client";

import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "warm" | "strong";
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  variant = "default",
  hover = true,
}: GlassCardProps) {
  const variantClasses = {
    default: "glass",
    warm: "glass-warm",
    strong: "glass-strong",
  };

  return (
    <div
      className={`
        ${variantClasses[variant]}
        rounded-2xl p-6
        sunset-border-glow
        ${hover ? "transition-all duration-500 hover:sunset-border-glow-hover hover:-translate-y-1" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
