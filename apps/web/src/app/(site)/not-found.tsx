import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-width article-page">
      <h1>Page not found</h1>
      <p>We couldn’t find a page at this address.</p>
      <Link className="text-link" href="/trips">
        Explore all trips
      </Link>
    </section>
  );
}
