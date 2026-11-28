import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { components, getComponent } from "@/lib/registry";
import { Demo } from "@/components/site/demos";

// Bare page with only the demo: loaded inside the smartphone frame of each component page,
// so the component sees a real phone-sized window (Tailwind breakpoints included).
export const metadata: Metadata = { robots: { index: false } };

export function generateStaticParams() {
  return components.map((c) => ({ name: c.name }));
}

export default async function Preview(props: PageProps<"/preview/[name]">) {
  const { name } = await props.params;
  if (!getComponent(name)) notFound();
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <Demo name={name} />
    </main>
  );
}
