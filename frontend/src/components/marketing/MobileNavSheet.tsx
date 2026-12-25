"use client";

import React from "react";
import { MenuTriggerButton } from "../layout/MenuTriggerButton";
import { SiteMenuPanel } from "../layout/SiteMenuPanel";
import {
  getSheetSurfaceClassName,
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import { MarketingBody, MarketingHeading } from "./typography";

/**
 * Mobile navigation sheet of the marketing header. Loaded on the first tap of
 * the menu button (Header.tsx, next/dynamic): the Radix dialog and the site
 * menu stay out of the marketing first-load JavaScript.
 */
export function MobileNavSheet({
  open,
  onOpenChange,
  title,
  description,
  closeLabel,
  menuLabel,
  draftHref,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  closeLabel: string;
  menuLabel: string;
  draftHref: string;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className={`md:hidden ${getSheetSurfaceClassName("navigation")}`}
        aria-label={menuLabel}
      >
        <SheetHeader className="px-5 pb-5 pt-5">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <SheetTitle>
                <MarketingHeading
                  as="span"
                  className="text-base font-semibold tracking-tight"
                >
                  {title}
                </MarketingHeading>
              </SheetTitle>
              <SheetDescription className="mt-1">
                <MarketingBody as="span" tone="muted" className="text-sm">
                  {description}
                </MarketingBody>
              </SheetDescription>
            </div>
            <MenuTriggerButton
              compact
              isOpen
              onClick={() => onOpenChange(false)}
              aria-label={closeLabel}
            />
          </div>
        </SheetHeader>

        <SheetBody className="px-5 pb-[calc(env(safe-area-inset-bottom,0px)+1rem)]">
          <div className="border-t border-zinc-200/80 pt-5 dark:border-zinc-800">
            <SiteMenuPanel
              draftHref={draftHref}
              navAriaLabel={menuLabel}
              onNavigate={() => onOpenChange(false)}
            />
          </div>
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}
