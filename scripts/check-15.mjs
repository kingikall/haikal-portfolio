import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
function check(ok, msg) {
  console.log(ok ? "OK  " : "CEK ", msg);
  if (!ok) process.exitCode = 1;
}
function local() {
  const script = "scripts/check-14.mjs";
  check(
    existsSync(script) &&
      spawnSync(process.execPath, [script], { stdio: "inherit" }).status === 0,
    "Pemeriksaan Phase 14",
  );
  for (const path of [
    "pnpm-lock.yaml",
    "next.config.ts",
    "src/proxy.ts",
    "src/app/admin/page.tsx",
    "src/app/robots.ts",
    "src/app/sitemap.ts",
    "public/images/haikal-share.jpg",
    ".vercelignore",
  ])
    check(existsSync(path), path);
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  check(!!pkg.scripts?.build && !!pkg.dependencies?.next, "Build Next.js");
  if (!pkg.packageManager?.startsWith("pnpm@"))
    console.log("INFO Periksa versi pnpm di log Vercel.");
  if (existsSync(".vercelignore"))
    check(
      readFileSync(".vercelignore", "utf8").split(/\r?\n/).includes(".env*"),
      "Pengecualian .env*",
    );
  console.log(
    "Tidak ada file yang diunggah. Periksa isi public dan variabel Vercel secara terpisah.",
  );
}
async function online(input, simulate) {
  const u = new URL(input);
  if (
    u.username ||
    u.password ||
    u.search ||
    u.hash ||
    u.pathname !== "/" ||
    u.protocol !== "https:"
  )
    throw Error();
  const url = u.origin,
    base = simulate ? "http://localhost:3000" : url;
  const get = (path) =>
    fetch(base + path, {
      redirect: "manual",
      signal: AbortSignal.timeout(25000),
    });
  const home = await get("/");
  check(home.status === 200, "Beranda publik tanpa redirect");
  if (!home.ok) return;
  const tags = (await home.text()).match(/<(?:link|meta)\b[^>]*>/gi) ?? [];
  check(
    tags.some(
      (t) => t.includes('rel="canonical"') && t.includes('href="' + url + '/"'),
    ),
    "Canonical",
  );
  check(
    !tags.some((t) => /name="robots"/i.test(t) && /noindex/i.test(t)) &&
      !/noindex/i.test(home.headers.get("x-robots-tag") ?? ""),
    "Beranda tanpa noindex",
  );
  check(
    tags.some(
      (t) =>
        t.includes('property="og:image"') &&
        t.includes('content="' + url + '/images/haikal-share.jpg"'),
    ),
    "Open Graph",
  );
  const image = await get("/images/haikal-share.jpg");
  check(
    image.ok && image.headers.get("content-type")?.startsWith("image/jpeg"),
    "Gambar berbagi",
  );
  await image.body?.cancel();
  const robots = await get("/robots.txt"),
    rules = await robots.text();
  check(
    robots.ok &&
      rules.includes(url + "/sitemap.xml") &&
      !/^Disallow:\s*\/\s*$/im.test(rules),
    "Robots",
  );
  const sitemap = await get("/sitemap.xml"),
    xml = await sitemap.text();
  check(
    sitemap.ok &&
      xml.includes("<loc>" + url + "/</loc>") &&
      !xml.includes("/admin"),
    "Sitemap",
  );
  const admin = await get("/admin");
  const login = new URL(admin.headers.get("location") || "/", base);
  check(
    [302, 303, 307, 308].includes(admin.status) &&
      login.pathname === "/admin/login" &&
      login.origin === base,
    "Tamu diarahkan ke login",
  );
  check(
    /noindex/i.test(admin.headers.get("x-robots-tag") ?? ""),
    "Noindex admin",
  );
  await admin.body?.cancel();
}
try {
  const arg = process.argv[2];
  if (!arg) local();
  else
    await online(arg === "--local" ? process.argv[3] : arg, arg === "--local");
} catch {
  check(
    false,
    "Periksa folder proyek, koneksi, dan format URL HTTPS tanpa path.",
  );
}
