import type { Metadata } from 'next';
import { HomeView } from './home-view';

export const metadata: Metadata = { title: 'Dashboard' };

export default function Home() {
  return <HomeView />;
}
