import { redirect } from "next/navigation";
import { getUserProfile } from "@/lib/auth/get-user";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AuthForm from "../components/AuthForm";

export default async function LoginPage() {
  const data = await getUserProfile();

  // Redirect if already logged in
  if (data?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome to LearnHub
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Sign in to your account or create a new one
            </p>
          </div>

          <AuthForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}

