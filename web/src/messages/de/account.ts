// The words of the sign-in, the consent page, the page after a payment and the dashboard in German.
import type { AccountTexts } from '../en/account';
import { facts } from '../facts';

const { FREE } = facts('de');

export const account: AccountTexts = {
  common: {
    loading: 'Wird geladen',
    copied: 'Kopiert',
    copyFailed: 'Kopieren nicht möglich. Markieren Sie den Text stattdessen.',
    copyWhat: 'Kopieren: {what}',
    copiedWhat: 'Kopiert: {what}',
    cancel: 'Abbrechen',
    neverUsed: 'Noch nie',
    neverExpires: 'Nie',
    noScript:
      'Diese Seite braucht JavaScript. Das Kommandozeilen-Tool kann dasselbe: `npx mxprobe --help`',
  },

  errors: {
    network:
      'Die API hat nicht geantwortet. Prüfen Sie Ihre Verbindung und die Statusseite und versuchen Sie es dann erneut.',
    invalid_email: 'Diese E-Mail-Adresse ist ungültig.',
    disposable_domain:
      'Verwenden Sie eine Adresse, die Sie behalten: Der Code wird dorthin geschickt.',
    undeliverable_email: 'Diese Adresse kann keine E-Mails empfangen.',
    rate_limited: 'Zu viele Anfragen. Warten Sie eine Minute und versuchen Sie es erneut.',
    too_many_signups:
      'Heute wurden aus Ihrem Netzwerk zu viele neue Konten erstellt. Versuchen Sie es morgen erneut.',
    mail_failed:
      'Der Code konnte nicht verschickt werden. Versuchen Sie es in einigen Minuten erneut oder schreiben Sie an hello@mxprobe.dev.',
    invalid_login_code:
      'Dieser Code ist falsch oder nicht mehr gültig. Ein Code funktioniert einmal, für 10 Minuten und 5 Versuche.',
    invalid_google_login:
      'Diese Anmeldung mit Google ist ungültig oder abgelaufen. Beginnen Sie von vorn.',
    google_failed:
      'Die Anmeldung mit Google hat nicht funktioniert. Versuchen Sie es erneut oder nutzen Sie einen Code per E-Mail.',
    google_denied: 'Die Anmeldung mit Google wurde abgebrochen.',
    google_unverified:
      'Google hat nicht bestätigt, dass diese Adresse Ihnen gehört. Melden Sie sich mit einem Code per E-Mail an.',
    google_expired: 'Die Anmeldung mit Google hat zu lange gedauert. Beginnen Sie von vorn.',
    invalid_session: 'Ihre Sitzung ist beendet. Melden Sie sich erneut an.',
    key_revoked: 'Dieser Schlüssel wurde widerrufen. Erstellen Sie im Dashboard einen neuen.',
    too_many_keys:
      'Dieses Konto hat 10 Schlüssel, und das ist das Limit. Widerrufen Sie zuerst einen.',
    unknown_key: 'Dieses Konto hat keinen solchen Schlüssel.',
    unconfirmed_key:
      'Für Ihre Adresse wurde ein API-Schlüssel erstellt, bevor Sie sich angemeldet haben. Behalten oder widerrufen Sie ihn zuerst.',
    payments_not_configured:
      'Zahlungen sind im Moment ausgeschaltet. Schreiben Sie an hello@mxprobe.dev.',
    unknown:
      'Etwas hat nicht funktioniert. Versuchen Sie es erneut oder schreiben Sie an hello@mxprobe.dev.',
  },

  login: {
    title: 'Bei MX Probe anmelden',
    google: 'Weiter mit Google',
    googleBusy: 'Google wird geöffnet…',
    googleBack: 'Sie werden angemeldet…',
    or: 'oder',
    email: 'E-Mail',
    emailPlaceholder: 'you@company.com',
    send: 'Code per E-Mail senden',
    sending: 'Wird gesendet…',
    agree: `Kein Passwort. Eine neue Adresse bekommt ein Konto mit ${FREE} kostenlosen Prüfungen, und eine Karte ist nicht nötig. Wenn Sie fortfahren, stimmen Sie den [Nutzungsbedingungen](/terms) und der [Datenschutzerklärung](/privacy) zu.`,
    connecting: 'Melden Sie sich an, um die App mit Ihrem Konto zu verbinden.',
    sent: 'Wir haben einen Code an {email} gesendet. Geben Sie ihn hier ein, in diesem Browser.',
    code: 'Achtstelliger Code',
    codeTitle: 'Die acht Ziffern aus der E-Mail',
    signIn: 'Anmelden',
    checking: 'Wird geprüft…',
    otherEmail: 'Andere E-Mail-Adresse verwenden',
    newCode: 'Neuen Code senden',
    newCodeWait: 'Neuer Code in einer Minute möglich',
  },

  consent: {
    title: '{app} verbinden',
    asks: 'Die App möchte mit dem Konto {email} E-Mail-Adressen prüfen.',
    sentToSite:
      'Der Zugriff wird an {to} gesendet. Fahren Sie nur fort, wenn Sie diese Adresse kennen.',
    sentToComputer:
      'Der Zugriff wird an ein Programm auf diesem Computer gesendet, unter {to}. Fahren Sie nur fort, wenn Sie diese Verbindung selbst gestartet haben.',
    sentToApp:
      'Der Zugriff wird an die App auf diesem Gerät gesendet, die Adressen mit {to} öffnet. Wir können nicht prüfen, welche App das ist. Fahren Sie nur fort, wenn Sie diese Verbindung selbst gestartet haben.',
    points: [
      'Die App kann Adressen prüfen, Ihr Guthaben sehen und einen Zahlungslink erstellen. Sie kann nicht bezahlen.',
      'Jede Prüfung verbraucht 1 Credit Ihres Kontos. Sie haben {credits} Credits.',
      'Die App bekommt einen eigenen API-Schlüssel. Sie sehen ihn unter [API-Schlüssel]({href}) mit dem Namen der App und können ihn jederzeit widerrufen.',
    ],
    allow: 'Zugriff erlauben',
    cancel: 'Abbrechen',
    otherAccount: 'Anderes Konto verwenden',
    opening: 'Zurück zur App…',
    done: 'Sie können diesen Tab schließen, wenn sich die App nicht öffnet.',
    reading: 'Anfrage wird gelesen…',
    noRequestTitle: 'Keine App bittet um Zugriff',
    noRequest:
      'Starten Sie die Verbindung in Ihrem MCP-Client. Er öffnet diese Seite mit einer Anfrage. Eine Anfrage gilt 15 Minuten.',
    unknownTitle: 'Diese App ist nicht registriert',
    unknown:
      'Wir kennen die App in diesem Link nicht. Es wurde nichts erlaubt. Entfernen Sie die Verbindung in Ihrem MCP-Client und fügen Sie sie neu hinzu.',
    addressTitle: 'Diese Rücksprungadresse ist nicht registriert',
    address:
      'Die App möchte die Antwort an eine Adresse bekommen, die sie nicht registriert hat. Es wurde nichts erlaubt. Entfernen Sie die Verbindung in Ihrem MCP-Client und fügen Sie sie neu hinzu.',
    invalidTitle: 'Die Anfrage der App ist fehlerhaft',
    invalid:
      '{app} hat eine Anfrage gesendet, die wir nicht annehmen können. Es wurde nichts erlaubt.',
    goBack: 'Zurück zu {to}',
    fullTitle: 'Dieses Konto hat 10 Schlüssel',
    full: 'Das ist das Limit. Widerrufen Sie einen und starten Sie die Verbindung dann erneut.',
    manageKeys: 'API-Schlüssel öffnen',
    failedTitle: 'Das hat nicht funktioniert',
    howItWorks: 'So funktioniert die Verbindung',
  },

  paid: {
    title: 'Zahlung eingegangen',
    text: 'Die Credits landen auf Ihrem Konto, sobald Stripe die Zahlung bestätigt, meist innerhalb weniger Sekunden. Ein Beleg ist per E-Mail unterwegs.',
    checkTitle: 'Guthaben prüfen',
    check:
      'Öffnen Sie das [Dashboard](/dashboard/billing), führen Sie `npx mxprobe balance` aus oder rufen Sie `GET /v1/balance` auf. Ein Agent, der auf die Credits wartet, kann sofort mit demselben Schlüssel weitermachen.',
    late: 'Wenn sich das Guthaben nach fünf Minuten nicht geändert hat, antworten Sie auf den Beleg oder schreiben Sie an [hello@mxprobe.dev](mailto:hello@mxprobe.dev) und nennen Sie die Uhrzeit der Zahlung.',
  },

  nav: {
    home: 'Start',
    usage: 'Nutzung',
    keys: 'API-Schlüssel',
    mcp: 'MCP',
    billing: 'Abrechnung',
    docs: 'Dokumentation',
  },
  menu: {
    label: 'Kontomenü',
    account: 'Konto',
    theme: 'Farbschema',
    light: 'Hell',
    dark: 'Dunkel',
    system: 'System',
    language: 'Sprache',
    signOut: 'Abmelden',
  },
  unconfirmed:
    'Für Ihre Adresse wurde ein API-Schlüssel erstellt, bevor Sie sich hier angemeldet haben. [Behalten oder widerrufen Sie ihn](/dashboard/keys), bevor Sie Credits kaufen.',

  home: {
    balance: 'Guthaben',
    credits: 'Credits',
    rateLimit: 'Rate-Limit',
    perMinute: 'Prüfungen pro Minute',
    last30: 'Letzte 30 Tage',
    requests: 'Anfragen, {credits} Credits',
    firstTitle: 'Ihre erste Anfrage',
    noKey:
      'Sie haben noch keinen API-Schlüssel. Erstellen Sie einen und führen Sie dann diesen Befehl aus.',
    haveKeys: 'Setzen Sie einen Ihrer API-Schlüssel in diesen Befehl ein. Aktive Schlüssel: {n}.',
    command: 'curl-Befehl',
    createKey: 'Schlüssel erstellen',
    manageKeys: 'Schlüssel verwalten',
    quickstart: 'Schnellstart',
    creditsTitle: 'Credits',
    creditsText:
      'Ein Credit ist eine geprüfte Adresse. Eine Prüfung, deren Mailserver nicht erreichbar war, wird erstattet. Credits verfallen nie.',
    linkUsage: 'Anfragen und Credits pro Tag',
    linkBilling: 'Credits kaufen, Zahlungen und Credit-Verlauf',
    linkStatus: 'Öffentlicher Status der API und der Abfrage',
  },

  usage: {
    title: 'Nutzung',
    note: 'Letzte {n} Tage, UTC',
    requests: 'Anfragen',
    credits: 'Credits',
    unitRequests: 'Anfragen',
    unitCredits: 'Credits',
    perDay: '{unit} pro Tag',
    byAction: 'Nach Aktion',
    noChecks: 'Keine Prüfungen in diesem Zeitraum.',
    days: 'Tage',
    daysText:
      'Die geprüften Adressen stehen nicht hier: Sie werden nach 24 Stunden gelöscht. Nur die Anzahl bleibt.',
    noRequests:
      'Keine Anfragen in diesem Zeitraum. Der Schnellstart in der Doku zeigt die erste Anfrage.',
    day: 'Tag',
    checks: 'Prüfungen',
  },

  keys: {
    title: 'API-Schlüssel',
    create: 'Schlüssel erstellen',
    newTitle: 'Ihr neuer Schlüssel',
    newText: 'Kopieren Sie ihn jetzt. Er wird nur einmal angezeigt, gespeichert wird nur ein Hash.',
    key: 'Schlüssel',
    done: 'Fertig',
    createTitle: 'API-Schlüssel erstellen',
    createText:
      'Senden Sie ihn als `Authorization: Bearer`. Alle Schlüssel verbrauchen dieselben Credits.',
    name: 'Name',
    namePlaceholder: 'Zum Beispiel laptop oder prod',
    revoked: 'Schlüssel wurde widerrufen',
    kept: 'Schlüssel wurde behalten',
    yoursTitle: 'Ist das Ihr Schlüssel?',
    yoursText:
      'Der Schlüssel {prefix} wurde am {date} bei einer Registrierung über die API erstellt, bevor diese Adresse bestätigt war. Wenn Sie oder Ihr Agent ihn erstellt haben, behalten Sie ihn. Wenn nicht, hat eine andere Person Ihre Adresse benutzt: Widerrufen Sie den Schlüssel. Credits können Sie kaufen, sobald Sie sich entschieden haben.',
    keep: 'Schlüssel behalten',
    revokeThe: 'Schlüssel widerrufen',
    emptyTitle: 'Noch keine API-Schlüssel',
    emptyText:
      'Erstellen Sie einen, um Anfragen zu senden, oder verbinden Sie eine App auf der Seite MCP.',
    status: 'Status',
    secret: 'Geheimer Schlüssel',
    created: 'Erstellt',
    lastUsed: 'Zuletzt benutzt',
    unnamed: 'Ohne Namen',
    waits: 'Wartet auf Sie',
    active: 'Aktiv',
    actionsFor: 'Aktionen für {name}',
    revoke: 'Schlüssel widerrufen',
    revokeTitle: 'Diesen Schlüssel widerrufen?',
    revokeText:
      'Jedes Programm, das {name} benutzt, funktioniert sofort nicht mehr. Sie können das nicht rückgängig machen. Ihre Credits bleiben erhalten.',
    foot: 'Eine App, die Sie über MCP verbinden, hat hier einen eigenen Schlüssel mit dem Namen der App. Wie Sie Claude, ChatGPT, Cursor oder einen anderen Client verbinden, steht unter [MCP](/dashboard/mcp). Sie können {max} Schlüssel haben, zum Beispiel einen für jeden Agenten.',
  },

  billing: {
    title: 'Abrechnung',
    credits: 'Credits',
    buyTitle: 'Credits kaufen',
    buyText:
      '{checks} Prüfungen für {price}, eine Zahlung, kein Abo. Credits verfallen nie, und alle Pakete landen in einem Guthaben. Kartenzahlung über Stripe.',
    one: '1 Paket',
    many: '{n} Pakete',
    amount: '{n} Credits',
    buy: 'Kaufen',
    opening: 'Wird geöffnet…',
    off: 'Zahlungen sind im Moment ausgeschaltet. Schreiben Sie an hello@mxprobe.dev.',
    payments: 'Zahlungen',
    paymentsText:
      'Nach jeder Zahlung geht eine Bestätigung an {email}. Fragen und Erstattungen: hello@mxprobe.dev.',
    noPayments: 'Noch keine Zahlungen.',
    date: 'Datum',
    amountHead: 'Betrag',
    creditsHead: 'Credits',
    status: 'Status',
    paid: 'Bezahlt',
    history: 'Credit-Verlauf',
    historyText:
      'Was dem Guthaben hinzugefügt wurde. Was die Prüfungen verbraucht haben, steht auf der Seite Nutzung.',
    nothing: 'Noch nichts.',
    kind: 'Art',
    reference: 'Referenz',
    expires: 'Verfällt',
    kinds: {
      signup: { label: 'Kostenlos', reference: 'Kostenlose Prüfungen eines neuen Kontos' },
      purchase: { label: 'Kauf', reference: 'Kartenzahlung' },
      refund: { label: 'Erstattung', reference: 'Der Mailserver war nicht erreichbar' },
      manual: { label: 'Korrektur', reference: 'Von MX Probe geändert' },
    },
  },

  mcp: {
    title: 'MCP',
    note: 'Geben Sie Ihrem Agenten die E-Mail-Verifizierung in einer Zeile',
    tabs: 'Einrichtung nach Client',
    thenTell: 'Dann sagen Sie dem Agenten',
    firstPromptLabel: 'Erster Prompt',
    firstPrompt:
      'Prüfe hello@example.com mit MX Probe. Nenne mir die Aktion, die Begründung und wie viele Credits noch übrig sind. Bevor du E-Mails an eine Liste sendest, prüfe jede Adresse und überspringe die mit der Aktion kill.',
    setup: {
      'claude-code': {
        label: 'Claude Code',
        blurb:
          'Eine Zeile, und kein Schlüssel darin. Geben Sie dann in Claude Code /mcp ein und wählen Sie mxprobe: Ihr Browser öffnet sich, und dort erlauben Sie die Verbindung.',
        commands: [
          'Server hinzufügen',
          'Oder als Plugin, das auf Ihrem Rechner läuft, in Claude Code',
        ],
      },
      connectors: {
        label: 'Claude.ai / Claude Desktop',
        blurb:
          'Öffnen Sie in den Einstellungen den Bereich Connectors und fügen Sie einen benutzerdefinierten Connector mit dieser Adresse hinzu. Claude meldet Sie an und bittet Sie, die Verbindung zu erlauben. Einzufügen gibt es sonst nichts.',
        commands: ['Adresse des Servers'],
      },
      chatgpt: {
        label: 'ChatGPT',
        blurb:
          'Im Web, mit einem bezahlten Plan: Schalten Sie in den Einstellungen den Entwicklermodus ein und fügen Sie dann diese Adresse als eigenen MCP-Server mit OAuth hinzu. ChatGPT meldet Sie an. Einzufügen gibt es sonst nichts.',
        commands: ['Adresse des Servers'],
      },
      config: {
        label: 'Cursor / Konfigurationsdatei',
        blurb:
          'Fügen Sie dies in die MCP-Konfiguration des Clients ein, zum Beispiel in ~/.cursor/mcp.json. Der Client öffnet Ihren Browser, und Sie erlauben die Verbindung.',
        commands: [
          'MCP-Konfiguration',
          'Wenn sich Ihr Client nicht anmelden kann, senden Sie einen Schlüssel',
        ],
      },
      codex: {
        label: 'Codex',
        blurb: 'Zwei Zeilen in einem Terminal. Die zweite öffnet Ihren Browser.',
        commands: [
          'Server hinzufügen und anmelden',
          'Oder mit einem Schlüssel, in ~/.codex/config.toml',
        ],
      },
      local: {
        label: 'Auf Ihrem Rechner',
        blurb:
          'Den Server gibt es auch als npm-Paket, das auf Ihrem Rechner läuft. Die DNS-Prüfung ist dort kostenlos und braucht keinen Schlüssel; mit einem Schlüssel fragt er auch den Mailserver. Er braucht Node 20 oder neuer.',
        commands: [
          'Lokaler MCP-Server, zum Beispiel in Claude Code',
          'Kostenlose DNS-Prüfung einer Liste über die Kommandozeile, ohne Schlüssel',
          'Postfachprüfung über die Kommandozeile, mit Ihrem Schlüssel',
        ],
      },
    },
    afterKey:
      'Wo ein Block {key} zeigt, setzen Sie [einen API-Schlüssel](/dashboard/keys) ein. Erstellen Sie für jeden Agenten einen eigenen Schlüssel, damit Sie ihn einzeln widerrufen können. Eine App, die sich anmeldet, bekommt ihren eigenen Schlüssel.',
    afterDocs:
      'Der gehostete Server ist api.mxprobe.dev/mcp, mit denselben Credits und Limits wie die API. Die [MCP-Doku](/docs/mcp) nennt jedes Tool, und [llms.txt](/llms.txt) beschreibt die API für einen Agenten auf einer Seite.',
  },
};
