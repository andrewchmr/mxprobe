import type { Metadata } from 'next';
import { UsageView } from './usage-view';

export const metadata: Metadata = { title: 'Usage' };

export default function Page() {
  return <UsageView />;
}
