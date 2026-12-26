import { siteConfig } from "../config/site";
import { interfaceText } from "../messages/interface";
export const fields = [
  "instagram",
  "email",
  "whatsapp",
  "github",
  "linkedin",
  "tiktok",
] as const;
export type Channels = Record<(typeof fields)[number], string>;
export type Contact = { channels: Channels; id: string; en: string };
export type Entry = {
  content_id: { channels: Channels; description: string };
  content_en: { description: string };
  slug: string;
  revision: string;
};
export const columns = "content_id,content_en,slug,revision";
export function initialContact(): Contact {
  return {
    channels: {
      instagram:
        siteConfig.social.instagram.split("/").filter(Boolean).pop() ?? "",
      email: "",
      whatsapp: "",
      github: "",
      linkedin: "",
      tiktok: "",
    },
    id: interfaceText.id.description,
    en: interfaceText.en.description,
  };
}
export function unpack(e: Entry): Contact {
  return {
    channels: e?.content_id?.channels,
    id: e?.content_id?.description,
    en: e?.content_en?.description,
  };
}
export function issue(v: Contact) {
  if (
    !v?.channels ||
    fields.some(
      (k) => typeof v.channels[k] !== "string" || v.channels[k].length > 200,
    )
  )
    return "Periksa data kontak.";
  if (
    [v.id, v.en].some(
      (t) => typeof t !== "string" || !t.trim() || t.length > 420,
    )
  )
    return "Isi deskripsi kedua bahasa, maksimal 420 karakter.";
  const { instagram, email, whatsapp, github, linkedin, tiktok } = v.channels;
  if (!/^(?![.])(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/.test(instagram))
    return "Isi username Instagram tanpa @ atau URL.";
  if (
    email &&
    !/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(email)
  )
    return "Periksa alamat email.";
  if (whatsapp && !/^[1-9]\d{7,14}$/.test(whatsapp))
    return "Nomor WhatsApp harus memakai kode negara dan 8–15 angka.";
  if (github && !/^(?!-)(?!.*--)(?!.*-$)[a-zA-Z0-9-]{1,39}$/.test(github))
    return "Periksa username GitHub.";
  if (linkedin && !/^[a-zA-Z0-9-]{3,100}$/.test(linkedin))
    return "Isi bagian setelah linkedin.com/in/ saja.";
  if (tiktok && !/^(?!.*\.$)[a-zA-Z0-9._]{2,24}$/.test(tiktok))
    return "Periksa username TikTok.";
  return "";
}
export function links(c: Channels) {
  return [
    {
      label: "Instagram",
      href: "https://www.instagram.com/" + c.instagram + "/",
    },
    { label: "Email", href: c.email && "mailto:" + c.email },
    { label: "WhatsApp", href: c.whatsapp && "https://wa.me/" + c.whatsapp },
    { label: "GitHub", href: c.github && "https://github.com/" + c.github },
    {
      label: "LinkedIn",
      href: c.linkedin && "https://www.linkedin.com/in/" + c.linkedin + "/",
    },
    {
      label: "TikTok",
      href: c.tiktok && "https://www.tiktok.com/@" + c.tiktok,
    },
  ].filter((v) => v.href);
}
