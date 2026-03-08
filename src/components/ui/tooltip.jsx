import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

export function TooltipProvider({ children }) {
  return <>{children}</>;
}

export function Tooltip({ children }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const ref = useRef(null);
  const childArray = React.Children.toArray(children);
  const trigger = childArray.find((c) => c?.type === TooltipTrigger);
  const content = childArray.find((c) => c?.type === TooltipContent);

  const updatePos = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setPos({
        left: rect.left + rect.width / 2,
        top: rect.top,
      });
    }
  };

  useEffect(() => {
    if (open) updatePos();
  }, [open]);

  const wrapTrigger = (
    <g
      ref={ref}
      onMouseEnter={() => {
        setOpen(true);
        updatePos();
      }}
      onMouseLeave={() => setOpen(false)}
    >
      {trigger?.props?.children}
    </g>
  );

  const contentNode = open && content && (
    <div
      className="fixed z-50 max-w-xs rounded-2xl border border-slate-200 bg-white p-3 shadow-lg"
      style={{
        left: pos.left,
        top: pos.top - 8,
        transform: "translate(-50%, -100%)",
      }}
    >
      {content.props.children}
    </div>
  );

  return (
    <>
      {wrapTrigger}
      {typeof document !== "undefined" && contentNode && createPortal(contentNode, document.body)}
    </>
  );
}

export function TooltipTrigger({ asChild, children, ...props }) {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, props);
  }
  return <span {...props}>{children}</span>;
}

export function TooltipContent({ className = "", children, ...props }) {
  return <div className={className} {...props}>{children}</div>;
}
