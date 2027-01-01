"use client";

import { List } from "lucide-react";
import { trackEvent } from "@/lib/mixpanel";

export type JumpNavItem = {
  id: string;
  label: string;
};

type MobileJumpNavProps = {
  items: JumpNavItem[];
  pageSlug: string;
  heading?: string;
};

export default function MobileJumpNav({
  items,
  pageSlug,
  heading = "Jump to section",
}: MobileJumpNavProps) {
  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, item: JumpNavItem) => {
    e.preventDefault();
    const el = document.getElementById(item.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${item.id}`);
    }
    trackEvent("Mobile Jump Nav", {
      page: pageSlug,
      sectionId: item.id,
      label: item.label,
    });
  };

  return (
    <nav
      aria-label={heading}
      className="not-prose mb-10 rounded-sm border border-stone-200 bg-stone-50/90 p-4 lg:hidden"
    >
      <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-stone-500">
        <List size={13} aria-hidden="true" />
        <span>{heading}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-track-action={`Jump Nav: ${item.label}`}
            onClick={(e) => handleJump(e, item)}
            className="rounded-sm border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy no-underline transition-colors hover:border-accent-brown/50 hover:text-accent-brown"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
