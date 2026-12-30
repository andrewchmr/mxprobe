// The use case pages in German. The rules are in en/use-cases.ts.
import type { UseCaseSlug, UseCaseText } from '@/lib/use-cases';
import { facts } from '../facts';

const { n, usd, PACK, PRICE } = facts('de');
const DEAL = `${PRICE} für ${PACK} Prüfungen`;

export const useCases: Record<UseCaseSlug, UseCaseText> = {
  'ai-agents': {
    title: 'E-Mail-Prüfung für KI-Agenten',
    short:
      'Geben Sie einem Agenten ein Tool, das send, hold oder kill sagt, bevor er an eine Adresse schreibt.',
    lead: 'Ein Agent, der E-Mails verschickt, braucht eine klare Anweisung, keinen Score. Ein Tool-Aufruf liefert send, hold oder kill, mit Begründung.',
    description:
      'Geben Sie einem KI-Agenten ein Tool zur E-Mail-Verifizierung: ein MCP-Server, ein Schlüssel per API und eine Antwort für jede Adresse: send, hold oder kill.',
    sections: [
      {
        heading: 'Das Problem',
        body: [
          'Agenten finden Adressen auf Webseiten, bilden sie aus einem Namen und einer Domain oder nehmen sie aus einer alten Datei. Viele davon existieren nicht. Die Bounces kommen später, wenn der Agent schon weitergemacht hat, und sie schaden der Reputation Ihrer Domain.',
        ],
      },
      {
        heading: 'So funktioniert es',
        body: [
          'Verbinden Sie den gehosteten MCP-Server. Sie melden sich im Browser an und erlauben dort die Verbindung, und der Agent hat vier Tools: `verify_email`, `verify_batch`, `balance` und `buy_credits`.',
          '```text\nclaude mcp add --transport http mxprobe https://api.mxprobe.dev/mcp\n```',
          'Geben Sie dem Agenten dann eine Regel: Vor jedem Senden die Adresse prüfen. `send` heißt: los. `hold` heißt: mich fragen oder einen anderen Kanal nutzen. `kill` heißt: nie an diese Adresse schreiben. Der [Leitfaden für Agenten](/docs/agents) hat den Text zum Einfügen.',
        ],
      },
      {
        heading: 'Der Schlüssel und die Zahlung',
        body: [
          'Die Verbindung verbraucht die Credits Ihres Kontos, und Sie können sie jederzeit im Dashboard beenden. Ein Agent ohne Browser kann sich selbst einen Schlüssel holen: `POST /v1/signup` mit Ihrer Adresse liefert einen Schlüssel, und Sie bekommen ihn auch per E-Mail. Der Agent kann nicht bezahlen. Wenn die Credits verbraucht sind, enthält die Antwort einen Zahlungslink, und der Agent zeigt ihn Ihnen.',
          `Eine Postfachprüfung kostet 1 Credit, ${DEAL}. Derselbe Server [läuft auch auf Ihrem Rechner](/docs/mcp), mit \`npx mxprobe mcp\`. Dort ist die DNS-Prüfung kostenlos und braucht keinen Schlüssel, und sie findet die Domains, die keine E-Mails empfangen können.`,
        ],
      },
    ],
  },
  'cold-outreach': {
    title: 'Weniger Bounces bei der Kaltakquise',
    short:
      'Prüfen Sie jede Adresse vor der ersten Nachricht, damit Bounces Ihrer Domain nicht schaden.',
    lead: 'E-Mail-Anbieter beobachten, wie viele Ihrer Nachrichten als Bounce zurückkommen. Prüfen Sie jede Adresse vor der ersten Nachricht und entfernen Sie die, die keine E-Mails empfangen können.',
    description: `Prüfen Sie Adressen für die Kaltakquise per E-Mail, bevor Sie senden. MX Probe findet Domains ohne Mailserver und Postfächer, die nicht existieren, für ${PRICE} pro ${PACK} Prüfungen.`,
    sections: [
      {
        heading: 'Das Problem',
        body: [
          'Für diese Aufgabe wurde MX Probe gemacht. Ein Akquise-Agent des Autors hat ein paar Tausend Kaltakquise-Mails verschickt, und Hunderte kamen als Bounce zurück, manche erst Tage später. Die Prüfung, nachträglich auf dieselbe Liste angewendet, hätte etwa die Hälfte der Bounces verhindert, und sie hat jede Adresse freigegeben, die zugestellt wurde.',
          'Die andere Hälfte ist die ehrliche Grenze: Manche Server akzeptieren jede Adresse und schicken den Bounce später. Für diese bekommen Sie `hold`.',
        ],
      },
      {
        heading: 'So funktioniert es',
        body: [
          'Senden Sie bis zu 100 Adressen in einem Aufruf an `POST /v1/verify`. Nehmen Sie die Adressen mit `send` in die Sequenz auf und lassen Sie die mit `kill` weg.',
          'Seien Sie bei `hold` vorsichtig: Senden Sie in kleinen Gruppen, beobachten Sie die Bounces und hören Sie auf, wenn welche kommen. Das Feld `checks.catch_all` sagt Ihnen, ob die Domain jede Adresse akzeptiert, und `reason` sagt, was der Server geantwortet hat.',
        ],
      },
      {
        heading: 'Was es kostet',
        body: [
          `Ein Credit für jede Adresse: ${DEAL}. Eine Sequenz mit ${n(2000)} neuen Kontakten im Monat verbraucht ein Paket in fünf Monaten. Credits verfallen nie.`,
          'Eine Prüfung sagt Ihnen nicht, ob Sie einer Person schreiben dürfen. Das hängt vom Recht des Landes ab und davon, wie Sie die Adresse bekommen haben.',
        ],
      },
    ],
  },
  'signup-forms': {
    title: 'Adressen bei der Registrierung prüfen',
    short: 'Finden Sie einen Tippfehler in der Domain, solange die Person noch auf der Seite ist.',
    lead: 'Wer eine falsche Adresse eintippt, bekommt Ihre Bestätigungsmail nie. Prüfen Sie die Adresse beim Absenden des Formulars, solange die Person sie noch korrigieren kann.',
    description:
      'E-Mail-Adressen im Registrierungsformular prüfen: falsche Domains und fehlende Postfächer finden, bevor Sie das Konto erstellen. Ein Aufruf von Ihrem Server.',
    sections: [
      {
        heading: 'So funktioniert es',
        body: [
          'Rufen Sie `POST /v1/verify` mit einer Adresse von Ihrem Server aus auf, wenn das Formular eingeht. Rufen Sie es nie aus dem Browser auf: Der Schlüssel wäre für alle sichtbar.',
          'Bei `kill` zeigen Sie das Feld noch einmal mit einer kurzen Meldung, zum Beispiel „Diese Adresse kann keine E-Mails empfangen. Ist sie richtig?“. Bei `send` und `hold` machen Sie weiter.',
        ],
      },
      {
        heading: 'Regeln, damit echte Menschen durchkommen',
        body: [
          'Lehnen Sie ein `hold` nicht ab. Viele Firmendomains akzeptieren jede Adresse, und manche Server bitten einen unbekannten Absender, später wiederzukommen. Hinter jeder dieser Adressen kann ein echter Mensch stehen.',
          'Setzen Sie ein Zeitlimit für den Aufruf und akzeptieren Sie die Adresse, wenn die Antwort zu spät kommt oder die API ausfällt. Ein Formular darf nicht von einem anderen Dienst abhängen.',
          'Behalten Sie Ihre Bestätigungsmail bei. Die Prüfung sagt, dass das Postfach existiert; sie sagt nicht, dass es dieser Person gehört.',
        ],
      },
      {
        heading: 'Kosten und Limits',
        body: [
          `Ein Credit für jede Adresse: ${DEAL}. Eine Adresse mit Syntaxfehler ist kostenlos. Ein Konto hat 60 Prüfungen pro Minute, bis zu 100 auf einmal. Schreiben Sie uns, wenn Ihr Formular mehr bekommt.`,
        ],
      },
    ],
  },
  'list-cleaning': {
    title: 'Eine alte E-Mail-Liste bereinigen',
    short: 'Finden Sie die toten Adressen in einer alten Liste, bevor Sie sie wieder benutzen.',
    lead: 'Menschen wechseln den Job, und Firmen schließen. Prüfen Sie eine alte Liste einmal, bevor Sie an sie senden, und entfernen Sie, was tot ist.',
    description: `Eine alte E-Mail-Liste über die Kommandozeile oder per API bereinigen: tote Domains kostenlos entfernen, dann die Postfächer für ${PRICE} pro ${PACK} prüfen.`,
    sections: [
      {
        heading: 'So funktioniert es',
        body: [
          'Beginnen Sie mit dem kostenlosen Schritt. Das Kommandozeilen-Tool prüft jede Domain im DNS, auf Ihrem Rechner und ohne Schlüssel, und findet die Domains, die keine E-Mails empfangen können.',
          '```text\nnpx mxprobe check --file list.txt\n```',
          'Prüfen Sie dann die übrigen Postfächer: Senden Sie Gruppen von 100 Adressen an `POST /v1/verify`. Die [Seite zu Batch-Prüfungen](/docs/batch) hat eine Schleife zum Kopieren. Bei einer Liste mit bis zu 100 Adressen macht `--hosted` beide Schritte in einem Befehl, und die toten Domains verbrauchen keine Credits.',
        ],
      },
      {
        heading: 'Wie lange es dauert',
        body: [
          `Ein Konto hat 60 Prüfungen pro Minute. ${n(1000)} Adressen dauern etwa 17 Minuten, ${n(10_000)} knapp 3 Stunden und ${n(100_000)} etwa 28 Stunden. Wenn Sie eine Antwort 429 bekommen, warten Sie die Zeit in \`retry_after_seconds\` ab und senden Sie dieselbe Gruppe noch einmal: Ein abgelehnter Aufruf kostet nichts.`,
          'Es gibt keinen Datei-Upload. Wenn Sie eine einzige, sehr große Datei haben und das Ergebnis in einer Stunde brauchen, ist [ein anderer Dienst](/best-email-verification-api) die bessere Wahl.',
        ],
      },
      {
        heading: 'Was es kostet',
        body: [
          `Eine Liste mit ${n(50_000)} Adressen sind 5 Pakete: ${usd(45)}, einmalig. Steht dieselbe Adresse zweimal in einem Aufruf, zählt sie einmal. War ein Server nicht erreichbar, wird der Credit erstattet.`,
        ],
      },
    ],
  },
  'crm-data': {
    title: 'Die Adressen in Ihrem CRM aktuell halten',
    short:
      'Prüfen Sie Kontakte nach einem Zeitplan und markieren Sie die Personen, die das Unternehmen verlassen haben.',
    lead: 'Ein Kontakt, der letztes Jahr richtig war, kann heute tot sein. Prüfen Sie jede Woche einen Teil Ihres CRM und markieren Sie, was sich geändert hat.',
    description:
      'CRM-Kontakte regelmäßig mit einer API zur E-Mail-Verifizierung prüfen und die Postfächer markieren, die nicht mehr existieren.',
    sections: [
      {
        heading: 'So funktioniert es',
        body: [
          'Lassen Sie jede Woche ein Skript laufen. Nehmen Sie die Kontakte, die Sie in den letzten 6 Monaten nicht geprüft haben, senden Sie sie in Gruppen von 100 an `POST /v1/verify` und speichern Sie `action`, `reason` und das Datum beim Kontakt.',
          'Wenn ein Kontakt von `send` zu `kill` wechselt, hat die Person das Unternehmen wahrscheinlich verlassen. Das ist ein Signal für die Person, die den Kunden betreut, nicht nur für das Mail-Tool.',
        ],
      },
      {
        heading: 'Was Sie speichern sollten',
        body: [
          'Speichern Sie die `action` und das Datum. Löschen Sie einen Kontakt nicht wegen eines `kill`: Die Person gibt es noch, nur das Postfach nicht. Prüfen Sie ein `hold` nach einigen Tagen noch einmal, denn ein Server, der um Geduld gebeten hat, kann später eine Antwort geben.',
        ],
      },
      {
        heading: 'Was es kostet',
        body: [
          `${n(20_000)} Kontakte, zweimal im Jahr geprüft, sind ${n(40_000)} Prüfungen: 4 Pakete, ${usd(36)} im Jahr. ${DEAL}, und Credits verfallen nie.`,
        ],
      },
    ],
  },
  'lead-generation': {
    title: 'Erratene Adressen bestätigen',
    short:
      'Sie kennen den Namen und die Firma. Finden Sie heraus, welche Form der Adresse existiert.',
    lead: 'Sie kennen den Namen und die Domain, aber nicht die Form der Adresse. Prüfen Sie die üblichen Formen und nehmen Sie die, die der Mailserver akzeptiert.',
    description:
      'Erratene geschäftliche E-Mail-Adressen prüfen: Senden Sie die üblichen Namensmuster in einem Aufruf und behalten Sie die Adresse, die der Mailserver akzeptiert.',
    sections: [
      {
        heading: 'So funktioniert es',
        body: [
          'Bilden Sie die üblichen Formen: `anna.smith@`, `asmith@`, `anna@` und so weiter. Senden Sie sie in einem Aufruf. Wenn eine `send` ist und die anderen `kill` sind, haben Sie die Adresse.',
          'Wenn alle `hold` sind und `checks.catch_all` den Wert `true` hat, akzeptiert die Domain jede Adresse, und keine Prüfung kann Ihnen sagen, welche Form richtig ist. Senden Sie nicht an alle. Nutzen Sie einen anderen Kanal.',
        ],
      },
      {
        heading: 'Was es kostet',
        body: [
          `Jede Form ist eine Prüfung. 6 Formen für ${n(1000)} Personen sind ${n(6000)} Credits: weniger als ein Paket, ${DEAL}. Wenn die Domain keinen Mailserver hat, findet das die kostenlose DNS-Prüfung des Kommandozeilen-Tools, bevor Sie einen Credit verbrauchen.`,
        ],
      },
      {
        heading: 'Regeln',
        body: [
          'Die Adresse einer Person gehört in vielen Ländern zu den personenbezogenen Daten, auch wenn Sie sie erraten haben. Haben Sie einen Grund, sie zu nutzen, sagen Sie der Person, woher Sie sie haben, und hören Sie auf, wenn sie darum bittet.',
        ],
      },
    ],
  },
  newsletters: {
    title: 'Eine Newsletter-Liste vor einem großen Versand prüfen',
    short:
      'Entfernen Sie die toten Adressen vor einem großen Versand und bezahlen Sie Ihr Mail-Tool für weniger Kontakte.',
    lead: 'Die meisten Mail-Tools rechnen nach Kontakten ab, und sie beobachten Ihre Bounce-Rate. Entfernen Sie die toten Adressen vor einem großen Versand.',
    description:
      'Newsletter-Abonnenten vor einem großen Versand prüfen: tote Postfächer entfernen, die Bounce-Rate schützen und für weniger Kontakte bezahlen.',
    sections: [
      {
        heading: 'So funktioniert es',
        body: [
          'Exportieren Sie die Abonnenten, die seit einigen Monaten keine Nachricht geöffnet haben. Bei ihnen ist ein totes Postfach wahrscheinlich. Prüfen Sie sie in Gruppen von 100 und entfernen Sie die Adressen mit `kill` aus der Liste.',
          'Behalten Sie die Adressen mit `hold`, wenn die Person ihre Adresse beim Abonnieren bestätigt hat. Eine bestätigte Adresse auf einer Catch-all-Domain ist echt.',
        ],
      },
      {
        heading: 'Vor dem Import in ein neues Tool',
        body: [
          'Ein neues Mail-Tool sieht sich Ihre ersten Sendungen genau an. Prüfen Sie die Liste vor dem Import, damit der erste Versand wenige Bounces hat.',
        ],
      },
      {
        heading: 'Was es kostet',
        body: [
          `${DEAL}. Eine Liste mit ${n(25_000)} braucht 3 Pakete, ${usd(27)}, und ${n(5000)} Prüfungen bleiben übrig.`,
        ],
      },
    ],
  },
  'import-checks': {
    title: 'Dateien prüfen, die Ihre Kunden importieren',
    short:
      'Ihre Kunden importieren Kontakte in Ihr Produkt. Zeigen Sie ihnen zuerst die fehlerhaften Zeilen.',
    lead: 'Ihre Kunden importieren Kontakte in Ihr Produkt, und Ihre Domain verschickt die E-Mails. Zeigen Sie ihnen die fehlerhaften Zeilen, bevor der Import endet.',
    description:
      'Importierte Kontakte im eigenen Produkt prüfen: Rufen Sie die API zur E-Mail-Verifizierung für jede Datei auf und zeigen Sie die Zeilen, die keine E-Mails empfangen können.',
    sections: [
      {
        heading: 'So funktioniert es',
        body: [
          'Wenn ein Kunde eine Datei hochlädt, senden Sie die Adressen aus einem Hintergrundjob in Gruppen von 100 an `POST /v1/verify`. Zeigen Sie die Zeilen mit `kill` zusammen mit `reason`: Das ist ein Satz, den ein Mensch lesen kann.',
          'Die kostenlose DNS-Prüfung gibt es auch als Bibliothek: `mxprobe-core` läuft ohne Schlüssel in Ihrem eigenen Node-Prozess und findet tote Domains, bevor Sie einen Credit verbrauchen.',
        ],
      },
      {
        heading: 'Ein Schlüssel für jeden Teil Ihres Produkts',
        body: [
          'Ein Konto hat bis zu 10 Schlüssel, und alle nutzen ein Guthaben. Erstellen Sie einen Schlüssel für die Produktion und einen für Tests, dann können Sie den einen widerrufen, ohne den anderen zu stoppen. Die [Seite Nutzung](/dashboard/usage) zeigt die Prüfungen pro Tag.',
        ],
      },
      {
        heading: 'Limits',
        body: [
          'Das Limit von 60 Prüfungen pro Minute gilt für das Konto, nicht für einen Schlüssel. Wenn Ihre Kunden große Dateien importieren, stellen Sie die Aufrufe in eine Warteschlange und richten Sie sich nach `retry_after_seconds`. Schreiben Sie uns, wenn Sie mehr brauchen.',
        ],
      },
    ],
  },
};
