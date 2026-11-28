import FadeComponent from "@/registry/beautiful/fade/fade-component";

// Wraps every page of the site: Home, Components, every component page, Docs, About.
// A template mounts again on each navigation (a layout does not), so every page fades in
// and rises slightly when you open it, while the header (in layout.tsx) stays still.
export default function Template({ children }) {
    return <FadeComponent duration={500} rise={12}>{children}</FadeComponent>;
}
