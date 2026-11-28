import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/registry/beautiful/controls/theme-toggle";

// Runs before the page is painted: the saved (or system) theme never flashes the wrong colours
const themeScript = `try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}`;

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Beautiful Suite", template: "%s · Beautiful Suite" },
  description: "Beautiful, copy-paste React components. Install any of them with the shadcn CLI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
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
      </body>
    </html>
  );
}
