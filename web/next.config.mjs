import { createMDX } from 'fumadocs-mdx/next';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // The site is static files in out/, which Caddy serves (deploy/Caddyfile). The website has no
  // server of its own: the sign-in, the dashboard and the status page call api.mxprobe.dev from
  // the browser. /docs is docs.html, /docs/errors is docs/errors.html.
  output: 'export',
  images: { unoptimized: true },
};

export default createMDX()(config);
