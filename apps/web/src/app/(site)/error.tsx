"use client";

export default function SiteError({ reset }: { reset: () => void }) {
  return (
    <section className="site-width article-page" role="alert">
      <h1>Page unavailable</h1>
      <p>The content could not be loaded. Please try again.</p>
      <button className="primary-link" onClick={reset} type="button">
        Try again
      </button>
    </section>
  );
}
