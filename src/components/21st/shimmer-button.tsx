"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  tone?: "rose" | "neutral";
};

export function ShimmerButton({ children, tone = "rose", className = "", ...props }: Props) {
  return (
    <button
      {...props}
      className={`atlas-shimmer-button ${tone === "neutral" ? "atlas-shimmer-neutral" : ""} ${className}`}
    >
      <span className="atlas-shimmer-label">{children}</span>
      <span aria-hidden="true" className="atlas-shimmer-sweep" />
    </button>
  );
}
