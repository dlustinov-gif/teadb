import React from "react";

const variants = {
  default: "bg-slate-900 text-slate-50 hover:bg-slate-800",
  outline: "border border-slate-200 bg-white hover:bg-slate-50 hover:text-slate-900",
};

const sizes = {
  default: "h-10 px-4 py-2",
  sm: "h-9 rounded-md px-3 text-sm",
};

export function Button({ className = "", variant = "default", size = "default", ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:pointer-events-none disabled:opacity-50 ${variants[variant] || variants.default} ${sizes[size] || sizes.default} ${className}`}
      {...props}
    />
  );
}
