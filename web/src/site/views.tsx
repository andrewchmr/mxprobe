// The view of each public page of lib/public-pages.ts, by its address without a language.
import type { ReactNode } from 'react';
import { CostCalculator } from '@/components/cost-calculator';
import { ProsePage } from '@/components/prose-page';
import { SERVICE_SLUGS, comparePages } from '@/lib/compare';
import { READ_ON } from '@/lib/cost-model';
import { fill, formatters } from '@/lib/format';
import type { Locale } from '@/lib/i18n';
import type { ProseText } from '@/lib/prose';
import { USE_CASE_SLUGS, casePath } from '@/lib/use-cases';
import { texts } from '@/messages';
import { FeedbackForm } from './feedback-form';
import { Landing } from './landing';
import { Legal } from './legal';
import { packTable } from './packs';
import { StatusPage } from './status-page';
import { UseCase, UseCases } from './use-cases';

type View = (lang: Locale) => ReactNode;

function prose(path: string, text: (lang: Locale) => ProseText): View {
  return function Prose(lang) {
    return <ProsePage lang={lang} path={path} text={text(lang)} />;
  };
}
const compare = (lang: Locale) => comparePages(lang, texts(lang).compare);

/** /pricing, with the table of packs under the first section. */
function pricing(lang: Locale): ProseText {
  const t = texts(lang).pages.pricing;
  const [first, ...rest] = t.sections;
  return { ...t, sections: [{ ...first!, table: packTable(lang) }, ...rest] };
}

const VIEWS: Record<string, View> = {
  '/': (lang) => <Landing lang={lang} />,
  '/pricing': prose('/pricing', pricing),
  '/use-cases': (lang) => <UseCases lang={lang} />,
  ...Object.fromEntries(
    USE_CASE_SLUGS.map((slug): [string, View] => [
      casePath(slug),
      (lang) => <UseCase lang={lang} slug={slug} />,
    ]),
  ),
  '/best-email-verification-api': prose(
    '/best-email-verification-api',
    (lang) => compare(lang).best,
  ),
  '/zerobounce-alternatives': prose(
    '/zerobounce-alternatives',
    (lang) => compare(lang).alternatives,
  ),
  '/email-verification-cost-calculator': (lang) => {
    const { ui, pages } = texts(lang);
    const t = pages.calculator;
    return (
      <ProsePage
        lang={lang}
        path="/email-verification-cost-calculator"
        text={{ ...t, lead: fill(t.lead, { date: formatters(lang).date(READ_ON) }) }}
        intro={<CostCalculator lang={lang} words={ui.calculator} rules={pages.rules} />}
      />
    );
  },
  ...Object.fromEntries(
    SERVICE_SLUGS.map((slug) => [
      `/vs/${slug}`,
      prose(`/vs/${slug}`, (lang) => compare(lang).versus[slug]),
    ]),
  ),
  '/status': (lang) => <StatusPage lang={lang} />,
  '/about': prose('/about', (lang) => texts(lang).pages.about),
  '/contact': (lang) => (
    <ProsePage lang={lang} path="/contact" text={texts(lang).pages.contact}>
      <FeedbackForm lang={lang} words={texts(lang).ui.feedback} />
    </ProsePage>
  ),
  '/terms': (lang) => <Legal lang={lang} name="terms" />,
  '/privacy': (lang) => <Legal lang={lang} name="privacy" />,
};

export function view(lang: Locale, path: string): ReactNode {
  const render = VIEWS[path];
  // Each page of the list needs a view: a missing one stops the build.
  if (!render) throw new Error(`site/views.tsx has no view for ${path}`);
  return render(lang);
}
