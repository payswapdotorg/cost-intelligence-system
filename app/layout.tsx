import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cost & Commercial Intelligence System",
  description:
    "AI-powered cost estimating, BOQ generation, construction method optimization and commercial intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              CCIS
            </Link>
            <nav className="top-nav">
              <span className="badge">Wave 0 scaffold</span>
              <a
                href="https://github.com/payswapdotorg/cost-intelligence-system"
                target="_blank"
                rel="noreferrer"
              >
                Repository
              </a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="container">
            Proprietary — internal company system. Implementation status:
            docs/WORK_REGISTRY.md.
          </div>
        </footer>
      </body>
    </html>
  );
}
