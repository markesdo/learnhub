import Header from "../components/Header";
import Footer from "../components/Footer";
import ResourceCard from "../components/ResourceCard";
import Controls from "./components/Controls";
import Pagination from "./components/Pagination";
import { fetchResources } from "@/lib/resources/query";

export default async function ResourcesPage(props: {
  searchParams: Promise<{ q?: string; type?: string; cursor?: string }>;
}) {
  const searchParams = await props.searchParams;
  const q = searchParams.q ?? null;
  const type = (searchParams.type as 'video' | 'article' | 'pdf' | undefined) ?? null;
  const cursor = searchParams.cursor ?? null;

  const { items, nextCursor } = await fetchResources({ q, type, cursor, limit: 20 });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Resources</h1>
          <Controls />

          {items.length === 0 ? (
            <p className="text-center text-gray-600 dark:text-gray-400 py-16">
              No resources match your search.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((r) => (
                <ResourceCard
                  key={r.id}
                  title={r.title}
                  type={r.type}
                  description={r.description || ""}
                  author={r.profiles?.username || undefined}
                  url={r.url}
                />
              ))}
            </div>
          )}

          <Pagination nextCursor={nextCursor} />
        </div>
      </main>

      <Footer />
    </div>
  );
}


