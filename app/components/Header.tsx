import { getUserProfile } from "@/lib/auth/get-user";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  const data = await getUserProfile();

  return <HeaderClient user={data?.user ? { ...data.user, username: data.profile?.username } : null} />;
}
