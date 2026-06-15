"use client";

import { usePathname } from "next/navigation";
import TopBar from "@/components/TopBar";
import SiteFooter from "@/components/SiteFooter";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <TopBar />
      <main>
        <div className={pathname === "/quiz" ? "wrap wrap--desktop" : "wrap"}>
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
