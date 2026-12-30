'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ApiError, auth } from '@/lib/api';

/** The token of this browser: null for a visitor, and null on the server and in the first frame. */
export function useToken(): string | null {
  return useSyncExternalStore(
    auth.subscribe,
    () => auth.token,
    () => null,
  );
}

/** Ends a session that the API refused, and goes to the sign-in. */
export function signOutLocal() {
  auth.clear();
  window.location.replace('/login');
}

export interface Loaded<T> {
  data: T | undefined;
  error: ApiError | Error | undefined;
  /** True until the first answer. */
  loading: boolean;
  /** Reads again and keeps the data on the screen until the new answer comes. */
  reload: () => Promise<void>;
}

/**
 * Reads data for a dashboard page when the page mounts and when `key` changes.
 * A 401 ends the session. `load` is read through a ref, so an inline function
 * does not start a new read on each render.
 */
export function useLoad<T>(key: string, load: () => Promise<T>): Loaded<T> {
  const [state, setState] = useState<{ key: string; data?: T; error?: ApiError | Error }>({ key });
  const fn = useRef(load);
  useEffect(() => {
    fn.current = load;
  });

  const run = useCallback(async () => {
    try {
      const data = await fn.current();
      setState((s) => (s.key === key ? { key, data } : s));
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return signOutLocal();
      setState((s) => (s.key === key ? { key, error: err as Error } : s));
    }
  }, [key]);

  useEffect(() => {
    setState((s) => (s.key === key ? s : { key }));
    void run();
  }, [key, run]);

  const current = state.key === key ? state : { key };
  return {
    data: current.data,
    error: current.error,
    loading: current.data === undefined && current.error === undefined,
    reload: run,
  };
}

/**
 * Runs one action of a button or a form. `busy` is true while it runs; a
 * failure is in `error` until the next run. A 401 ends the session.
 */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const run = useCallback(async (fn: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return signOutLocal();
      setError(err as Error);
    } finally {
      setBusy(false);
    }
  }, []);
  return { busy, error, run, clear: () => setError(null) };
}
