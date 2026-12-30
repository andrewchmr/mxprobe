import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';

export default function NotFound() {
  return (
    <main data-surface="site" className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6">
      <SiteHeader lang="en" path="/" />
      <section className="py-20">
        <h1 className="text-4xl font-semibold tracking-tight">Not found</h1>
        <p className="mt-4 max-w-xl text-neutral-600">
          There is no page at this address. The API itself lives at api.mxprobe.dev.
        </p>
        <ul className="mt-6 flex flex-wrap gap-6 text-sm underline">
          <li>
            <Link href="/docs">Docs</Link>
          </li>
          <li>
            <Link href="/reference">API reference</Link>
          </li>
          <li>
            <Link href="/status">Status</Link>
          </li>
          <li>
            <a href="/llms.txt">llms.txt</a>
          </li>
        </ul>
      </section>
    </main>
  );
}
