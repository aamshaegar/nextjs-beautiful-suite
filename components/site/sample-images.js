// Demo images: simple gradients as inline SVG (no network needed)
const image = (a, b) => `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="250" fill="url(#g)"/><circle cx="290" cy="90" r="45" fill="#fff" opacity=".8"/></svg>`)}`;

export const IMAGES = [image("#1e3a8a", "#0ea5e9"), image("#0f172a", "#6366f1"), image("#164e63", "#22d3ee")];
