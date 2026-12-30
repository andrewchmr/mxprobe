// The request of an app that waits for the decision of a person (/oauth/authorize). It stays in this
// tab, so it is there again after the sign-in, also when Google was in between.
const KEY = 'mxprobe_connect';
const GOOD_FOR = 15 * 60_000;

export const connectRequest = {
  save(query: string) {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ query, at: Date.now() }));
    } catch {
      // Storage is blocked: the person starts the connection again after the sign-in.
    }
  },
  read(): string | null {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as {
        query: string;
        at: number;
      } | null;
      return saved && Date.now() - saved.at < GOOD_FOR ? saved.query : null;
    } catch {
      return null;
    }
  },
  clear() {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* nothing to clear */
    }
  },
};
