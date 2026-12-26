import type { Metadata } from "next";
import { fontVariables } from "@/config/fonts";
import { Providers } from "@/components/providers";

import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Raia Haikal Rabbani — Developer & Entrepreneur",
    template: "%s | Raia Haikal Rabbani",
  },

  description:
    "Portofolio Raia Haikal Rabbani, developer dan entrepreneur yang berfokus pada pengembangan website, sistem informasi, dan bisnis digital.",

  authors: [
    {
      name: "Raia Haikal Rabbani",
    },
  ],

  creator: "Raia Haikal Rabbani",

  keywords: [
    "Raia Haikal Rabbani",
    "Haikal Rabbani",
    "Web Developer",
    "Developer Indonesia",
    "Digital Entrepreneur",
    "Portfolio",
    "Tasikmalaya",
    "PRIANGLAB",
    "SEEGLOSS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={fontVariables}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}