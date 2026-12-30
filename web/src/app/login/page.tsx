import type { Metadata } from 'next';
import { LoginForm } from './login-form';

export { viewport } from '../site-viewport';

export const metadata: Metadata = {
  title: 'Sign in',
  description:
    'Sign in to MX Probe, or make an account, with a code that is mailed to you. No password. 100 free checks.',
  alternates: { canonical: '/login' },
};

export default function LoginPage() {
  return (
    <main
      data-surface="site"
      className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-16"
    >
      <h1 className="text-2xl font-semibold tracking-tight">Sign in to MX Probe</h1>
      <div className="mt-8">
        <LoginForm />
      </div>
      <noscript>
        <p className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm">
          This page needs JavaScript. From a shell: <code>npx mxprobe signup you@example.com</code>
        </p>
      </noscript>
    </main>
  );
}
