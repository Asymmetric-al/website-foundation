import { PageTurn } from "@/components/page-turn";
import { SavedList } from "@/components/saved-list";
import { noIndexMetadata } from "@/lib/page-metadata";

export const metadata = { title: "Saved trips", robots: noIndexMetadata };

export default function SavedPage() {
  return (
    <PageTurn>
      <section className="catalog site-width">
        <h1>Saved trips</h1>
        <SavedList />
      </section>
    </PageTurn>
  );
}
