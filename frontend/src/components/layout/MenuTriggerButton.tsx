"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { getAppButtonClassName } from "../ui/app-button";

interface MenuTriggerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isOpen?: boolean;
  compact?: boolean;
  label?: string;
}

// The open/closed morph is CSS keyed on the button's data-state (globals.css,
// .menu-trigger-button[data-state="open"]), so the header ships no animation
// library and honours prefers-reduced-motion there.
export function MenuTriggerIcon() {
  return (
    <span className="menu-trigger-icon" aria-hidden="true">
      <span className="menu-trigger-line menu-trigger-line-top" />
      <span className="menu-trigger-line menu-trigger-line-middle" />
      <span className="menu-trigger-line menu-trigger-line-bottom" />
    </span>
  );
}

export const MenuTriggerButton = forwardRef<HTMLButtonElement, MenuTriggerButtonProps>(
  (
    { isOpen = false, compact = false, label, className = "", type = "button", ...props },
    ref,
  ) => {
    const sizeClassName = compact
      ? "h-11 w-11 rounded-2xl p-0"
      : "min-h-11 rounded-2xl px-4 py-0";

    return (
      <button
        ref={ref}
        type={type}
        data-state={isOpen ? "open" : "closed"}
        className={getAppButtonClassName({
          variant: "secondary",
          size: compact ? "icon" : "md",
          className: [
            "menu-trigger-button app-toolbar-button shrink-0 gap-3 shadow-none",
            sizeClassName,
            className,
          ]
            .filter(Boolean)
            .join(" "),
        })}
        {...props}
      >
        <MenuTriggerIcon />
        {!compact && label ? (
          <span className="text-sm font-semibold">{label}</span>
        ) : null}
      </button>
    );
  },
);

MenuTriggerButton.displayName = "MenuTriggerButton";
