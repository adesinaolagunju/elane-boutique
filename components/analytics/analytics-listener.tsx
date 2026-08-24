"use client";

import { useEffect } from "react";

import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

const TRACK_ATTRIBUTE = "data-track";

/**
 * Global capture-phase listener: any element carrying `data-track` reports an
 * analytics event when clicked — including links rendered by server
 * components, so pages never need to become client components to track.
 */
export function AnalyticsListener() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target instanceof Element ? event.target : null;
      const tracked = target?.closest<HTMLElement>(`[${TRACK_ATTRIBUTE}]`);
      if (!tracked) return;

      const name = tracked.getAttribute(TRACK_ATTRIBUTE);
      if (!name) return;

      const anchor = tracked.closest("a[href]");
      trackEvent(name as AnalyticsEventName, {
        label: tracked.getAttribute("data-track-label") ?? undefined,
        location: window.location.pathname,
        href: anchor?.getAttribute("href") ?? undefined,
      });
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
