import FadeComponent from "@/registry/beautiful/fade/fade-component";

// Wraps every page. Unlike layout, a template is mounted again on each navigation,
// so every page fades in when you open it. The header (in layout) stays still.
export default function Template({ children }) {
    return <FadeComponent duration={500}>{children}</FadeComponent>;
}
