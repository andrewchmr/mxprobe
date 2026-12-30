'use client';

import { useEffect } from 'react';

/** Marks the html element while the dashboard is mounted, so globals.css can style that surface. */
export function Surface({ name }: { name: string }) {
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.surface = name;
    return () => {
      delete html.dataset.surface;
    };
  }, [name]);
  return null;
}
