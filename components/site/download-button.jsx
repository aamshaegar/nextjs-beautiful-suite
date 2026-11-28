"use client";

// Saves the component source as a file, in one click
export function DownloadButton({ code, fileName }) {
    const download = () => {
        const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
        const a = Object.assign(document.createElement("a"), { href: url, download: fileName });
        a.click();
        URL.revokeObjectURL(url);
    };
    return (
        <button type="button" onClick={download}
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-sky-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-sky-500/25 transition hover:brightness-110 active:scale-[0.98]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" /></svg>
            Download {fileName}
        </button>
    );
}
