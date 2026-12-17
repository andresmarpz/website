"use client";

import { useEffect, useRef } from "react";
import { incrementPostViews } from "~/lib/increment-post-views";

export default function ViewTracker({ slug }: { slug: string }) {
  const tracked = useRef<string | null>(null);
  useEffect(() => {
    if (tracked.current === slug) return;
    tracked.current = slug;
    incrementPostViews(slug).catch(() =>
      console.warn("Could not record post view"),
    );
  }, [slug]);
  return null;
}
