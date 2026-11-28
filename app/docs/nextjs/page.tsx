import type { Metadata } from "next";
import { CodeBlock } from "@/components/site/code-block";
import { rawUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Next.js" };

export default function DocsNext() {
  return (
    <>
      <h1>Next.js</h1>
      <p>A new app from <code>create-next-app</code> already has React 19 and Tailwind CSS v4: nothing else to set up.</p>

      <h2>1 · Create the app</h2>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`npx create-next-app@latest my-app --tailwind --app\ncd my-app`} />

      <h2>2 · Add a component</h2>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false}
        code={`mkdir -p components/ui\ncurl -o components/ui/fade-in.jsx ${rawUrl("registry/beautiful/fade/fade-in.jsx")}`} />

      <h2>3 · Use it</h2>
      <p>Components with state already start with <code>&quot;use client&quot;</code>, so you can import them from Server Components.</p>
      <CodeBlock title="app/page.jsx" code={`import FadeIn from "@/components/ui/fade-in";

export default function Page() {
    return (
        <FadeIn direction="up" color="blue">
            <h1>Hello</h1>
        </FadeIn>
    );
}`} />

      <h2>Page transitions</h2>
      <p>Wrap every page in <code>FadeIn</code> from <code>app/template.jsx</code>: a template mounts again on each navigation.</p>
      <CodeBlock title="app/template.jsx" code={`import FadeIn from "@/components/ui/fade-in";

export default function Template({ children }) {
    return <FadeIn duration={500}>{children}</FadeIn>;
}`} />

      <h2>Links</h2>
      <p>Components that render links (Status Screen, Navbar…) use plain <code>&lt;a&gt;</code> by default. Pass <code>next/link</code> for client-side navigation:</p>
      <CodeBlock title="app/not-found.jsx" code={`import Link from "next/link";
import StatusScreen from "@/components/ui/status-screen";

export default function NotFound() {
    return <StatusScreen code="404" title="Page not found" linkAs={Link} actions={[{ label: "Home", href: "/" }]} />;
}`} />
    </>
  );
}
