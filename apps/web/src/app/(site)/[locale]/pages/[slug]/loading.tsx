export default function PublishedPageLoading() {
  return (
    <article
      aria-busy="true"
      className="site-width article-page article-loading"
    >
      <div aria-hidden="true" className="article-skeleton-heading" />
      <div aria-hidden="true" className="article-skeleton-lede" />
      <div aria-hidden="true" className="article-skeleton-lede short" />
      <div aria-hidden="true" className="story-image article-skeleton-media" />
      <div aria-hidden="true" className="article-skeleton-body">
        <span />
        <span />
        <span className="short" />
      </div>
    </article>
  );
}
