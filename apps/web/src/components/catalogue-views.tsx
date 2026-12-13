import { LayoutGrid, List } from "lucide-react";
import Link from "next/link";

interface CatalogueViewsProps {
  view: "highlights" | "list";
  filters: Record<string, string>;
}

export const CatalogueViews = ({ view, filters }: CatalogueViewsProps) => {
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
        prefetch={true}
        transitionTypes={["rearrange"]}
        scroll={false}
        aria-current={view === "highlights" ? "page" : undefined}
      >
        <LayoutGrid size={16} aria-hidden />
        Highlights
      </Link>
      <Link
        href={`/trips?${query.toString()}`}
        prefetch={true}
        transitionTypes={["rearrange"]}
        scroll={false}
        aria-current={view === "list" ? "page" : undefined}
      >
        <List size={17} aria-hidden />
        List
      </Link>
    </nav>
  );
};
