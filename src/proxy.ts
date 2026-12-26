import { NextResponse, type NextRequest } from "next/server";
import { adminClient } from "./lib/supabase/admin-client";
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const client = adminClient({
    getAll: () => request.cookies.getAll(),
    setAll(items, headers) {
      for (const { name, value } of items) request.cookies.set(name, value);
      const previous = response.cookies.getAll();
      response = NextResponse.next({ request });
      for (const cookie of previous) response.cookies.set(cookie);
      for (const { name, value, options } of items)
        response.cookies.set(name, value, options);
      for (const [key, value] of Object.entries(headers))
        response.headers.set(key, value);
    },
  });
  const {
    data: { user },
  } = await client.auth.getUser();
  // Server actions and pages still verify the admin role independently.
  const path = request.nextUrl.pathname.replace(/\/+$/, "");
  if (
    !user &&
    path !== "/admin/login" &&
    (request.method === "GET" || request.method === "HEAD")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    const login = NextResponse.redirect(url);
    for (const cookie of response.cookies.getAll()) login.cookies.set(cookie);
    response = login;
  }
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
export const config = { matcher: ["/admin/:path*"] };
