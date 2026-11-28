import { codeToHtml } from "shiki";
import { CopyButton } from "./copy-button";

// Syntax-highlighted code box, rendered on the server at build time (no JS sent for highlighting).
async function highlight(code, lang) {
    "use cache";
    return codeToHtml(code, { lang, theme: "tokyo-night" });
}

export async function CodeBlock({ code, title, lang = "jsx", lineNumbers = true }) {
    const html = await highlight(code.trimEnd(), lang);
    return (
        <div className="overflow-hidden rounded-xl border bg-[#1a1b26] shadow-2xl shadow-black/30 ring-1 ring-white/5">
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                <span className="flex gap-1.5" aria-hidden>
                    <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                    <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                    <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </span>
                <span className="flex-1 truncate font-mono text-xs text-white/50">{title}</span>
                <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-sky-300">{lang}</span>
                <CopyButton value={code} />
            </div>
            <div
                className={`code-box max-h-[36rem] overflow-auto text-[13px] leading-6 ${lineNumbers ? "with-lines" : ""}`}
                dangerouslySetInnerHTML={{ __html: html }}
            />
        </div>
    );
}
