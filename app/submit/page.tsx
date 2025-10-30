import { getUserProfile } from "@/lib/auth/get-user";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default async function SubmitPage() {
  const data = await getUserProfile();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Submit a Resource
          </h1>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <p className="text-gray-600 dark:text-gray-400">
              Submit form will be implemented in the next milestone. 
              {data?.user ? (
                <span className="font-semibold text-green-600 dark:text-green-400 ml-2">
                  Authentication working!
                </span>
              ) : (
                <span className="font-semibold text-orange-600 dark:text-orange-400 ml-2">
                  Middleware will redirect you to login.
                </span>
              )}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

