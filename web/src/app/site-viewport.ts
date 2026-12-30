import type { Viewport } from 'next';

/**
 * The public site pages are light only, so their browser chrome keeps the light background of
 * those pages. The dashboard, the docs and the API reference keep the theme colours of the root
 * layout. globals.css holds the other half of this rule, keyed to data-surface="site".
 */
export const viewport: Viewport = { themeColor: '#f5f5f5' };
