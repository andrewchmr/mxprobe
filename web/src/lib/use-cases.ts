// The use case pages, /use-cases and /use-cases/<name>: what is the same in each language. The texts
// are in src/messages/<language>/use-cases.ts.
import type { Section } from './prose';

export interface UseCaseText {
  /** The H1 and the card title. */
  title: string;
  /** One sentence on the card and in the related list. */
  short: string;
  /** The line under the H1. */
  lead: string;
  /** The meta description. */
  description: string;
  sections: Section[];
}

/** Page order: the order of the cards on the index. */
export const USE_CASE_SLUGS = [
  'ai-agents',
  'cold-outreach',
  'signup-forms',
  'list-cleaning',
  'crm-data',
  'lead-generation',
  'newsletters',
  'import-checks',
] as const;
export type UseCaseSlug = (typeof USE_CASE_SLUGS)[number];

/** The calls that each page uses, and three other use cases. */
export const USE_CASE_LINKS: Record<UseCaseSlug, { endpoints: string[]; related: UseCaseSlug[] }> =
  {
    'ai-agents': {
      endpoints: ['verify_email', 'verify_batch', 'POST /v1/signup', 'POST /v1/verify'],
      related: ['cold-outreach', 'lead-generation', 'crm-data'],
    },
    'cold-outreach': {
      endpoints: ['POST /v1/verify', 'GET /v1/balance'],
      related: ['ai-agents', 'lead-generation', 'list-cleaning'],
    },
    'signup-forms': {
      endpoints: ['POST /v1/verify'],
      related: ['newsletters', 'crm-data', 'import-checks'],
    },
    'list-cleaning': {
      endpoints: ['npx mxprobe check --file', 'POST /v1/verify'],
      related: ['newsletters', 'crm-data', 'cold-outreach'],
    },
    'crm-data': {
      endpoints: ['POST /v1/verify'],
      related: ['list-cleaning', 'import-checks', 'lead-generation'],
    },
    'lead-generation': {
      endpoints: ['POST /v1/verify'],
      related: ['cold-outreach', 'ai-agents', 'crm-data'],
    },
    newsletters: {
      endpoints: ['POST /v1/verify'],
      related: ['list-cleaning', 'signup-forms', 'cold-outreach'],
    },
    'import-checks': {
      endpoints: ['POST /v1/verify', 'GET /v1/balance'],
      related: ['signup-forms', 'list-cleaning', 'crm-data'],
    },
  };

export const casePath = (slug: UseCaseSlug) => `/use-cases/${slug}`;
