import Link from "next/link";
import { Button } from "@/registry/beautiful/ui/button";

export default function Home() {
  return (
    <section className="flex flex-col items-center gap-6 py-20 text-center">
      <h1 className="max-w-2xl text-5xl font-semibold tracking-tight">
        Beautiful components,{" "}
        <span className="bg-linear-to-r from-blue-600 via-sky-500 to-cyan-500 dark:from-blue-400 dark:via-sky-300 dark:to-cyan-200 bg-clip-text text-transparent">
          yours to own.
        </span>
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground">
        Copy the source or install with one command. No package lock-in — the code lands in your project.
      </p>
      <Link href="/components">
        <Button variant="gradient" size="lg">Browse components</Button>
      </Link>
    </section>
  );
}
