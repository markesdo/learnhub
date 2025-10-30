import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ResourceCard from "./components/ResourceCard";
import { createClient } from "../lib/supabase/server";

export default async function Home() {
  // Fetch real resources from Supabase
  const supabase = await createClient();
  const { data: resources, error } = await supabase
    .from("resources")
    .select("*, profiles(username)")
    .order("created_at", { ascending: false })
    .limit(6);

  if (error) {
    console.error("Error fetching resources:", error);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-900 dark:to-indigo-900 text-white py-20 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Share and Discover Learning Resources
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                A simple platform where students, teachers, and self-learners come together
                to share the best learning materials and discover new ways to grow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/resources"
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-center"
                >
                  Browse Resources
                </Link>
                <Link
                  href="/submit"
                  className="bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors text-center"
                >
                  Share a Resource
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-900">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-blue-600 dark:text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  Easy Sharing
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Quickly share learning resources with just a title, link, and description.
                  Choose from video, article, or PDF types.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-900">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-green-600 dark:text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  Discover & Search
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Browse public resources from the community. Use search and filters to
                  find exactly what you need.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-900">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-purple-600 dark:text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  Track Your Impact
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  View your personal dashboard with stats on your contributions and manage
                  your shared resources.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Resources Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Recent Resources
              </h2>
              <Link
                href="/resources"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors"
              >
                View All →
              </Link>
            </div>

            {/* Resources Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources && resources.length > 0 ? (
                resources.map((resource: any) => (
                  <ResourceCard
                    key={resource.id}
                    title={resource.title}
                    type={resource.type}
                    description={resource.description || ""}
                    author={resource.profiles?.username}
                    url={resource.url}
                  />
                ))
              ) : (
                <p className="col-span-full text-center text-gray-600 dark:text-gray-400 py-12">
                  No resources yet. Be the first to share!
                </p>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white dark:bg-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Join our community and start sharing your favorite learning resources today.
            </p>
            <Link
              href="/submit"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              Share Your First Resource
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
