/** Where the suite lives. Override with env vars when you fork it. */
export const GITHUB_REPO = process.env.NEXT_PUBLIC_GITHUB_REPO ?? "aamshaegar/nextjs-beautiful-suite";
export const GITHUB_BRANCH = process.env.NEXT_PUBLIC_GITHUB_BRANCH ?? "main";
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
/** Raw file URL on GitHub (what curl and the shadcn CLI download). */
export const rawUrl = (path: string) => `https://raw.githubusercontent.com/${GITHUB_REPO}/${GITHUB_BRANCH}/${path}`;
/** The deployed docs site, if any (e.g. https://beautiful-suite.vercel.app). */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
/** Where the download script (public/add.mjs) and the registry JSON are published. */
export const PUBLIC_URL = SITE_URL ?? "https://aamshaegar.github.io/nextjs-beautiful-suite";
/** One-line install command that uses the suite's own download script (no shadcn). */
export const addCommand = (...names: string[]) => `curl -fsSL ${PUBLIC_URL}/add.mjs | node - ${names.join(" ")}`;
/** Prefix for files in public/ when the site is served under a sub-path (GitHub Pages). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
