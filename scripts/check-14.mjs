import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
let failed = 0;
function check(ok, label) {
  console.log(ok ? "OK  " : "CEK ", label);
  if (!ok) failed++;
}
try {
  const files = execFileSync("git", ["ls-files", "-z"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).split("\0");
  check(
    !files.some(
      (f) =>
        /(^|\/)\.env($|\.)|\.(pem|p12|pfx)$/i.test(f) &&
        !/(^|\/)\.env\.example$/.test(f),
    ),
    "Tidak ada .env atau kunci privat yang terdeteksi di indeks Git",
  );
} catch {
  check(false, "Git tidak tersedia atau folder ini bukan repo Git.");
}
for (const file of [
  ".env",
  ".env.local",
  ".env.production",
  ".env.production.local",
  ".env.development",
  ".env.development.local",
]) {
  if (!existsSync(file)) continue;
  const content = readFileSync(file, "utf8");
  const keys = content
    .split(/\r?\n/)
    .filter((s) => /^\s*(?:export\s+)?NEXT_PUBLIC_/.test(s));
  check(
    !keys.some((s) => {
      const at = s.indexOf("=");
      return (
        /SECRET|SERVICE_ROLE|PRIVATE_KEY|DATABASE_URL|PASSWORD/i.test(
          s.slice(0, at),
        ) || /^\s*["']?sb_secret_/.test(s.slice(at + 1))
      );
    }),
    file + " tidak memuat nama variabel publik sensitif yang dikenali",
  );
}
if (process.argv.includes("--http")) {
  const base = "http://localhost:3000";
  for (const path of [
    "/",
    "/admin/login",
    "/admin",
    "/admin/proyek",
    "/api/supabase-check",
  ]) {
    try {
      const r = await fetch(base + path, {
        redirect: "manual",
        signal: AbortSignal.timeout(20000),
      });
      const h = r.headers;
      check(
        h.get("x-content-type-options") === "nosniff" && !h.has("x-powered-by"),
        path + " · header dasar",
      );
      if (path.startsWith("/admin")) {
        check(
          h.get("x-robots-tag")?.includes("noindex") &&
            h.get("cache-control")?.includes("no-store") &&
            h.get("x-frame-options") === "DENY" &&
            h
              .get("content-security-policy")
              ?.includes("frame-ancestors 'none'"),
          path + " · proteksi admin",
        );
        if (path !== "/admin/login")
          check(
            [307, 308, 302, 303].includes(r.status) &&
              new URL(h.get("location") || "/", base).pathname ===
                "/admin/login",
            path + " · tamu diarahkan ke login",
          );
      }
      if (path === "/" || path === "/admin/login")
        check(r.status === 200, path + " · halaman tersedia");
      if (path === "/api/supabase-check")
        check(
          r.status === 404,
          "Endpoint diagnostik nonaktif pada build produksi",
        );
      await r.body?.cancel();
    } catch {
      check(false, path + " · server produksi lokal tidak merespons");
    }
  }
}
process.exitCode = failed ? 1 : 0;
