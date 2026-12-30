// Actions for the Umami script (app/layout.tsx). The script loads in production only, and ad
// blockers stop it, so each call does nothing without it and never throws.
//
// The data holds FIXED CODES ONLY: a number of packs, an error code. Never an email address, a
// key or key prefix, or text that a person typed.

type TrackData = Record<string, string | number>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: TrackData) => unknown };
  }
}

export function track(event: string, data?: TrackData): void {
  try {
    if (typeof window === 'undefined') return;
    void Promise.resolve(window.umami?.track(event, data)).catch(() => {});
  } catch {
    // Analytics never breaks the page.
  }
}
