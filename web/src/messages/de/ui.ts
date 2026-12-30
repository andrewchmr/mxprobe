// The words of the public pages in German. The rules for the marks are in en/ui.ts.
import type { Ui } from '../en/ui';
import { facts } from '../facts';

const { n, FREE, PACK, PRICE, PER_1000 } = facts('de');

export const ui: Ui = {
  meta: {
    title: 'MX Probe: E-Mail-Verifizierung für Agenten',
    description: `API zur E-Mail-Verifizierung für KI-Agenten und Entwickler. Ein Aufruf liefert send, hold oder kill für eine Adresse, mit Begründung. ${FREE} Prüfungen kostenlos, danach ${PRICE} pro ${PACK}. Credits verfallen nie.`,
  },
  nav: {
    docs: 'Doku',
    status: 'Status',
    pricing: 'Preise',
    reference: 'API-Referenz',
    dashboard: 'Dashboard',
    getKey: 'API-Schlüssel holen',
  },
  footer: {
    label: 'Website',
    product: 'Produkt',
    home: 'Startseite',
    useCases: 'Anwendungsfälle',
    allUseCases: 'Alle Anwendungsfälle',
    docs: 'Doku',
    compare: 'Vergleich',
    best: 'Beste Verifizierungs-APIs 2026',
    alternatives: 'Alternativen zu ZeroBounce',
    calculator: 'Kostenrechner',
    company: 'Unternehmen',
    about: 'Über MX Probe',
    contact: 'Kontakt',
    terms: 'Nutzungsbedingungen',
    privacy: 'Datenschutz',
    facts:
      'Die Abfrage verschickt nie eine Nachricht. Geprüfte Adressen werden nach 24 Stunden gelöscht. Die Engine und das Kommandozeilen-Tool sind Open Source (MIT).',
    notice:
      'Entwickelt von [@andrewchmr](https://x.com/andrewchmr). MX Probe steht in keiner Verbindung zu den E-Mail-Anbietern oder zu den Diensten, mit denen es verglichen wird.',
    operational: 'Alle Dienste sind online',
    degraded: 'Einige Dienste sind eingeschränkt',
    outage: 'Dienst ausgefallen',
  },
  landing: {
    title: 'E-Mail-Prüfung für Agenten.',
    subtitle: 'Send, hold oder kill.',
    lead: `API zur E-Mail-Verifizierung für KI-Agenten und Entwickler. Ein Aufruf sagt, ob eine Adresse E-Mails empfangen kann, und warum. ${FREE} Prüfungen sind kostenlos, danach ${PRICE} pro ${PACK}. Credits verfallen nie. Fehlgeschlagene Anfragen sind kostenlos.`,
    getKey: `Schlüssel holen, ${FREE} Prüfungen kostenlos`,
    readDocs: 'Doku lesen',
    points: [
      {
        title: 'Eine Anweisung, kein Score',
        text: 'Jede Adresse bekommt `send`, `hold` oder `kill` und einen Satz mit der Begründung. Ein `kill` braucht einen Beweis: Die Syntax ist falsch, es gibt keinen Mailserver, oder der Server sagt, dass das Postfach nicht existiert. Alle Regeln stehen in [der Doku](/docs/verdicts).',
      },
      {
        title: 'Credits, die Sie nicht bestrafen',
        text: 'Fehlgeschlagene Anfrage: kostenlos. Syntaxfehler: kostenlos. Doppelte Adresse in einem Aufruf: kostenlos. Mailserver nicht erreichbar: erstattet. Credits verfallen nie, und das Guthaben endet bei null, nie darunter.',
      },
      {
        title: 'Für Agenten gebaut',
        text: 'Ein gehosteter [MCP-Server](/docs/mcp), den Sie mit einer einzigen Adresse verbinden, ein Schlüssel mit einem Aufruf, ein OpenAPI-Dokument, ein [Kommandozeilen-Tool](/docs/cli) und ein Node-Client. Die Abfrage verschickt nie eine Nachricht. Die Engine ist [Open Source](https://github.com/andrewchmr/mxprobe).',
      },
    ],
    request: {
      title: 'Eine Anfrage, so wie Sie wollen',
      text: 'Dieselbe Prüfung aus einer Shell, aus Node, mit dem Kommandozeilen-Tool oder als Tool, das ein Agent über MCP aufruft. Dieselbe Antwort, derselbe Preis, egal wie Sie fragen.',
      tabs: 'Anfrage nach Client',
      cli: 'Kommandozeile',
      copy: 'Kopieren',
      copied: 'Kopiert',
      copyLabel: 'Anfrage kopieren',
      response: 'Antwort, auf jedem Weg gleich',
      keyTitle: `Schlüssel holen: ${FREE} Prüfungen kostenlos, ohne Karte`,
    },
    status: {
      title: 'Status',
      text: 'Die API und die Postfachabfrage werden jede Stunde geprüft. Die Seite zeigt den Verlauf von 90 Tagen.',
      more: 'Pro Prüfung, 90 Tage',
    },
    pricing: {
      title: 'Preise',
      text: 'Kaufen Sie ein Paket und verbrauchen Sie es in Ihrem Tempo. Alle Pakete landen in einem Guthaben. Eine Zahlung, kein Abo. Die Preise sind in US-Dollar.',
      after:
        'Rate-Limit: 60 Prüfungen pro Minute, bis zu 100 Adressen in einem Aufruf. Nicht verbrauchte Credits werden 14 Tage lang erstattet. [Alle Preise und Regeln](/pricing).',
    },
    faqTitle: 'Fragen',
  },
  packs: {
    pack: 'Paket',
    price: 'Preis',
    checks: 'Prüfungen',
    per: `Pro ${n(1000)} Prüfungen`,
    free: 'Kostenlos',
    freeNote: 'einmalig, ohne Karte',
    one: '1 Paket',
    many: '{n} Pakete',
  },
  faq: [
    {
      q: 'Was ist MX Probe?',
      a: `MX Probe ist eine API zur E-Mail-Verifizierung für KI-Agenten und Entwickler. Sie senden eine Adresse und bekommen eine Anweisung: send, hold oder kill, mit Begründung. MX Probe fragt den Mailserver der Domain, ob das Postfach existiert. Es verschickt nie eine Nachricht. ${FREE} Prüfungen sind kostenlos, danach ${PRICE} pro ${PACK}.`,
    },
    {
      q: 'Was bedeuten send, hold und kill?',
      a: '**send**: Der Mailserver hat das Postfach akzeptiert. **hold**: Die Antwort ist nicht sicher, zum Beispiel bei einer Catch-all-Domain, bei Greylisting oder wenn ein Server die Abfrage abgelehnt hat; senden Sie nur, wenn Sie eine Ausweichlösung haben. **kill**: Die Domain hat keinen Mailserver, oder der Server hat gesagt, dass das Postfach nicht existiert. Wenn ein Server nur die Abfrage ablehnt, wird daraus nie ein kill.',
    },
    {
      q: 'Was kostet eine Prüfung?',
      a: `Einen Credit für jede Adresse mit gültiger Syntax. Eine Adresse mit Syntaxfehler kostet nichts, eine doppelte Adresse im selben Aufruf zählt einmal, und eine Prüfung, deren Mailserver nicht erreichbar war, wird erstattet. Ein Paket hat ${PACK} Credits für ${PRICE}, das sind ${PER_1000} pro ${n(1000)}.`,
    },
    {
      q: 'Gibt es ein Abo?',
      a: 'Nein. Sie kaufen ein Paket, wenn Sie eines brauchen. Credits verfallen nie. Bei null antwortet die API mit 402 und einem Zahlungslink, und es gibt nie eine Rechnung für Mehrverbrauch.',
    },
    {
      q: 'Wie nutze ich MX Probe mit einem Agenten?',
      a: 'Verbinden Sie den gehosteten MCP-Server: `claude mcp add --transport http mxprobe https://api.mxprobe.dev/mcp`. Sie melden sich im Browser an und erlauben dort die Verbindung; einen Schlüssel müssen Sie nicht kopieren. Das geht auch in Claude.ai, ChatGPT, Cursor und Codex. Den Server gibt es auch als npm-Paket, das mit `npx mxprobe mcp` auf Ihrem Rechner läuft, und ein Agent kann sich mit einem Aufruf von `POST /v1/signup` selbst einen API-Schlüssel holen.',
    },
    {
      q: 'Kann ein Agent bezahlen?',
      a: 'Nein. Wenn die Credits verbraucht sind, bekommt der Agent einen Zahlungslink für seinen Betreiber. Ein Mensch öffnet den Link und zahlt per Karte bei Stripe, und die Credits landen auf dem Konto.',
    },
    {
      q: 'Verschickt die Prüfung eine E-Mail?',
      a: 'Nein. Die Abfrage öffnet eine Verbindung zum Mailserver, nennt den Empfänger, liest die Antwort und trennt die Verbindung, bevor eine Nachricht gesendet wird.',
    },
    {
      q: 'Was passiert mit den Adressen, die ich prüfe?',
      a: 'Sie stehen 24 Stunden lang für die Fehlersuche in einem Log und werden dann gelöscht. Sie gehen an kein anderes Unternehmen: Nur der Mailserver der Adresse sieht die Adresse.',
    },
    {
      q: 'Was kann mir MX Probe nicht sagen?',
      a: 'Eine Catch-all-Domain akzeptiert jede Adresse, deshalb kann dort keine Prüfung sagen, ob ein bestimmtes Postfach existiert. Manche Mailserver antworten nicht auf eine Abfrage. In diesen Fällen bekommen Sie hold und die Begründung, keine Vermutung.',
    },
    {
      q: 'Kann ich mein Geld zurückbekommen?',
      a: 'Ja. Nicht verbrauchte Credits aus einem Paket, das in den letzten 14 Tagen gekauft wurde, werden auf Anfrage erstattet. Schreiben Sie an hello@mxprobe.dev.',
    },
  ],
  status: {
    title: 'Status',
    description:
      'Aktueller Zustand der MX Probe API und der Postfachabfrage, jede Stunde geprüft, mit dem Verlauf von 90 Tagen.',
    reading: 'Status wird geladen…',
    states: {
      operational: 'Alle Systeme in Betrieb',
      degraded: 'Eingeschränkter Betrieb',
      outage: 'Ausfall',
      unknown: 'Status unbekannt',
    },
    checkNames: {
      api: { title: 'API', sub: 'Die API beantwortet eine Anfrage.' },
      smtp_probe: {
        title: 'Postfachabfrage',
        sub: 'Die Abfrage geht an einen echten Mailserver und bekommt eine eindeutige Antwort.',
      },
    },
    lastCheckAt: 'Letzte Prüfung: {when}.',
    noAnswer: 'Die API hat nicht geantwortet.',
    how: 'Der Zustand stammt aus einer Prüfung, die jede Stunde auf unserem Server läuft: Sie ruft die API auf und fragt einen Mailserver von Google nach einem Postfach. Dieselben Daten als JSON: [api.mxprobe.dev/status](https://api.mxprobe.dev/status).',
    daily: 'Erfolg pro Tag, letzte {n} Tage',
    noData: 'keine Daten',
    noNewData: 'keine neuen Daten',
    successIn: 'Erfolg in {n} Tagen',
    lastCheck: 'Letzte Prüfung',
    lastSuccess: 'Letzter Erfolg',
    never: 'nie',
    checks: 'Prüfungen',
    checksText:
      'Das neueste Ergebnis jeder Prüfung. Der Verlauf einer Prüfung beginnt an dem Tag, an dem diese Seite online ging; ein grauer Balken ist ein Tag ohne Daten.',
    check: 'Prüfung',
    days90: '90 Tage',
    newest: 'Neuestes Ergebnis',
    noCheck: 'Es ist noch keine Prüfung gelaufen.',
    promise: 'Was wir zusagen',
    promises: [
      'Die Zahlen auf dieser Seite zeigen, was die Prüfung gesehen hat. Eine fehlgeschlagene Prüfung zählt als Fehlschlag.',
      'Eine Anfrage, die fehlschlägt, kostet nichts.',
      'Eine Prüfung, deren Mailserver nicht erreichbar war, ergibt `hold`, und ihr Credit wird in derselben Antwort erstattet.',
      'Es gibt keine unterschriebene Verfügbarkeitsgarantie. Wenn Sie eine brauchen, schreiben Sie an [hello@mxprobe.dev](mailto:hello@mxprobe.dev).',
    ],
    incidents: 'Vorfälle',
    noIncidents: 'Keine verzeichnet.',
  },
  calculator: {
    addresses: 'Zu prüfende Adressen',
    range: 'Von {min} bis {max}.',
    sizes: 'Übliche Mengen',
    caption:
      '{n} Prüfungen, in US-Dollar. „Bis zu“: Der Dienst verkauft auch Mengen, die wir hier nicht haben, der tatsächliche Preis kann also niedriger sein.',
    service: 'Dienst',
    pay: 'Sie zahlen',
    per: `Pro ${n(1000)} verbraucht`,
    upTo: 'bis zu {price}',
  },
  useCases: {
    title: 'Was Sie mit E-Mail-Verifizierung machen können',
    lead: 'Acht Aufgaben für eine E-Mail-Prüfung, jede mit den Aufrufen, die sie braucht, den Kosten und den Grenzen, die Sie einplanen sollten.',
    description:
      'Anwendungsfälle für eine API zur E-Mail-Verifizierung: KI-Agenten, Kaltakquise, Registrierungsformulare, Listenbereinigung, CRM-Daten, Leadgenerierung, Newsletter und Importe, mit Aufrufen und Kosten.',
    free: `${FREE} Prüfungen kostenlos, ohne Karte.`,
    getKey: 'Kostenlosen Schlüssel holen',
    readDocs: 'Doku lesen',
    readMore: 'Mehr lesen',
    calls: 'Verwendete Aufrufe',
    reference: 'Vollständige API-Referenz',
    more: 'Weitere Anwendungsfälle',
    all: 'Alle Anwendungsfälle',
    tryTitle: 'Testen Sie es mit Ihren eigenen Adressen',
    tryText: `${FREE} Prüfungen kostenlos, ohne Karte. Credits verfallen nie, und fehlgeschlagene Anfragen kosten nichts.`,
  },
  feedback: {
    title: 'Feedback senden',
    message: 'Nachricht',
    placeholder: 'Wofür würden Sie hier bezahlen, oder was hat Sie abgehalten?',
    email: 'Ihre E-Mail-Adresse, wenn Sie eine Antwort möchten',
    send: 'Senden',
    sending: 'Wird gesendet…',
    done: 'Angekommen. Vielen Dank.',
    failed: 'Das hat nicht funktioniert. Schreiben Sie an hello@mxprobe.dev.',
  },
  copy: 'Kopieren',
  copied: 'Kopiert',
};
