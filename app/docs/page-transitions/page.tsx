import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/site/code-block";
import { rawUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Page transitions" };

export default function DocsPageTransitions() {
  return (
    <>
      <h1>Page transitions</h1>
      <p>
        <Link href="/components/fade-component">Fade Component</Link> makes every page fade in and rise slightly when it
        opens. Only <code>opacity</code> and <code>translate</code> are animated, so it runs on the GPU and never moves the
        layout. The header and footer stay still: only the page content fades.
      </p>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false}
        code={`curl -o components/ui/fade-component.jsx ${rawUrl("registry/beautiful/fade/fade-component.jsx")}`} />

      <h2>How it works</h2>
      <ul>
        <li>The page is first painted <strong>hidden</strong> (opacity 0, a few pixels lower).</li>
        <li>Two animation frames later it switches to visible, so the CSS transition always runs, even for cached pages.</li>
        <li>The trick is to <strong>mount it again on every navigation</strong>: then the fade plays for each page.</li>
      </ul>

      <h2>Next.js (App Router)</h2>
      <p>
        Use <code>app/template.jsx</code>. Unlike <code>layout.jsx</code>, a template is mounted again on each navigation,
        so every page fades in. Put the header in the layout: it stays still.
      </p>
      <CodeBlock title="app/template.jsx" code={`import FadeComponent from "@/components/ui/fade-component";

export default function Template({ children }) {
    return <FadeComponent>{children}</FadeComponent>;
}`} />
      <p>A section can have its own template too, e.g. <code>app/blog/template.jsx</code> fades only the blog pages.</p>

      <h2>Vite + React Router</h2>
      <p>Give the wrapper the current path as <code>key</code>: a new key mounts it again, so each page fades in.</p>
      <CodeBlock title="src/Layout.jsx" code={`import { Outlet, useLocation } from "react-router";
import FadeComponent from "./components/ui/fade-component";

export default function Layout() {
    const location = useLocation();
    return (
        <>
            <Header />
            <FadeComponent key={location.pathname}>
                <Outlet />
            </FadeComponent>
        </>
    );
}`} />

      <h2>Options</h2>
      <CodeBlock title="example.jsx" lineNumbers={false} code={`<FadeComponent duration={600} rise={12} delay={0}>   // defaults
<FadeComponent rise={0}>                            // fade only, no movement
<FadeComponent duration={300}>                      // quicker`} />

      <h2>Fade inside a page</h2>
      <p>
        For parts of a page use the other fade effects: <Link href="/components/fade-in">Fade In</Link> (on mount, with
        direction and color veil), <Link href="/components/reveal">Reveal</Link> (when scrolled into view) and{" "}
        <Link href="/components/crossfade-image">Crossfade Image</Link>.
      </p>
    </>
  );
}
