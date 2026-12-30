// The words of the sign-in, the consent page, the page after a payment and the dashboard. The same
// marks as in ui.ts: `code`, **bold**, [text](address) links and {names}. Keep the addresses, the
// code and the {names} in a translation.
import { facts } from '../facts';

const { FREE } = facts('en');

export const account = {
  common: {
    loading: 'Loading',
    copied: 'Copied',
    copyFailed: 'Could not copy. Select the text instead.',
    /** Labels for a screen reader. {what} is one of the names in this file. */
    copyWhat: 'Copy: {what}',
    copiedWhat: 'Copied: {what}',
    cancel: 'Cancel',
    neverUsed: 'Never',
    neverExpires: 'Never',
    noScript:
      'This page needs JavaScript. The command line tool does the same: `npx mxprobe --help`',
  },

  // What the API answers, by its error code. In English the page shows the message of the API
  // when it has more detail; in other languages these texts.
  errors: {
    network: 'The API did not answer. Check your connection and the status page, then try again.',
    invalid_email: 'This email address is not valid.',
    disposable_domain: 'Use an address that you will keep: the code is mailed there.',
    undeliverable_email: 'This address cannot receive mail.',
    rate_limited: 'Too many requests. Wait a minute, then try again.',
    too_many_signups: 'Too many new accounts from your network today. Try again tomorrow.',
    mail_failed:
      'The code could not be mailed. Try again in some minutes, or write to hello@mxprobe.dev.',
    invalid_login_code:
      'That code is not correct, or it is not valid now. A code works once, for 10 minutes and 5 attempts.',
    invalid_google_login: 'This sign-in with Google is not valid or has ended. Start again.',
    google_failed: 'The sign-in with Google did not work. Try again, or use a code by email.',
    google_denied: 'The sign-in with Google was cancelled.',
    google_unverified:
      'Google did not confirm that this address is yours. Sign in with a code by email.',
    google_expired: 'The sign-in with Google took too long. Start again.',
    invalid_session: 'Your session has ended. Sign in again.',
    key_revoked: 'This key was revoked. Make a new one in the dashboard.',
    too_many_keys: 'This account has 10 keys, and that is the limit. Revoke one first.',
    unknown_key: 'This account has no such key.',
    unconfirmed_key:
      'An API key was made for your address before you signed in. Keep it or revoke it first.',
    payments_not_configured: 'Payments are off at this moment. Write to hello@mxprobe.dev.',
    unknown: 'Something did not work. Try again, or write to hello@mxprobe.dev.',
  } as Record<string, string>,

  login: {
    title: 'Sign in to MX Probe',
    google: 'Continue with Google',
    googleBusy: 'Opening Google…',
    googleBack: 'Signing you in…',
    or: 'or',
    email: 'Email',
    emailPlaceholder: 'you@company.com',
    send: 'Email me a code',
    sending: 'Sending…',
    agree: `No password. A new address gets an account with ${FREE} free checks, and no card is necessary. When you continue, you agree to the [terms](/terms) and the [privacy policy](/privacy).`,
    /** Shown when an app waits for access. */
    connecting: 'Sign in to connect the app to your account.',
    sent: 'We sent a code to {email}. Enter it here, in this browser.',
    code: 'Eight-digit code',
    codeTitle: 'The eight digits from the email',
    signIn: 'Sign in',
    checking: 'Checking…',
    otherEmail: 'Use a different email',
    newCode: 'Send a new code',
    newCodeWait: 'New code possible in a minute',
  },

  // The page that asks if an app may connect. {app} is a name that the app gave itself.
  consent: {
    title: 'Connect {app}',
    asks: 'It asks to check email addresses with the account {email}.',
    /** {to} is the host of a website. */
    sentToSite: 'Access is sent to {to}. Continue only if you know this address.',
    sentToComputer:
      'Access is sent to a program on this computer, at {to}. Continue only if you started this connection yourself.',
    sentToApp:
      'Access is sent to the app on this device that opens {to} addresses. We cannot check which app that is. Continue only if you started this connection yourself.',
    points: [
      'It can check addresses, see your balance and make a payment link. It cannot pay.',
      'Each check uses 1 credit of your account. You have {credits} credits.',
      'It gets its own API key. You see it in [API keys]({href}) with the name of the app, and you can revoke it at any time.',
    ],
    allow: 'Allow access',
    cancel: 'Cancel',
    otherAccount: 'Use a different account',
    opening: 'Going back to the app…',
    done: 'You can close this tab if the app does not open.',
    reading: 'Reading the request…',
    noRequestTitle: 'No app asks for access',
    noRequest:
      'Start the connection in your MCP client. It opens this page with a request. A request is good for 15 minutes.',
    unknownTitle: 'That app is not registered',
    unknown:
      'We do not know the app in this link. Nothing was allowed. Remove the connection in your MCP client and add it again.',
    addressTitle: 'That return address is not registered',
    address:
      'The app wants the answer at an address that it did not register. Nothing was allowed. Remove the connection in your MCP client and add it again.',
    invalidTitle: 'The request of the app is not correct',
    invalid: '{app} sent a request that we cannot accept. Nothing was allowed.',
    /** A button. The browser goes back only when the person clicks it. */
    goBack: 'Go back to {to}',
    fullTitle: 'This account has 10 keys',
    full: 'That is the limit. Revoke one, then start the connection again.',
    manageKeys: 'Open API keys',
    failedTitle: 'That did not work',
    howItWorks: 'How the connection works',
  },

  paid: {
    title: 'Payment received',
    text: 'The credits land on your account as soon as Stripe confirms the payment, usually within a few seconds. A receipt is on its way by mail.',
    checkTitle: 'Check it',
    check:
      'Open the [dashboard](/dashboard/billing), run `npx mxprobe balance`, or call `GET /v1/balance`. An agent that waits for the credits can continue at once with the same key.',
    late: 'If the balance has not moved in five minutes, reply to the receipt or write to [hello@mxprobe.dev](mailto:hello@mxprobe.dev) with the payment time.',
  },

  nav: {
    home: 'Home',
    usage: 'Usage',
    keys: 'API keys',
    mcp: 'MCP',
    billing: 'Billing',
    docs: 'Documentation',
  },
  menu: {
    label: 'Account menu',
    account: 'Account',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    language: 'Language',
    signOut: 'Sign out',
  },
  unconfirmed:
    'An API key was made for your address before you signed in here. [Keep it or revoke it](/dashboard/keys) before you buy credits.',

  home: {
    balance: 'Balance',
    credits: 'credits',
    rateLimit: 'Rate limit',
    perMinute: 'checks per minute',
    last30: 'Last 30 days',
    requests: 'requests, {credits} credits',
    firstTitle: 'Make your first request',
    noKey: 'You have no API key yet. Create one, then run this.',
    haveKeys: 'Put one of your API keys in this command. Active keys: {n}.',
    command: 'the curl command',
    createKey: 'Create a key',
    manageKeys: 'Manage keys',
    quickstart: 'Quickstart',
    creditsTitle: 'Credits',
    creditsText:
      'One credit is one address checked. A check whose mail server could not be reached is refunded. Credits never expire.',
    linkUsage: 'Requests and credits per day',
    linkBilling: 'Buy credits, payments and credit history',
    linkStatus: 'Public status of the API and the probe',
  },

  usage: {
    title: 'Usage',
    note: 'Last {n} days, UTC',
    requests: 'Requests',
    credits: 'Credits',
    /** Under a chart and in its tooltip: "12 requests". */
    unitRequests: 'requests',
    unitCredits: 'credits',
    perDay: '{unit} per day',
    byAction: 'By action',
    noChecks: 'No checks in this period.',
    days: 'Days',
    daysText:
      'The addresses that you checked are not here: they are deleted after 24 hours. Only the counts stay.',
    noRequests: 'No requests in this period. The quickstart in the docs shows the first one.',
    day: 'Day',
    checks: 'Checks',
  },

  keys: {
    title: 'API keys',
    create: 'Create key',
    newTitle: 'Your new key',
    newText: 'Copy it now. It is shown once and only a hash is stored.',
    key: 'key',
    done: 'Done',
    createTitle: 'Create API key',
    createText: 'Send it as `Authorization: Bearer`. All keys use the same credits.',
    name: 'Name',
    namePlaceholder: 'For example laptop or prod',
    revoked: 'Key revoked',
    kept: 'Key kept',
    yoursTitle: 'Is this key yours?',
    yoursText:
      'The key {prefix} was made on {date} with a signup by API, before this address was proved. If you or your agent made it, keep it. If not, another person used your address: revoke the key. You can buy credits after you decide.',
    keep: 'Keep the key',
    revokeThe: 'Revoke the key',
    emptyTitle: 'No API keys yet',
    emptyText: 'Create one to start sending requests, or connect an app on the MCP page.',
    status: 'Status',
    secret: 'Secret key',
    created: 'Created',
    lastUsed: 'Last used',
    unnamed: 'Unnamed',
    waits: 'Waits for you',
    active: 'Active',
    actionsFor: 'Actions for {name}',
    revoke: 'Revoke key',
    revokeTitle: 'Revoke this key?',
    revokeText:
      'Each program that uses {name} stops at once. You cannot undo this. Your credits stay.',
    foot: 'An app that you connect over MCP has its own key here, with the name of the app. To connect Claude, ChatGPT, Cursor or another client, see [MCP](/dashboard/mcp). You can have {max} keys, for example one for each agent.',
  },

  billing: {
    title: 'Billing',
    credits: 'credits',
    buyTitle: 'Buy credits',
    buyText:
      '{checks} checks for {price}, one payment, no subscription. Credits never expire and all packs land in one balance. Card checkout by Stripe.',
    one: '1 pack',
    many: '{n} packs',
    amount: '{n} credits',
    buy: 'Buy',
    opening: 'Opening…',
    off: 'Payments are off at this moment. Write to hello@mxprobe.dev.',
    payments: 'Payments',
    paymentsText:
      'A confirmation goes to {email} after each payment. Questions and refunds: hello@mxprobe.dev.',
    noPayments: 'No payments yet.',
    date: 'Date',
    amountHead: 'Amount',
    creditsHead: 'Credits',
    status: 'Status',
    paid: 'Paid',
    history: 'Credit history',
    historyText: 'What was added to the balance. What the checks used is on the Usage page.',
    nothing: 'Nothing yet.',
    kind: 'Kind',
    reference: 'Reference',
    expires: 'Expires',
    kinds: {
      signup: { label: 'Free', reference: 'Free checks of a new account' },
      purchase: { label: 'Purchase', reference: 'Card payment' },
      refund: { label: 'Refund', reference: 'The mail server could not be reached' },
      manual: { label: 'Adjustment', reference: 'Changed by MX Probe' },
    },
  },

  // The commands are in lib/mcp-setup.ts, the same in each language.
  mcp: {
    title: 'MCP',
    note: 'Give email verification to your agent in one line',
    tabs: 'Setup by client',
    thenTell: 'Then tell the agent',
    firstPromptLabel: 'First prompt',
    firstPrompt:
      'Check hello@example.com with MX Probe. Tell me the action, the reason, and how many credits are left. Before you send email to a list, check each address and skip the ones with the action kill.',
    setup: {
      'claude-code': {
        label: 'Claude Code',
        blurb:
          'One line, and no key in it. Then type /mcp in Claude Code and choose mxprobe: your browser opens, and you allow the connection there.',
        commands: ['Add the server', 'Or as a plugin that runs on your machine, in Claude Code'],
      },
      connectors: {
        label: 'Claude.ai / Claude Desktop',
        blurb:
          'In Settings, open Connectors and add a custom connector with this address. Claude signs you in and asks you to allow the connection. There is nothing to paste.',
        commands: ['Address of the server'],
      },
      chatgpt: {
        label: 'ChatGPT',
        blurb:
          'On the web, with a paid plan: turn on Developer mode in Settings, then add this address as a custom MCP server with OAuth. ChatGPT signs you in. There is nothing to paste.',
        commands: ['Address of the server'],
      },
      config: {
        label: 'Cursor / config file',
        blurb:
          'Add this to the MCP configuration of the client, for example ~/.cursor/mcp.json. The client opens your browser, and you allow the connection.',
        commands: ['MCP configuration', 'If your client cannot sign in, send a key'],
      },
      codex: {
        label: 'Codex',
        blurb: 'Two lines in a terminal. The second one opens your browser.',
        commands: ['Add the server and sign in', 'Or with a key, in ~/.codex/config.toml'],
      },
      local: {
        label: 'On your machine',
        blurb:
          'The same tools also run on your machine. The DNS check is free there and needs no key; with a key they also ask the mail server. You need Node 20 or newer.',
        commands: [
          'Local MCP server, for example in Claude Code',
          'Free DNS check of a list from the command line, no key',
          'Mailbox check from the command line, with your key',
        ],
      },
    },
    afterKey:
      'Where a block shows {key}, put [an API key](/dashboard/keys). Make one key for each agent, so that you can revoke one alone. An app that signs in gets its own key.',
    afterDocs:
      'The hosted server is api.mxprobe.dev/mcp, with the same credits and limits as the API. The [MCP docs](/docs/mcp) list each tool, and [llms.txt](/llms.txt) has the API on one page for an agent.',
  },
};

export type AccountTexts = typeof account;
