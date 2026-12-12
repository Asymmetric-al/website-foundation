import { LayoutGrid, List } from "lucide-react";
import Link from "next/link";

interface CatalogueViewsProps {
  compact: boolean;
  filters: Record<string, string>;
}

export const CatalogueViews = ({ compact, filters }: CatalogueViewsProps) => {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(filters)) {
    if (value) {
      query.set(key, value);
    }
  }

  const gallery = query.size ? `/trips?${query.toString()}` : "/trips";
  query.set("view", "list");

  return (
    <nav className="catalogue-views" aria-label="Results layout">
      <Link
        href={gallery}
        transitionTypes={["rearrange"]}
        scroll={false}
        aria-current={compact ? undefined : "page"}
      >
        <LayoutGrid size={16} aria-hidden />
        Highlights
      </Link>
      <Link
        href={`/trips?${query.toString()}`}
        transitionTypes={["rearrange"]}
        scroll={false}
        aria-current={compact ? "page" : undefined}
      >
        <List size={17} aria-hidden />
        List
      </Link>
    </nav>
  );
};
