import "server-only";
import { cookies } from "next/headers";
import { adminClient } from "./admin-client";

export async function sessionClient(writable = false) {
  const jar = await cookies();
  return adminClient({
    getAll: () => jar.getAll(),
    setAll(items) {
      // Server Components hanya membaca. Proxy memperbarui sesi.
      if (writable)
        for (const { name, value, options } of items)
          jar.set(name, value, options);
    },
  });
}

export async function checkAdmin(
  client: Awaited<ReturnType<typeof sessionClient>>,
) {
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  if (error || !user) return false;
  const result = await client
    .from("portfolio_admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  return !result.error && result.data?.user_id === user.id;
}
