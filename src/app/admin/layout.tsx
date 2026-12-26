import Link from "next/link";
import { Suspense } from "react";
import type { ReactNode } from "react";

import { Sidebar } from "./sidebar";
import { adminStyle } from "./admin-style";

import "./studio.css";

export const metadata = {
  title: {
    absolute: "Admin | Raia Haikal Rabbani",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main id="rhr-private" lang="id" data-cursor="native">
      <style>{adminStyle}</style>

      <header>
        <div className="r-brand">
          <svg
            width="58"
            height="28"
            viewBox="0 0 166 80"
            aria-label="RHR"
            role="img"
          >
            <path fill="#ff5722" d="M66 32H100V48H66Z" />

            <path
              transform="translate(166 0) scale(-1 1)"
              fill="currentColor"
              d="M100 80V0H144L162 18V40L146 54L166 80H144L124 52V40H140L145 35V23L139 17H117V80Z"
            />

            <path
              fill="currentColor"
              d="M100 80V0H144L162 18V40L146 54L166 80H144L124 52V40H140L145 35V23L139 17H117V80Z"
            />
          </svg>

          <span>Admin</span>
        </div>

        <Link href="/">
          <span aria-hidden="true">←</span> Portofolio
        </Link>
      </header>

      <div className="r-body">
        <aside aria-hidden="true">
          <i />
          <i />
          <i />
          <i />

          <div className="r-art" />

          <div className="r-caption">
            RHR &nbsp; / &nbsp; Titanium
          </div>
        </aside>

        <Suspense fallback={null}>
          <Sidebar />
        </Suspense>

        {children}
      </div>

      <footer>
        <span>Raia Haikal Rabbani</span>
        <span>Tasikmalaya, ID</span>
      </footer>
    </main>
  );
}