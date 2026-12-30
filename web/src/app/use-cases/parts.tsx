import Link from 'next/link';
import type { UseCase } from '@/lib/use-cases';
import { FREE_CREDITS } from '@/lib/site';

export const casePath = (slug: string) => `/use-cases/${slug}`;

const button = {
  primary:
    'rounded-md bg-neutral-900 px-5 py-3 text-center text-sm font-medium text-white hover:bg-neutral-700 sm:py-2.5',
  secondary:
    'rounded-md border border-neutral-300 px-5 py-3 text-center text-sm font-medium hover:bg-neutral-100 sm:py-2.5',
};

export function Buttons() {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link href="/login" className={button.primary}>
        Get a free key
      </Link>
      <Link href="/docs" className={button.secondary}>
        Read the docs
      </Link>
    </div>
  );
}

export function Card({ c }: { c: UseCase }) {
  return (
    <li>
      <Link
        href={casePath(c.slug)}
        className="group flex h-full flex-col rounded-lg border border-neutral-200 p-5 hover:border-neutral-400"
      >
        <h3 className="font-medium tracking-tight">{c.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-neutral-600">{c.short}</p>
        <span className="mt-4 text-sm font-medium text-neutral-900">
          Read more{' '}
          <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </Link>
    </li>
  );
}

export function Closing() {
  return (
    <section className="border-t border-neutral-200 py-14">
      <h2 className="text-2xl font-semibold tracking-tight">Try it on your own addresses</h2>
      <p className="mt-3 max-w-2xl text-neutral-600">
        {FREE_CREDITS} free checks, no card. Credits never expire, and failed requests cost nothing.
      </p>
      <Buttons />
    </section>
  );
}
