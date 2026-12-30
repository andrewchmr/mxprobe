'use client';

import { createContext, useContext } from 'react';
import type { Account } from '@/lib/api';

export interface AccountState {
  /** Undefined until GET /v1/account answers. */
  account: Account | undefined;
  /** Reads the account again, after a change that the shell shows. */
  reload: () => Promise<void>;
}

export const AccountContext = createContext<AccountState>({
  account: undefined,
  reload: async () => {},
});

/** The account of the signed-in person, read once by the dashboard shell. */
export const useAccount = () => useContext(AccountContext);
