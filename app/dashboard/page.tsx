import { redirect } from "next/navigation";
import { getUserProfile } from "@/lib/auth/get-user";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default async function DashboardPage() {
  const data = await getUserProfile();

  if (!data?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              My Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Welcome back, @{data.profile?.username || "User"}!
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Dashboard Content
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Your dashboard content will go here. Authentication is working!
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

