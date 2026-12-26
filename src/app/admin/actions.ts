"use server";
import { reserveLogin } from "../../lib/login-limit";
import { redirect } from "next/navigation";
import { checkAdmin, sessionClient } from "../../lib/supabase/admin-session";

export async function login(_previous: string, form: FormData) {
  const email = form.get("email");
  const password = form.get("password");
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password ||
    email.length > 320 ||
    password.length > 4096
  )
    return "Isi email dan kata sandi.";
  if (!reserveLogin(email))
    return "Terlalu banyak percobaan. Tunggu satu menit lalu coba lagi.";
  const denied = "Login gagal. Periksa email, kata sandi, dan akses admin.";
  try {
    const client = await sessionClient(true);
    const { error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error)
      return error.status === 429
        ? "Terlalu banyak percobaan. Coba lagi nanti."
        : denied;
    if (!(await checkAdmin(client))) {
      await client.auth.signOut({ scope: "local" });
      return denied;
    }
  } catch {
    return "Koneksi ke Supabase bermasalah. Coba lagi nanti.";
  }
  redirect("/admin");
}
export async function logout() {
  const client = await sessionClient(true);
  const { error } = await client.auth.signOut({ scope: "local" });
  if (error) redirect("/admin?logout=failed");
  redirect("/admin/login");
}
