"use client";

import type { ReactNode } from "react";

// App Router scrolls to a fragment without focusing its link. Restore the
// matching panel before capture and leave both scroll axes to the browser.
const focusRegion = (section: HTMLElement | null) => {
  const { hash } = window.location;

  if (!section || !hash.startsWith("#region-")) {
    return;
  }

  const target = section.querySelector<HTMLAnchorElement>(
    `a#${CSS.escape(hash.slice(1))}`
  );

  target?.focus({ preventScroll: true });
};

export const RegionIndex = ({ children }: { children: ReactNode }) => (
  <section id="regions" className="regions-band" ref={focusRegion}>
    {children}
  </section>
);
