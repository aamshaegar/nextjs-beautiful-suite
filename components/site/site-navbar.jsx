"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/registry/beautiful/navigation/navbar";
import ThemeToggle from "@/registry/beautiful/controls/theme-toggle";

// Site header: the suite's own Navbar (burger + sliding panel on phones)
export default function SiteNavbar() {
  const pathname = usePathname();
  return (
    <Navbar
      linkAs={Link}
      active={pathname}
      color="blue"
      variant="gradient"
      brand={
        <Link href="/" className="flex items-center gap-2.5 tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* <img src="/logo.svg" alt="" width={32} height={32} className="h-8 w-8 rounded-lg shadow-md ring-1 ring-white/20" /> */}
          <span>Beautiful <span className="font-normal opacity-80">Suite</span></span>
        </Link>
      }
      links={[
        { href: "/components", label: "Components" },
        { href: "/docs", label: "Docs" },
        { href: "/about", label: "About" },
      ]}
      actions={
        <>
          <a href="https://github.com/aamshaegar/nextjs-beautiful-suite" target="_blank" rel="noreferrer"
            className="rounded-md px-3 py-1.5 text-[15px] font-medium text-white/80 transition-colors hover:bg-white/12 hover:text-white">
            GitHub ↗
          </a>
          <ThemeToggle color="white" textColor="#1d4ed8" />
        </>
      }
    />
  );
}
