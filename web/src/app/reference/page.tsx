import type { Metadata } from 'next';
import { Reference } from './reference';

export const metadata: Metadata = {
  title: 'API reference',
  alternates: { canonical: '/reference' },
  description:
    'Every endpoint of the MX Probe API: parameters, bodies, answers and error codes. Made from the OpenAPI document.',
};

export default function Page() {
  // No site header here: the reference has its own sidebar and search. data-surface keeps the
  // page light (globals.css).
  return (
    <div data-surface="site">
      <Reference />
    </div>
  );
}
