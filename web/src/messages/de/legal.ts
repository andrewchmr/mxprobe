// The terms and the privacy policy in German. Same clauses, same order as en/legal.ts.
import type { Legal } from '../en/legal';

const terms: Legal['terms'] = {
  title: 'Nutzungsbedingungen',
  description: 'Die Bedingungen für die Nutzung der API und der Website von MX Probe.',
  intro:
    'Zuletzt aktualisiert: {date}. Bewusst in einfachen Worten. Wenn eine Zeile unklar ist, schreiben Sie an hello@mxprobe.dev.',
  sections: [
    {
      heading: '1. Was der Dienst ist',
      blocks: [
        'MX Probe („der Dienst“, „wir“) ist eine HTTP-API, die prüft, ob eine E-Mail-Adresse E-Mails empfangen kann. Sie liest die DNS-Einträge der Domain und fragt den Mailserver der Domain nach dem Postfach. Sie sendet nie eine Nachricht an die Adresse. Der Dienst wird von dem Verkäufer betrieben, der auf Ihrem Beleg genannt ist. Das Kommandozeilen-Tool, der lokale MCP-Server und die Engine sind Open Source unter der MIT-Lizenz, und für sie gilt diese Lizenz.',
      ],
    },
    {
      heading: '2. Ihr Konto und Ihre Schlüssel',
      blocks: [
        [
          'Sie melden sich mit einer E-Mail-Adresse oder mit einem Google-Konto an. Sie sind für jede Anfrage verantwortlich, die mit einem Schlüssel Ihres Kontos gestellt wird, auch wenn ein Agent oder eine verbundene App sie stellt.',
          'Halten Sie Schlüssel geheim. Widerrufen Sie einen Schlüssel im Dashboard, sobald Sie vermuten, dass er offengelegt wurde; Sie können sofort einen neuen erstellen.',
          'Wenn Sie einer App erlauben, sich mit Ihrem Konto zu verbinden, bekommt sie einen eigenen Schlüssel und verbraucht Ihre Credits. Sie können diesen Schlüssel jederzeit im Dashboard widerrufen.',
          'Eine Person oder ein Unternehmen pro Konto. Erstellen Sie keine weiteren Konten, um mehr kostenlose Prüfungen zu bekommen.',
        ],
      ],
    },
    {
      heading: '3. Credits und Zahlung',
      blocks: [
        [
          'Credits werden im Voraus bezahlt. Ein Credit ist eine geprüfte Adresse. Eine Adresse mit Syntaxfehler kostet nichts, eine doppelte Adresse in einem Aufruf zählt einmal, eine Prüfung, deren Mailserver nicht erreichbar war, wird erstattet, und eine fehlgeschlagene Anfrage kostet nichts. Die aktuelle Tabelle steht auf [der Seite zu Credits](/docs/credits).',
          'Credits verfallen nicht. Das Guthaben fällt nie unter null.',
          'Die Zahlung erfolgt per Karte über Stripe. Die Preise sind in US-Dollar angegeben.',
          'Erstattungen: Nicht verbrauchte Credits aus einem Paket, das in den letzten 14 Tagen gekauft wurde, werden auf Anfrage erstattet. Verbrauchte Credits werden nicht erstattet. Wird der Dienst eingestellt, werden nicht verbrauchte bezahlte Credits anteilig erstattet.',
        ],
      ],
    },
    {
      heading: '4. Zulässige Nutzung',
      blocks: [
        'Sie dürfen Adressen prüfen, für deren Nutzung Sie einen rechtmäßigen Grund haben. Sie dürfen nicht:',
        [
          'den Dienst nutzen, um wahllos Adressen von Personen zu finden oder zu sammeln oder um Spam, Betrug oder Belästigung vorzubereiten.',
          'rohen Zugang zur API weiterverkaufen oder einen Dienst betreiben, dessen Hauptfunktion es ist, die API zu spiegeln. Die Nutzung der API in Ihrem eigenen Produkt ist erlaubt.',
          'versuchen, die Rate-Limits zu umgehen, oder den Dienst oder die Mailserver stören, die er fragt.',
          'den Dienst nutzen, wo dies für Sie rechtswidrig wäre.',
        ],
        'Wir können einen Schlüssel oder ein Konto sperren, das gegen diese Regeln verstößt, mit Erstattung nicht verbrauchter bezahlter Credits, sofern der Verstoß nicht vorsätzlich war.',
      ],
    },
    {
      heading: '5. Die Ergebnisse',
      blocks: [
        'Ein Ergebnis sagt, was der Mailserver in diesem Moment geantwortet hat. Es ist keine Zusage, dass eine Nachricht ankommt, und es ist keine Erlaubnis, der Person zu schreiben. Sie entscheiden, was Sie mit einem Ergebnis tun, und Sie sind für die Adressen verantwortlich, die Sie an die API senden, einschließlich der Rechte der Personen, denen sie gehören.',
      ],
    },
    {
      heading: '6. Verfügbarkeit und Änderungen',
      blocks: [
        [
          'Der aktuelle Zustand steht auf der [Statusseite](/status). Es gibt keine Verfügbarkeitsgarantie, es sei denn, Sie haben eine unterschriebene Vereinbarung.',
          'Endpunkte und Preise können sich ändern. Preiserhöhungen und entfernte Endpunkte werden mindestens 30 Tage im Voraus per E-Mail angekündigt. Bereits gekaufte Credits behalten ihren Wert in Credits.',
          'Wir können den Dienst mit einer Frist von 60 Tagen und einer anteiligen Erstattung nicht verbrauchter bezahlter Credits einstellen.',
        ],
      ],
    },
    {
      heading: '7. Haftung',
      blocks: [
        'Der Dienst wird so bereitgestellt, wie er ist. Soweit gesetzlich zulässig, haften wir nicht für mittelbare Schäden, entgangenen Gewinn oder Datenverlust, und unsere Gesamthaftung für jeden Anspruch ist auf den Betrag begrenzt, den Sie uns in den 12 Monaten vor dem Anspruch gezahlt haben. Nichts hierin beschränkt die Haftung für Vorsatz oder grobe Fahrlässigkeit oder in Fällen, in denen das Gesetz keine Beschränkung zulässt.',
      ],
    },
    {
      heading: '8. Sonstiges',
      blocks: [
        [
          'Datenschutz: siehe die [Datenschutzerklärung](/privacy).',
          'Diese Bedingungen unterliegen dem Recht des Landes des Verkäufers, der auf Ihrem Beleg genannt ist; zuständig sind dessen Gerichte, sofern das Verbraucherrecht Ihres Landes nichts anderes bestimmt.',
          'Wenn wir diese Bedingungen ändern, ändert sich das Datum oben, und Kunden mit bezahlten Credits erhalten eine E-Mail. Die weitere Nutzung nach 14 Tagen bedeutet, dass Sie die Änderung annehmen.',
        ],
      ],
    },
  ],
};

const privacy: Legal['privacy'] = {
  title: 'Datenschutzerklärung',
  description:
    'Was MX Probe über Sie und über die von Ihnen geprüften Adressen speichert, warum und wie lange.',
  intro:
    'Zuletzt aktualisiert: {date}. Verantwortlicher ist der Verkäufer, der auf Ihrem Beleg genannt ist; Kontakt: hello@mxprobe.dev.',
  sections: [
    {
      heading: 'Was wir speichern',
      blocks: [
        {
          head: ['Daten', 'Zweck', 'Speicherdauer'],
          rows: [
            [
              'Die Adressen, die Sie prüfen, und ihre Ergebnisse',
              'Fehlersuche und Fragen zu einem Ergebnis',
              '24 Stunden, danach gelöscht',
            ],
            [
              'Ihre E-Mail-Adresse',
              'Anmeldecodes, Ihr Schlüssel, Hinweise zu Ihren Credits und zum Dienst',
              'Solange das Konto besteht',
            ],
            [
              'Die IP-Adresse, mit der das Konto erstellt wurde',
              'Die kostenlosen Prüfungen gibt es einmal pro IP-Adresse in 30 Tagen',
              'Solange das Konto besteht',
            ],
            [
              'API-Schlüssel als Hash, mit den ersten Zeichen und dem Namen; bei einer verbundenen App der Name der App',
              'Authentifizierung und die Liste im Dashboard',
              'Solange das Konto besteht',
            ],
            [
              'Apps, die sich beim MCP-Server registrieren: der Name und die Rücksprungadressen, die die App angibt',
              'Um die App zu verbinden und Ihnen ihren Namen zu zeigen',
              '90 Tage, wenn niemand die App erlaubt; länger, wenn jemand sie erlaubt',
            ],
            [
              'Prüfungen pro Tag: die Anzahl der Anfragen und Ergebnisse, ohne die Adressen',
              'Die Seite Nutzung',
              'Solange das Konto besteht',
            ],
            [
              'Credits: kostenlose Prüfungen, Käufe, Erstattungen, mit der Stripe-Referenz und dem Betrag',
              'Ihr Guthaben und sein Verlauf, Kaufnachweis',
              'Solange das Konto besteht, und länger, wo das Buchhaltungsrecht es verlangt',
            ],
            [
              'Anmeldecodes als Hash, mit der Adresse und der IP-Adresse, die den Code angefordert haben',
              'Anmeldung, Schutz vor Missbrauch',
              '24 Stunden',
            ],
            [
              'Eine Anmeldung mit Google: Ihre E-Mail-Adresse, bis die Anmeldung abgeschlossen ist',
              'Anmeldung',
              'Nicht länger als 20 Minuten',
            ],
            [
              'Sitzungen: ein Hash des Sitzungstokens und die IP-Adresse',
              'Damit Sie angemeldet bleiben',
              'Bis Sie sich abmelden, höchstens 30 Tage',
            ],
            [
              'Feedback, das Sie senden: die Nachricht, Ihre Adresse, wenn Sie sie angeben, die IP-Adresse',
              'Um es zu lesen und zu beantworten',
              'Bis Sie uns bitten, es zu löschen',
            ],
            [
              'Server-Logs mit IP-Adresse, User-Agent und Anfragepfad',
              'Sicherheit und Fehlersuche',
              '30 Tage',
            ],
          ],
        },
        'Wir verkaufen keine Daten, und wir nutzen die Adressen, die Sie prüfen, für nichts anderes als die Prüfung. Die Server-Logs enthalten nicht den Body einer Anfrage, also enthalten sie keine geprüfte Adresse und keinen Schlüssel.',
      ],
    },
    {
      heading: 'Die Adressen, die Sie prüfen',
      blocks: [
        'Für diese Adressen handeln wir als Auftragsverarbeiter auf Ihre Weisung. Um eine Adresse zu prüfen, fragt unser Server den Mailserver ihrer Domain, dieser Mailserver sieht also die Adresse. Kein anderes Unternehmen bekommt sie. Der gehostete MCP-Server arbeitet genauso wie die API. Die kostenlose Prüfung des Kommandozeilen-Tools und des lokalen MCP-Servers läuft auf Ihrem eigenen Rechner und sendet keine Adresse an uns.',
      ],
    },
    {
      heading: 'Anmeldung mit Google',
      blocks: [
        'Wenn Sie „Weiter mit Google“ wählen, teilt uns Google Ihre E-Mail-Adresse mit und dass sie bestätigt ist. Wir fragen nach nichts anderem: kein Name, keine Kontakte und kein Zugriff auf Ihre E-Mails. Wir nutzen die Adresse nur, um Sie bei dem Konto mit dieser Adresse anzumelden, und wir behalten kein Token von Google. Google erfährt, dass Sie sich bei MX Probe angemeldet haben. Statt mit Google können Sie sich immer mit einem Code per E-Mail anmelden.',
      ],
    },
    {
      heading: 'Wer Daten für uns verarbeitet',
      blocks: [
        [
          '**OVH**: der Server der API, die Datenbank und diese Website.',
          '**Stripe**: Zahlungen. Ihre Kartendaten gehen nur an Stripe; wir sehen sie nie.',
          '**Resend**: Anmeldecodes, Ihr Schlüssel und Bestätigungen per E-Mail.',
          '**Sequenzy**: die E-Mail, die sagt, dass Ihre Credits zur Neige gehen.',
          '**Telegram**: Hinweise an den Betreiber über einen Kauf, wenige verbleibende Credits oder Feedback. Ein Hinweis kann Ihre E-Mail-Adresse und den Text Ihres Feedbacks enthalten, nie eine Adresse, die Sie geprüft haben.',
          '**Umami**, auf unserem eigenen Server: Seitenanalyse ohne Cookies. Es erfasst die Seite, den Referrer, das Land, den Browser und die Bildschirmgröße sowie Aktionen auf der Website, zum Beispiel einen Anmeldeschritt oder den Beginn eines Kaufs. Eine Aktion wird nur mit festen Codes erfasst, nie mit dem Schlüssel, Ihrer E-Mail-Adresse oder von Ihnen eingegebenem Text.',
        ],
      ],
    },
    {
      heading: 'Rechtsgrundlage',
      blocks: [
        'Vertragserfüllung, für alles, was zum Betrieb Ihres Kontos und zu Ihrer Abrechnung nötig ist. Berechtigtes Interesse, für Sicherheitslogs, Missbrauchserkennung und Analyse ohne Cookies. Rechtliche Verpflichtung, für Buchhaltungsunterlagen. Diese Website setzt keine Cookies. Ihr Browser behält die Sitzung in seinem lokalen Speicher, bis Sie sich abmelden, und ebenso die Sprache, die Sie wählen.',
      ],
    },
    {
      heading: 'Ihre Rechte',
      blocks: [
        'Sie können Ihre Schlüssel, Ihre Nutzung und Ihre Credits jederzeit im Dashboard einsehen. Schreiben Sie an hello@mxprobe.dev, um Ihr Konto zu exportieren oder zu löschen. Die Löschung entfernt die E-Mail-Adresse und die Schlüssel und behält nur, was das Buchhaltungsrecht verlangt. Wenn Sie sich in der EU, im EWR oder im Vereinigten Königreich befinden, können Sie sich auch bei Ihrer Datenschutzaufsichtsbehörde beschweren.',
        'Wenn jemand Ihre Adresse mit diesem Dienst geprüft hat, ist der Eintrag nach 24 Stunden gelöscht. Sie können uns schreiben, wenn Sie nicht möchten, dass Ihre Adresse geprüft wird.',
      ],
    },
    {
      heading: 'Änderungen',
      blocks: [
        'Das Datum oben ändert sich mit jeder Bearbeitung. Kunden mit bezahlten Credits erhalten bei wesentlichen Änderungen eine E-Mail. Die Regeln für den Dienst stehen in den [Nutzungsbedingungen](/terms).',
      ],
    },
  ],
};

export const legal: Legal = {
  translation:
    'Diese Übersetzung dient dem besseren Verständnis. Rechtlich maßgeblich ist die [englische Fassung]({href}).',
  terms,
  privacy,
};
