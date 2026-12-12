import Link from "next/link";

import { canIndexSite } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="site-width article-page">
      <h1>Page not found</h1>
      <p>This address does not have a page available to view.</p>
      {!canIndexSite() && <Link href="/">Return to the foundation</Link>}
    </section>
  );
}
