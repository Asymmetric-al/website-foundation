"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { describeBoundaryError } from "@/lib/error-detail";

export default function SiteError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Route error boundary:", describeBoundaryError(error));
  }, [error]);

  return (
    <section className="site-width article-page" role="alert">
      <h1>Page unavailable</h1>
      <p>The content could not be loaded right now. Please try again.</p>
      <div className="detail-actions">
        <Button
          className="cta cta-accent"
          onClick={() => {
            retry();
          }}
          type="button"
        >
          Try again
        </Button>
        <Link className="cta cta-outline" href="/trips">
          Explore all trips
        </Link>
        <Link className="text-link" href="/">
          Return home
        </Link>
      </div>
    </section>
  );
}
