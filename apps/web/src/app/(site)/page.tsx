import Link from "next/link";
import { notFound } from "next/navigation";

import { canIndexSite } from "@/lib/site";

export default function HomePage() {
  if (canIndexSite()) {
    notFound();
  }

  return (
    <div className="site-width review-home">
      <section className="review-intro">
        <h1>From draft to published page.</h1>
        <p className="lede">
          Read a page served from Payload, then use the local editor to see how
          a draft becomes visible to visitors.
        </p>
        <Link className="primary-link" href="/pages/foundation">
          Read the sample page
        </Link>
      </section>
      <section aria-labelledby="editor-workflow" className="review-panel">
        <h2 id="editor-workflow">Try the editorial workflow</h2>
        <ol>
          <li>Open the sample in the CMS editor.</li>
          <li>Save a draft and review the private preview.</li>
          <li>Publish and reload the sample page.</li>
        </ol>
        <Link href="/admin" prefetch={false}>
          Open the CMS editor
        </Link>
      </section>
    </div>
  );
}
