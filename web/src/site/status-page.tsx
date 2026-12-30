import { Rich } from '@/components/rich';
import { SitePage } from '@/components/site-page';
import type { Locale } from '@/lib/i18n';
import { texts } from '@/messages';
import { StatusView } from './status-view';

export function StatusPage({ lang }: { lang: Locale }) {
  const w = texts(lang).ui.status;
  return (
    <SitePage lang={lang} path="/status">
      <StatusView lang={lang} words={w} />

      <section className="mt-12 border-t border-neutral-200 pt-10">
        <h2 className="text-xl font-semibold tracking-tight">{w.promise}</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-700">
          {w.promises.map((p) => (
            <li key={p}>
              <Rich text={p} lang={lang} linkClass="underline" />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-t border-neutral-200 pt-10 pb-16">
        <h2 className="text-xl font-semibold tracking-tight">{w.incidents}</h2>
        <p className="mt-3 text-sm text-neutral-500">{w.noIncidents}</p>
      </section>
    </SitePage>
  );
}
