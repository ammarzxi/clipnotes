
import { createClient } from "@/app/lib/server";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const supabase = await createClient();
  const result = await supabase.auth.getUser();
  const user = result.data.user;

  return <NavbarClient user={user} />;
}
