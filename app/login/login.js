"use server";

import { createClient } from "@/app/lib/server";
import { redirect } from "next/navigation";

export async function login(formData) {
    const email = formData.get("email");
    const password = formData.get("password");

    const supabase = await createClient();

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        console.log(error)
    };

    redirect("/");
}