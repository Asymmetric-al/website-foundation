import type { Metadata } from "next";
import Link from "next/link";

import { noIndexMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = {
  title: "Page not found",
  robots: noIndexMetadata,
};

export default function NotFound() {
  return (
    <section className="site-width article-page">
      <h1>Page not found</h1>
      <p>We couldn’t find a page at this address.</p>
      <Link className="text-link" href="/trips" transitionTypes={["reading"]}>
        Explore all trips
      </Link>
    </section>
  );
}
