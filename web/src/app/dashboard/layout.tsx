import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Shell } from './shell';

export const metadata: Metadata = {
  title: { default: 'Dashboard', template: '%s | MX Probe' },
  description: 'The MX Probe dashboard: credits, usage, API keys, MCP setup and billing.',
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <Shell>{children}</Shell>;
}
