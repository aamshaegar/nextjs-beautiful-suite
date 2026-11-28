/** Where the suite lives. Override with env vars when you fork it. */
export const GITHUB_REPO = process.env.NEXT_PUBLIC_GITHUB_REPO ?? "aamshaegar/nextjs-beautiful-suite";
export const GITHUB_BRANCH = process.env.NEXT_PUBLIC_GITHUB_BRANCH ?? "main";
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
/** Raw file URL on GitHub (what curl and the shadcn CLI download). */
export const rawUrl = (path: string) => `https://raw.githubusercontent.com/${GITHUB_REPO}/${GITHUB_BRANCH}/${path}`;
/** The deployed docs site, if any (e.g. https://beautiful-suite.vercel.app). */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
