import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
const dir = new URL("../public/certificates/", import.meta.url);
mkdirSync(dir, { recursive: true });
const files = readdirSync(dir, { withFileTypes: true })
  .filter(
    (f) =>
      f.isFile() &&
      !f.name.startsWith(".") &&
      /\.(png|jpg|jpeg|webp|pdf)$/i.test(f.name),
  )
  .map((f) => f.name)
  .sort()
  .reverse();
const entries = files.map((file) => {
  const basename = file.slice(0, file.lastIndexOf("."));
  const [year, issuer, ...rest] = basename.split("__");
  const structured = /^\d{4}$/.test(year) && issuer && rest.join(" ").trim();
  return {
    title: (structured ? rest.join(" ") : basename).replaceAll("_", " "),
    issuer: structured ? issuer.replaceAll("_", " ") : "",
    year: structured ? year : "",
    file: "/certificates/" + encodeURIComponent(file),
    pdf: /\.pdf$/i.test(file),
  };
});
writeFileSync(
  new URL("../src/config/certificates.json", import.meta.url),
  JSON.stringify(entries, null, 2) + "\n",
);
console.log("Sertifikat terdaftar:", entries.length);
for (const entry of entries) console.log(entry.title);
