// One source for the facts that appear in the texts (src/messages), in the JSON-LD and in the text
// views for agents, so the surfaces cannot differ.

export const SITE = 'https://mxprobe.dev';
/** The address that the texts show. */
export const API = 'https://api.mxprobe.dev';
/** The API that the sign-in, the dashboard and the status page call from the browser. */
export const API_CALLS = (process.env.NEXT_PUBLIC_MXPROBE_API || API).replace(/\/$/, '');
export const EMAIL = 'hello@mxprobe.dev';
export const GITHUB = 'https://github.com/andrewchmr/mxprobe';

export const PACK_CREDITS = 10_000;
export const PACK_USD = 9;
export const FREE_CREDITS = 100;

/** The card of a page that sets its own openGraph: metadata merges shallowly, so it needs one. */
export const ogImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'MX Probe: email verification for agents. One call returns send, hold or kill, with the reason.',
};

/** The sizes in the price tables, in packs of 10,000. One price for each size: a payment has 1 to
 *  100 packs. */
export const PACK_SIZES = [1, 5, 10, 100];
