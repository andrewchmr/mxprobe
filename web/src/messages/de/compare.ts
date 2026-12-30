// The comparison pages in German. The rules for editing are in en/compare.ts.
import type { CompareText } from '@/lib/compare';
import { facts } from '../facts';

const { n, usd, FREE, PRICE, PACK } = facts('de');

export const compare: CompareText = {
  services: {
    zerobounce: {
      bestFor: 'Markierung von Spamfallen und Tools für die Zustellbarkeit',
      expire:
        '2 Jahre nach dem letzten Kauf, für Kunden, die sich nach dem 1. Juni 2026 registriert haben ([Bedingungen](https://www.zerobounce.net/terms-of-use))',
      free: '100 im Monat, mit einer Firmendomain',
      catchAll: 'ein eigener Status; ein zusätzlicher Schritt kann einen Teil davon klären',
      notSure: '`unknown` wird nicht berechnet',
      mcp: '[ja, gehostet](https://www.zerobounce.net/mcp)',
      key: 'im Dashboard',
      limits: `[${n(80_000)} Anfragen in 10 Sekunden](https://www.zerobounce.net/docs/api-dashboard/api-rate-limits)`,
      batch: '100 Adressen in einem Batch-Aufruf; Dateien mit der Datei-API',
      retention: 'nicht länger als 30 Tage',
      strengths: [
        'ZeroBounce markiert bekannte Spamfallen und Personen, die sich beschweren, mit eigenen Statuswerten. MX Probe tut das nicht.',
        'ZeroBounce hat Tools rund um die Zustellung: Inbox-Placement-Tests, E-Mail-Warmup und die Überwachung von Blocklisten und DMARC.',
        'Sie können im Dashboard eine Datei hochladen.',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch-all`, `unknown`', '`hold`'],
        ['`spamtrap`, `abuse`, `do_not_mail`', 'keine Entsprechung: MX Probe kennt diese nicht'],
      ],
      priceNote:
        'Auf der Preisseite von ZeroBounce steht auch, dass Credits nie verfallen. Die Regel für neue Kunden steht in den Bedingungen, deshalb richtet sich die Tabelle nach den Bedingungen.',
    },
    hunter: {
      bestFor: 'Adressen an einem Ort finden und prüfen',
      expire: '12 Monate ([Data Platform](https://hunter.io/data-platform))',
      free: '50 Credits im Monat, bis zu 100 Verifizierungen',
      catchAll: 'ein eigener Status, `accept_all`',
      notSure: '`unknown` wird nicht berechnet',
      mcp: '[ja, gehostet](https://hunter.io/api-documentation/v2)',
      key: 'im Dashboard; weitere Schlüssel per API mit einem vorhandenen Schlüssel',
      limits: '[10 pro Sekunde, 300 pro Minute](https://hunter.io/api-documentation/v2)',
      batch: `1 Adresse in einem Aufruf; bis zu ${n(100_000)} im Bulk-Tool`,
      retention:
        '15 Monate für bezahlte Bulk-Ergebnisse; andere Regeln für andere Daten ([Datenschutzerklärung](https://hunter.io/privacy-policy))',
      strengths: [
        'Hunter prüft Adressen nicht nur, sondern findet sie auch, und zeigt die öffentlichen Seiten, auf denen es eine Adresse gesehen hat.',
        'Hunter hat E-Mail-Sequenzen, Integrationen mit CRMs, eine Browser-Erweiterung und ein Add-on für Google Sheets.',
        'Hunter hat ein Bulk-Tool mit Upload.',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`accept_all`, `unknown`', '`hold`'],
        ['`webmail`', '`send`, `hold` oder `kill`: MX Probe fragt auch diese Server'],
        [
          '`disposable`',
          'keine Entsprechung: MX Probe markiert solche Adressen bei einer Prüfung nicht',
        ],
      ],
      priceNote:
        'Die Preise von Hunter gelten für einen Tarif der Data Platform, der nur Credits für Verifizierungen enthält. Er wird einmal für 12 Monate bezahlt und verlängert sich, bis Sie kündigen; laut Hunter gibt es keinen Tarif mit Zahlung nach Bedarf.',
      summary:
        'Hunter prüft Adressen nicht nur, sondern findet sie auch, und zeigt die öffentlichen Seiten, auf denen es eine Adresse gesehen hat. Es hat E-Mail-Sequenzen, Integrationen mit CRMs, eine Browser-Erweiterung und ein Add-on für Google Sheets. Es hat ein Bulk-Tool mit Upload.',
    },
    millionverifier: {
      bestFor: 'große Dateien zu einem niedrigen Preis',
      expire: 'nie',
      free: '100, einmalig',
      catchAll: 'ein eigener Status; der Credit wird standardmäßig zurückgegeben',
      notSure: 'der Credit für `unknown` wird standardmäßig zurückgegeben',
      mcp: 'nicht gefunden',
      key: 'im Dashboard',
      limits:
        '[160 Anfragen pro Sekunde](https://help.millionverifier.com/email-verification-api/real-time-api)',
      batch: 'Dateien mit bis zu 1 Million Adressen',
      retention: '30 Tage für hochgeladene Dateien',
      strengths: [
        `Wenn Sie mehr als etwa ${n(330_000)} Adressen prüfen, kostet MillionVerifier weniger: ${n(500_000)} Prüfungen kosten dort ${usd(299)} und hier ${usd(450)}, und 1 Million kostet dort ${usd(449)} und hier ${usd(900)}.`,
        'MillionVerifier gibt den Credit für Catch-all- und unbekannte Ergebnisse standardmäßig zurück. MX Probe berechnet ein `hold` und erstattet nur bei einem Server, den es nicht erreichen konnte.',
        'Sie können eine Datei mit bis zu 1 Million Adressen hochladen, und die API ist viel schneller.',
        'MillionVerifier hat mehr als 40 Integrationen und eine tägliche Prüfung neuer Kontakte in Mailchimp, HubSpot und ActiveCampaign.',
      ],
      map: [
        ['`ok`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch_all`, `unknown`, `error`', '`hold`'],
        [
          '`disposable`',
          'keine Entsprechung: MX Probe markiert solche Adressen bei einer Prüfung nicht',
        ],
      ],
      priceNote:
        'Wenn ein großer Teil Ihrer Liste auf Catch-all-Domains liegt, ist der tatsächliche Preis von MillionVerifier durch die zurückgegebenen Credits niedriger als in der Tabelle.',
      summary: `Wenn Sie mehr als etwa ${n(330_000)} Adressen prüfen, kostet MillionVerifier weniger als MX Probe: 1 Million Prüfungen kosten dort ${usd(449)} und hier ${usd(900)}. Es gibt den Credit für Catch-all- und unbekannte Ergebnisse standardmäßig zurück. Sie können eine Datei mit bis zu 1 Million Adressen hochladen. Es hat mehr als 40 Integrationen und eine tägliche Prüfung neuer Kontakte in Mailchimp, HubSpot und ActiveCampaign.`,
    },
    emailable: {
      bestFor: 'Teams mit vielen Integrationen',
      expire: 'nie',
      free: '250, einmalig',
      catchAll: 'in `risky`, mit dem Feld `accept_all`',
      notSure: 'der Credit für `unknown` wird zurückgegeben',
      mcp: 'nicht gefunden; es gibt eine CLI und einen Skill für Coding-Agenten',
      key: 'im Dashboard',
      limits: '[25 Anfragen pro Sekunde](https://emailable.com/docs/api/rate-limits/)',
      batch: `${n(50_000)} Adressen in einem API-Batch`,
      retention: 'nicht länger als 30 Tage; Sie können eine kürzere Zeit einstellen',
      strengths: [
        'Emailable hat Berichte zum Inbox-Placement und eine Überwachung von Blocklisten.',
        'Sie können im Dashboard eine Datei hochladen, und es gibt viele Integrationen.',
        'Emailable gibt am Anfang mehr kostenlose Prüfungen: 250.',
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`, `unknown`', '`hold`'],
      ],
      priceNote: `Die Preisseite von Emailable zeigt die lokale Währung. Die Dollarpreise für ${n(10_000)} und ${n(100_000)} stammen von der [eigenen Vergleichsseite](https://emailable.com/compare/bouncer/) des Dienstes.`,
      summary:
        'Emailable hat Berichte zum Inbox-Placement und eine Überwachung von Blocklisten. Sie können im Dashboard eine Datei hochladen, und es gibt viele Integrationen. Am Anfang gibt es mehr kostenlose Prüfungen: 250.',
    },
    bouncer: {
      bestFor: 'Daten in der EU und Risiko-Scores',
      expire: 'nie',
      free: '100, einmalig',
      catchAll: 'in `risky`, mit dem Feld `domain.acceptAll`',
      notSure: '`unknown` wird nicht berechnet',
      mcp: '[ja, gehostet](https://www.usebouncer.com/email-verification-mcp-server/)',
      key: 'im Dashboard',
      limits: `[${n(1000)} Anfragen pro Minute](https://docs.usebouncer.com/api-reference/real-time/verify-email)`,
      batch: `${n(100_000)} Adressen in einem Batch`,
      retention: 'bis zu 60 Tage, danach anonymisiert',
      strengths: [
        'Der Toxicity-Check von Bouncer bewertet Adressen, die in einem Datenleck waren, die in vielen Listen stehen oder die Spamfallen sein können.',
        'Bouncer verarbeitet und speichert die Daten in der EU ([DPA](https://www.usebouncer.com/dpa/)).',
        `Sie können ein kleines Paket kaufen: ${n(1000)} für ${usd(8)}.`,
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`, `unknown`', '`hold`'],
      ],
      priceNote:
        'Bouncer verkauft seine Tools für die Zustellbarkeit getrennt von den Credits für die Verifizierung.',
      summary: `Der Toxicity-Check von Bouncer bewertet Adressen, die in einem Datenleck waren, die in vielen Listen stehen oder die Spamfallen sein können. Bouncer verarbeitet und speichert die Daten in der EU ([DPA](https://www.usebouncer.com/dpa/)). Sie können ein kleines Paket kaufen: ${n(1000)} für ${usd(8)}.`,
    },
  },

  words: {
    checks: '{n} Prüfungen',
    sizeFor: '{n} für {price}',
    never: 'nie',
    mcpOurs: 'ja, gehostet und auf Ihrem Rechner',
    notSureOurs:
      'ein `hold` kostet 1 Credit; bei einem nicht erreichbaren Server wird er erstattet',
    catchAllOurs: '`hold`, 1 Credit',
    service: 'Dienst',
    bestFor: 'Am besten für',
    expire: 'Credits verfallen',
    mcp: 'MCP-Server',
    catchAll: 'Catch-all-Domain',
    notSure: 'Keine sichere Antwort',
    bestForOurs: 'Agenten und kleine, klare Integrationen',
    moreAbout: 'Mehr: [MX Probe vs. {name}]({href}).',
  },

  versus: {
    short: 'vs. {name}',
    title: 'MX Probe vs. {name}',
    lead: 'Zwei APIs zur E-Mail-Verifizierung im Vergleich. Die Angaben zu {name} stammen von den eigenen Seiten des Dienstes, gelesen am {date}. Wir entwickeln MX Probe, prüfen Sie also selbst, was Ihnen wichtig ist.',
    description: `MX Probe und {name} im Vergleich: Preis für ${n(10_000)} und ${n(100_000)} Prüfungen, Verfall der Credits, Catch-all- und unbekannte Ergebnisse, Rate-Limits, MCP und was {name} besser macht.`,
    same: {
      heading: 'Was gleich ist',
      body: 'Beide prüfen die Syntax, die Domain und das Postfach, und beide fragen den Mailserver, ohne eine Nachricht zu senden. Beide haben eine HTTP-API mit einem Schlüssel und ein Dashboard mit der Nutzung und dem Guthaben. Keiner von beiden kann allein aus der Antwort des Mailservers sicher sagen, ob ein bestimmtes Postfach auf einer Catch-all-Domain existiert.',
    },
    different: {
      heading: 'Was anders ist',
      answer: ['Antwort', '`send`, `hold` oder `kill` und die Begründung in einem Satz'],
      catchAll: ['Catch-all-Domain', '`hold`, mit `catch_all: true`'],
      notSure: 'Keine sichere Antwort',
      key: ['API-Schlüssel', 'im Dashboard oder mit einem Aufruf von `POST /v1/signup`'],
      mcp: ['MCP-Server', '[ja, gehostet](/docs/mcp), und auf Ihrem Rechner mit `npx mxprobe mcp`'],
      limits: ['Rate-Limit', '60 Prüfungen pro Minute für ein Konto'],
      batch: ['Größe eines Aufrufs', '100 Adressen; kein Datei-Upload'],
      retention: ['Speicherdauer der geprüften Adressen', '24 Stunden'],
      freeCheck: [
        'Kostenlose Prüfung der Domain, ohne Schlüssel',
        'ja, mit der Open-Source-CLI',
        'nicht gefunden',
      ],
    },
    prices: {
      heading: 'Preise',
      smallest: 'Kleinster Kauf',
      free: ['Kostenlos', `${FREE}, einmalig`],
      expire: 'Credits verfallen',
      after:
        'Der [Kostenrechner](/email-verification-cost-calculator) zeigt den Preis für Ihre eigene Menge.',
    },
    better: 'Wann {name} die bessere Wahl ist',
    moving: {
      heading: 'Der Umstieg',
      body: 'Die API hat einen Aufruf: `POST /v1/verify` mit `{"emails": [...]}` und `Authorization: Bearer <key>`. Das Ergebnis jeder Adresse hat `action`, `verdict`, `reason` und `checks`. So entsprechen die Ergebnisse von {name} denen von MX Probe:',
      after: `Jedes neue Konto hat ${FREE} kostenlose Prüfungen, ohne Karte. Das reicht, um dieselben Adressen durch beide Dienste laufen zu lassen und die Antworten zu vergleichen, bevor Sie umsteigen. Der [Schnellstart](/docs) zeigt die erste Anfrage.`,
    },
  },

  best: {
    title: 'Die besten APIs zur E-Mail-Verifizierung 2026',
    lead: 'Sechs Dienste im Vergleich: Preis, unsichere Ergebnisse, Limits und MCP. Wir entwickeln MX Probe, und es steht hier für eine Aufgabe an erster Stelle: Prüfungen aus einem Agenten oder aus Code zu einem niedrigen Preis. Die Angaben wurden am {date} gelesen.',
    description: `Die besten APIs zur E-Mail-Verifizierung 2026: MX Probe, MillionVerifier, Bouncer, Emailable, Hunter und ZeroBounce im Vergleich, mit Preisen pro ${n(10_000)} und ${n(100_000)} Prüfungen, Verfall der Credits, Catch-all-Ergebnissen und MCP.`,
    list: {
      heading: 'Die kurze Liste',
      after:
        'Die Preise sind Listenpreise für einen einzelnen Kauf dieser Menge, in US-Dollar, ohne Rabatte. Der Preis von Hunter gilt für einen Tarif von 12 Monaten, der sich verlängert.',
    },
    choose: {
      heading: 'So wählen Sie aus',
      body: [
        'Prüfen Sie Adressen einzeln, aus Code oder aus einem Agenten? Dann sind eine klare Antwort, ein niedriger Mindestkauf und ein MCP-Server wichtiger als eine Upload-Seite. MX Probe, Bouncer, Hunter und ZeroBounce haben einen gehosteten MCP-Server.',
        `Bereinigen Sie eine große Datei und sonst nichts? Nehmen Sie einen Dienst mit Upload. MillionVerifier nimmt eine Datei mit bis zu 1 Million Adressen an und gibt den Credit für Catch-all- und unbekannte Ergebnisse zurück. Ab etwa ${n(340_000)} Prüfungen hat es auch den niedrigsten Preis der sechs. MX Probe hat keinen Upload, und bei 60 Prüfungen pro Minute dauert eine Liste mit ${n(100_000)} etwas mehr als einen Tag.`,
        'Machen Ihnen Spamfallen und Personen, die sich beschweren, Sorgen? ZeroBounce hat dafür einen Status, und Bouncer hat einen Score. Kein Dienst findet sie alle.',
        'Haben Sie die Adressen noch nicht? Hunter findet und prüft sie an einem Ort.',
      ],
    },
    uncertain: {
      heading: 'Was Sie zahlen, wenn die Antwort nicht sicher ist',
      body: [
        'In jeder Liste gibt es Adressen ohne sichere Antwort: Die Domain akzeptiert alles, oder der Server spricht nicht mit der Abfrage. Vergleichen Sie diese Regel, nicht nur den Listenpreis.',
      ],
    },
    limits: {
      heading: 'Was kein Dienst kann',
      body: [
        'Eine API stellt dem Mailserver dieselbe Frage wie ein Absender. Manche Server antworten bei jeder Adresse mit Ja, manche weigern sich, mit einem unbekannten Computer zu sprechen, und manche bitten um einen späteren Versuch. In diesen Fällen ist eine ehrliche Antwort „nicht sicher“. Sehen Sie sich an, wie ein Dienst diese Antwort nennt und was sie kostet.',
        'Ein Postfach, das existiert, ist auch keine Erlaubnis, an dieses Postfach zu schreiben. Prüfen Sie die Regeln für das Land der Person.',
      ],
    },
  },

  alternatives: {
    title: 'Alternativen zu ZeroBounce 2026',
    lead: 'Fünf Dienste, die die Aufgabe von ZeroBounce übernehmen können, und wann Sie dabei bleiben sollten. Wir entwickeln MX Probe, einen der fünf. Die Angaben wurden am {date} gelesen.',
    description: `Fünf Alternativen zu ZeroBounce 2026: MX Probe, MillionVerifier, Bouncer, Emailable und Hunter, mit Preisen für ${n(10_000)} und ${n(100_000)} Prüfungen, Verfall der Credits und wann ZeroBounce die bessere Wahl ist.`,
    prices: {
      heading: 'Die Preise',
      body: `ZeroBounce kostet {p10} für ${n(10_000)} Prüfungen und {p100} für ${n(100_000)}. Alle fünf Alternativen kosten bei ${n(10_000)} Prüfungen weniger, und vier der fünf kosten bei ${n(100_000)} weniger.`,
    },
    ours: `Ein Aufruf liefert \`send\`, \`hold\` oder \`kill\` mit der Begründung, ein Agent muss also keinen Score deuten. ${PACK} Prüfungen kosten ${PRICE}, der niedrigste Listenpreis der sechs bei dieser Menge, und Credits verfallen nie. MX Probe hat keinen Datei-Upload und markiert keine Spamfallen, und das Limit liegt bei 60 Prüfungen pro Minute.`,
    stay: {
      heading: 'Wann Sie bei ZeroBounce bleiben sollten',
      body: 'Bleiben Sie, wenn Sie die Statuswerte für Spamfallen und Beschwerden, die Inbox-Tests oder das Warmup nutzen. Diese Teile ersetzt ein günstigerer Prüfdienst nicht. Die Seite [MX Probe vs. ZeroBounce](/vs/zerobounce) hat die vollständige Tabelle und zeigt, wie die Statuswerte hier heißen.',
    },
  },
};
