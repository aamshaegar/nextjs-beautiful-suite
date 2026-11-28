import FadeComponent from "@/registry/beautiful/fade/fade-component";

// The bare demo pages shown inside the smartphone frame fade in too.
export default function Template({ children }) {
    return <FadeComponent duration={400}>{children}</FadeComponent>;
}
