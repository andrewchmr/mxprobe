import type { MetadataRoute } from 'next';

// Everyone may read the public pages, AI crawlers included: the docs are meant
// to be found by agents. Account pages are not content.
const publicRules = {
  allow: '/',
  disallow: ['/dashboard', '/login', '/oauth', '/paid'],
};

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', ...publicRules },
      ...[
        'GPTBot',
        'OAI-SearchBot',
        'ChatGPT-User',
        'ClaudeBot',
        'Claude-SearchBot',
        'Claude-User',
        'PerplexityBot',
        'Google-Extended',
        'Applebot-Extended',
        'Bytespider',
        'CCBot',
        'anthropic-ai',
        'cohere-ai',
      ].map((userAgent) => ({ userAgent, ...publicRules })),
    ],
    sitemap: 'https://mxprobe.dev/sitemap.xml',
    host: 'https://mxprobe.dev',
  };
}
