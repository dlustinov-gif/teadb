import React from "react";

const variants = {
  default: "bg-slate-900 text-slate-50 hover:bg-slate-800",
  secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
  outline: "border border-slate-200 bg-transparent hover:bg-slate-100",
};

export function Badge({ className = "", variant = "default", ...props }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${variants[variant] || variants.default} ${className}`}
      {...props}
    />
  );
}
