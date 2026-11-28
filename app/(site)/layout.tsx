import Link from "next/link";
import ThemeToggle from "@/registry/beautiful/controls/theme-toggle";

// Header + main column for every page of the site (not for the bare /preview pages)
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-10 border-b bg-background/70 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-5xl items-center gap-6 px-6">
          <Link href="/" className="font-semibold tracking-tight">
            <span className="bg-linear-to-r from-blue-600 to-cyan-500 dark:from-sky-400 dark:to-cyan-300 bg-clip-text text-transparent">
              Beautiful
            </span>{" "}
            Suite
          </Link>
          <Link href="/components" className="text-sm text-muted-foreground hover:text-foreground">
            Components
          </Link>
          <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground">
            Docs
          </Link>
          <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">
            About
          </Link>
          <a href="https://github.com/aamshaegar/nextjs-beautiful-suite" target="_blank" rel="noreferrer"
            className="ml-auto text-sm text-muted-foreground hover:text-foreground">
            GitHub ↗
          </a>
          <ThemeToggle color="var(--color-primary)" />
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">{children}</main>
    </>
  );
}
