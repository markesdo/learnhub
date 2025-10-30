import { getUserProfile } from "@/lib/auth/get-user";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SubmitForm from "./submit-form";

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

          <SubmitForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}

