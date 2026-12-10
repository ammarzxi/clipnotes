
"use server";

import { createClient } from "@/app/lib/server";
import { redirect } from "next/navigation";

export async function signup(formData) {
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (password !== confirmPassword) {
    console.log("Password don't match!")
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.log(error)
  }

  redirect("/login?message=check-email");
}
