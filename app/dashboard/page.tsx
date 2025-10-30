import { redirect } from "next/navigation";
import { getUserProfile } from "@/lib/auth/get-user";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { fetchUserResourcesAndStats } from "@/lib/resources/user";
import DeleteButton from "./DeleteButton";

export default async function DashboardPage() {
  const data = await getUserProfile();

  if (!data?.user) {
    redirect("/login");
  }

  const { items, stats } = await fetchUserResourcesAndStats(data.user.id);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                My Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Welcome back, @{data.profile?.username || "User"}!
              </p>
            </div>
            <a
              href="/submit"
              className="inline-flex items-center rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 font-medium"
            >
              Create New Resource
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <StatCard label="Total" value={stats.total} />
            <StatCard label="Videos" value={stats.video} />
            <StatCard label="Articles" value={stats.article} />
            <StatCard label="PDFs" value={stats.pdf} />
          </div>

          {/* Grid */}
          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                You haven't submitted any resources yet.
              </p>
              <a
                href="/submit"
                className="inline-flex items-center rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 font-medium"
              >
                Create Resource
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((r) => (
                <div key={r.id} className="relative">
                  <div className="absolute top-3 right-3 z-10">
                    <DeleteButton id={r.id} title={r.title} />
                  </div>
                  <div className="pointer-events-none">
                    {/* reuse card visually without link block */}
                    <div className="min-h-32 p-4 rounded-lg shadow-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                      <div className="mb-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300">
                          {r.type.toUpperCase()}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                        {r.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                        {r.description || ''}
                      </p>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(r.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 p-5">
      <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-gray-900 dark:text-white">{value}</div>
    </div>
  );
}

