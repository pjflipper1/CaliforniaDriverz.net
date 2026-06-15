"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/quiz", label: "Practice" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function TopBar() {
  const pathname = usePathname();
  const wrapClass =
    pathname === "/quiz" ? "wrap wrap--desktop" : "wrap";

  return (
    <header className="topbar">
      <div className={wrapClass}>
        <Link href="/" className="topbar-brand">
          <div className="shield">
            CA
            <br />C
          </div>
          <div className="brand">
            Class C Knowledge Prep
            <small>California Driver Test</small>
          </div>
        </Link>

        <nav className="topbar-nav" aria-label="Main navigation">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={
                "topbar-link" + (isActive(pathname, href) ? " active" : "")
              }
              aria-current={isActive(pathname, href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
