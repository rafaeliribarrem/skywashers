import type { NextConfig } from "next";

/** No `images` config — avoid Next image optimizer quirks; use `<img>` for full-bleed / remote assets where needed. */
const nextConfig: NextConfig = {};

export default nextConfig;
