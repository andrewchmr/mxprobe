// The text pages in German: about, contact, pricing and the cost calculator.
import type { Pages } from '../en/pages';
import { facts } from '../facts';

const { n, usd, usd2, FREE, PACK, PRICE, PER_1000 } = facts('de');

const about: Pages['about'] = {
  title: 'Über MX Probe',
  lead: 'Was es ist, warum es existiert und was es nicht tut.',
  description:
    'Was MX Probe ist, warum es existiert, wie die Abrechnung funktioniert und was Ihnen eine API zur E-Mail-Verifizierung nicht sagen kann.',
  sections: [
    {
      heading: 'Was das ist',
      body: [
        'MX Probe ist eine API zur E-Mail-Verifizierung. Sie senden eine Adresse und bekommen eine Anweisung: `send`, `hold` oder `kill`, mit der Begründung in einem Satz. Dahinter stehen zwei Schritte: eine Prüfung der Domain im DNS und eine Frage an den Mailserver der Domain nach dem Postfach. Verkauft wird MX Probe in vorausbezahlten Paketen: Ein Credit ist eine geprüfte Adresse, Credits verfallen nie, und es gibt kein Abo.',
        'Es ist für zwei Arten von Nutzern gebaut: für Entwickler, die eine klare Antwort und keinen Score wollen, und für KI-Agenten, die mit einem Aufruf einen Schlüssel bekommen, einen [MCP-Server](/docs/mcp) nutzen und das [OpenAPI-Dokument](https://mxprobe.dev/openapi.json) lesen können. Die Engine und das Kommandozeilen-Tool sind Open Source auf [GitHub](https://github.com/andrewchmr/mxprobe), unter der MIT-Lizenz.',
      ],
    },
    {
      heading: 'Warum es existiert',
      body: [
        'Ein Akquise-Agent des Autors hat ein paar Tausend Kaltakquise-Mails verschickt, und Hunderte davon kamen als Bounce zurück, manche erst Tage später. Ein Teil dieser Adressen lag auf Domains, die überhaupt keine E-Mails empfangen können: Das findet eine Prüfung von einer Sekunde. Der Rest waren Postfächer, die es nicht mehr gab.',
        'Die Prüfung, nachträglich auf dieselbe Liste angewendet, hätte etwa die Hälfte der Bounces verhindert, und sie hat jede Adresse freigegeben, die zugestellt wurde. Das ist die Regel des Produkts: Ein `kill` braucht einen Beweis. Wenn der Mailserver die Abfrage ablehnt, um einen späteren Versuch bittet oder jede Adresse akzeptiert, ist die Antwort `hold` und die Begründung, keine Vermutung.',
      ],
    },
    {
      heading: 'Wie die Abrechnung funktioniert',
      body: [
        `Die ersten ${FREE} Prüfungen sind kostenlos, ohne Karte. Danach kaufen Sie Pakete: ${PACK} Prüfungen für ${PRICE}. Alle Pakete landen in einem Guthaben, das jeder Schlüssel des Kontos nutzt. Eine Adresse mit Syntaxfehler kostet nichts, eine doppelte Adresse in einem Aufruf zählt einmal, und eine Prüfung, deren Mailserver nicht erreichbar war, wird erstattet. Das Guthaben endet bei null: Die API antwortet mit 402 und einem Link zum Nachkaufen, und es gibt nie eine Rechnung für Mehrverbrauch.`,
        'Alle Preise und Regeln stehen auf der [Preisseite](/pricing).',
      ],
    },
    {
      heading: 'Was es nicht ist',
      body: [
        'Es ist kein Dienst zur Listenbereinigung mit Datei-Upload: Sie rufen es aus Code, aus einer Shell oder aus einem Agenten auf. Es findet keine Adressen. Es markiert weder Spamfallen noch Personen, die sich beschweren. Es kann nicht sagen, ob ein bestimmtes Postfach auf einer Catch-all-Domain existiert, weil eine solche Domain jede Adresse akzeptiert; das kann kein Dienst allein vom Mailserver erfahren.',
        'Es sagt Ihnen auch nicht, ob Sie einer Person schreiben dürfen. Ein Postfach, das existiert, ist keine Erlaubnis.',
      ],
    },
  ],
};

const contact: Pages['contact'] = {
  title: 'Kontakt',
  lead: 'Eine Adresse für alles: hello@mxprobe.dev. Sie erreichen dort einen Menschen.',
  description:
    'So erreichen Sie MX Probe: hello@mxprobe.dev für Fragen, Erstattungen, Limits und Sicherheitsmeldungen sowie ein Formular für Feedback.',
  sections: [
    {
      heading: 'E-Mail',
      body: [
        'Schreiben Sie an [hello@mxprobe.dev](mailto:hello@mxprobe.dev). Ihre Nachricht erreicht einen Menschen, keine Warteschlange. Fragen vor dem Kauf, Erstattungen, ein falsches Verdict, ein höheres Rate-Limit und Rechnungen: Alles geht an dieselbe Stelle.',
        'Wenn ein Verdict falsch aussieht, schicken Sie die vollständige Antwort der API für diese Adresse und die Uhrzeit mit. Das Feld `reason` sagt, was der Mailserver geantwortet hat. Die Adressen werden nach 24 Stunden aus unserem Log gelöscht, schreiben Sie also möglichst am selben Tag.',
      ],
    },
    {
      heading: 'Bevor Sie schreiben',
      body: [
        'Wenn die API mit Fehlern antwortet, sehen Sie zuerst auf die [Statusseite](/status), oder lesen Sie dieselben Zahlen als JSON unter [api.mxprobe.dev/status](https://api.mxprobe.dev/status).',
        'Preise, Credits, Endpunkte und Limits stehen in der [Doku](/docs) und in einer einzigen Datei unter [llms-full.txt](https://mxprobe.dev/llms-full.txt), falls Sie alles einem Agenten geben möchten.',
      ],
    },
    {
      heading: 'Erstattungen',
      body: [
        'Nicht verbrauchte Credits aus einem Paket, das in den letzten 14 Tagen gekauft wurde, werden auf Anfrage erstattet. Senden Sie die Anfrage von der Adresse des Kontos an hello@mxprobe.dev.',
      ],
    },
    {
      heading: 'Sicherheit',
      body: [
        'Melden Sie eine Sicherheitslücke an hello@mxprobe.dev. Die maschinenlesbare Richtlinie steht unter [security.txt](https://mxprobe.dev/.well-known/security.txt). Bitte führen Sie keine Lasttests gegen die produktive API durch; fragen Sie vorher.',
      ],
    },
  ],
};

const pricing: Pages['pricing'] = {
  title: `Preise: ${PRICE} pro ${PACK} Prüfungen`,
  lead: `Vorausbezahlte Pakete. Ein Credit ist eine geprüfte Adresse. Die ersten ${FREE} Prüfungen sind kostenlos, und Credits verfallen nie.`,
  description: `Preise von MX Probe: ${FREE} Prüfungen kostenlos, danach ${PRICE} pro ${PACK} E-Mail-Verifizierungen (${PER_1000} pro ${n(1000)}). Eine Zahlung, kein Abo, Credits verfallen nie.`,
  sections: [
    {
      heading: 'Pakete',
      body: [
        `Ein Paket hat ${PACK} Prüfungen und kostet ${PRICE}. Der Preis pro Prüfung ist bei jeder Menge gleich, es gibt also keinen Grund, mehr zu kaufen, als Sie brauchen. Eine Zahlung umfasst 1 bis 100 Pakete. Alle Pakete landen in einem Guthaben, das jeder Schlüssel des Kontos nutzt. Es gibt kein Abo und kein monatliches Limit.`,
      ],
    },
    {
      heading: 'Was einzelne Posten kosten',
      body: [
        'Sie zahlen für eine Prüfung, nicht für eine Anfrage. Ein Aufruf mit 100 Adressen kostet 100 Credits.',
      ],
      table: {
        head: ['Posten', 'Credits'],
        rows: [
          ['Adresse mit gültiger Syntax: `send`, `hold` oder `kill`', '1'],
          ['Adresse mit Syntaxfehler', '0'],
          ['Dieselbe Adresse noch einmal in einem Aufruf', '0'],
          ['Adresse, deren Mailserver nicht erreichbar war', '1, in derselben Antwort erstattet'],
          ['Anfrage, die fehlschlägt (jeder Status außer 200)', '0'],
          ['DNS-Prüfung auf Ihrem eigenen Rechner, mit der CLI oder dem lokalen MCP-Server', '0'],
        ],
      },
    },
    {
      heading: 'Was kostenlos ist',
      body: [
        `Ihre ersten ${FREE} Prüfungen: einmal pro IP-Adresse in 30 Tagen und einmal pro Firmendomain, ohne Karte.`,
        'Die DNS-Prüfung im [Kommandozeilen-Tool](/docs/cli) und im [lokalen MCP-Server](/docs/mcp). Sie läuft auf Ihrem Rechner, braucht keinen Schlüssel und findet die Domains, die keine E-Mails empfangen können. Mit `--hosted` verbrauchen nur die Adressen Credits, die diese Prüfung bestehen.',
      ],
    },
    {
      heading: 'Rate-Limits',
      body: [
        `Jedes Konto hat 60 Prüfungen pro Minute. Ein Aufruf nimmt bis zu 100 Adressen an. Über dem Limit antwortet die API mit 429 und einem Header \`Retry-After\` und berechnet nichts. Bei diesem Tempo dauern ${PACK} Prüfungen knapp 3 Stunden. Schreiben Sie an [hello@mxprobe.dev](mailto:hello@mxprobe.dev), wenn Sie mehr brauchen.`,
      ],
    },
    {
      heading: 'Beispiele',
      body: [
        `Ein Registrierungsformular mit ${n(3000)} neuen Adressen im Monat: Ein Paket für ${PRICE} reicht mehr als 3 Monate.`,
        `Ein Akquise-Agent, der an jedem Arbeitstag 500 Adressen prüft, an 22 Tagen im Monat: ${n(11_000)} Credits oder ${usd2(9.9)} im Monat.`,
        `Eine alte Liste mit ${n(50_000)} Kontakten: 5 Pakete, ${usd(45)}, einmalig.`,
        'Der [Kostenrechner](/email-verification-cost-calculator) zeigt den Preis für Ihre eigene Menge bei sechs Diensten.',
      ],
    },
    {
      heading: 'Zahlung und Erstattung',
      body: [
        'Kaufen Sie ein Paket im [Dashboard](/dashboard/billing), mit `npx mxprobe buy` oder über den Zahlungslink, den die API ausgibt. Die Kartenzahlung läuft über Stripe, und die Credits landen auf dem Konto, sobald Stripe die Zahlung bestätigt, meist in Sekunden. Die Preise sind in US-Dollar.',
        'Ein Agent kann nicht bezahlen. Bei einem Guthaben von null antwortet die API mit 402 und einem Zahlungslink, und der Agent zeigt ihn seinem Betreiber.',
        'Nicht verbrauchte Credits aus einem Paket, das in den letzten 14 Tagen gekauft wurde, werden auf Anfrage an [hello@mxprobe.dev](mailto:hello@mxprobe.dev) erstattet. Verbrauchte Credits werden nicht erstattet. Die vollständigen Regeln stehen in den [Nutzungsbedingungen](/terms).',
      ],
    },
  ],
};

const calculator: Pages['calculator'] = {
  title: 'Kostenrechner für E-Mail-Verifizierung',
  lead: 'Geben Sie die Anzahl der Adressen ein und sehen Sie, was sechs Dienste kosten. Die Preise wurden am {date} auf der Seite jedes Dienstes gelesen. Wir entwickeln MX Probe, einen der sechs.',
  description: `Was die Verifizierung von ${n(1000)}, ${n(10_000)}, ${n(100_000)} oder Ihrer eigenen Anzahl von E-Mail-Adressen bei MX Probe, MillionVerifier, Bouncer, Emailable, Hunter und ZeroBounce kostet.`,
  sections: [
    {
      heading: 'So wird gerechnet',
      body: [
        `Für jeden Dienst haben wir die kleinste Menge, die Sie kaufen können, den Preis für ${n(10_000)} und den Preis für ${n(100_000)}. Für MillionVerifier und Emailable haben wir auch die Mengen bis 1 Million. Der Rechner deckt Ihre Anzahl mit diesen Mengen zum niedrigsten Preis ab. Deshalb kosten ${n(1000)} Prüfungen bei einem Dienst, dessen kleinstes Paket ${n(10_000)} hat, genauso viel wie ${n(10_000)}.`,
        `Die anderen Dienste verkaufen auch Mengen dazwischen. Bei manchen Zahlen steht in der Tabelle „bis zu“: Der tatsächliche Preis kann dort niedriger sein. Über ${n(100_000)} geben die meisten einen Rabatt. Öffnen Sie die Preisseite des Dienstes, bevor Sie sich entscheiden.`,
      ],
    },
    {
      heading: 'Was die Tabelle nicht zeigt',
      body: [
        'Was ein Ergebnis kostet, wenn es nicht sicher ist. MillionVerifier gibt den Credit für Catch-all- und unbekannte Ergebnisse standardmäßig zurück, und die anderen berechnen `unknown` nicht. MX Probe berechnet einen Credit für ein `hold` und erstattet nur bei einem Server, den es nicht erreichen konnte.',
        'Kostenlose Prüfungen jeden Monat: ZeroBounce und Hunter bieten welche an. Für wenige Adressen kann das reichen.',
        `MX Probe hat nicht bei jeder Menge den niedrigsten Preis. Ab etwa ${n(340_000)} Prüfungen kostet MillionVerifier weniger: 1 Million Prüfungen kosten dort ${usd(449)} und hier ${usd(900)}. Für ${n(1000)} Prüfungen oder weniger hat Bouncer ein Paket für ${usd(8)}.`,
        `Die Zeit. MX Probe hat ein Limit von 60 Prüfungen pro Minute: ${n(10_000)} Prüfungen dauern knapp 3 Stunden.`,
      ],
    },
    {
      heading: 'Mehr als den Preis vergleichen',
      body: [
        'Die Seite [Die besten APIs zur E-Mail-Verifizierung](/best-email-verification-api) vergleicht die sechs nach Limits, Statuswerten und MCP. Jeder Dienst hat auch eine eigene Seite: [ZeroBounce](/vs/zerobounce), [Hunter](/vs/hunter), [MillionVerifier](/vs/millionverifier), [Emailable](/vs/emailable) und [Bouncer](/vs/bouncer).',
      ],
    },
  ],
};

export const pages: Pages = {
  about,
  contact,
  pricing,
  calculator,
  rules: {
    mxprobe: `Pakete zu ${n(10_000)}. Credits verfallen nie.`,
    millionverifier: `Kleinstes Paket ${n(10_000)}. Credits verfallen nie.`,
    bouncer: 'Zahlung nach Bedarf. Credits verfallen nie.',
    emailable: 'Zahlung nach Bedarf. Credits verfallen nie.',
    hunter: 'Ein Tarif für 12 Monate, der sich verlängert; Credits gelten 12 Monate.',
    zerobounce: `Zahlung nach Bedarf. Kleinstes Paket ${n(2000)}.`,
  },
};
