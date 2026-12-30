// The words of the sign-in, the consent page and the dashboard in Dutch. The rules are in ../en/account.ts.
import type { AccountTexts } from '../en/account';
import { facts } from '../facts';

const { FREE } = facts('nl');

export const account: AccountTexts = {
  common: {
    loading: 'Laden',
    copied: 'Gekopieerd',
    copyFailed: 'Kopiëren is mislukt. Selecteer de tekst in plaats daarvan.',
    copyWhat: 'Kopiëren: {what}',
    copiedWhat: 'Gekopieerd: {what}',
    cancel: 'Annuleren',
    neverUsed: 'Nooit',
    neverExpires: 'Nooit',
    noScript:
      'Deze pagina heeft JavaScript nodig. De commandlinetool doet hetzelfde: `npx mxprobe --help`',
  },

  errors: {
    network:
      'De API gaf geen antwoord. Controleer je verbinding en de statuspagina en probeer het opnieuw.',
    invalid_email: 'Dit e-mailadres is niet geldig.',
    disposable_domain: 'Gebruik een adres dat je blijft gebruiken: de code wordt daarheen gemaild.',
    undeliverable_email: 'Dit adres kan geen mail ontvangen.',
    rate_limited: 'Te veel requests. Wacht een minuut en probeer het opnieuw.',
    too_many_signups:
      'Er zijn vandaag te veel nieuwe accounts aangemaakt vanaf je netwerk. Probeer het morgen opnieuw.',
    mail_failed:
      'De code kon niet worden gemaild. Probeer het over een paar minuten opnieuw, of schrijf naar hello@mxprobe.dev.',
    invalid_login_code:
      'Deze code is niet juist of niet meer geldig. Een code werkt één keer, gedurende 10 minuten en voor maximaal 5 pogingen.',
    invalid_google_login: 'Deze Google-login is niet geldig of is verlopen. Begin opnieuw.',
    google_failed:
      'Het inloggen met Google is niet gelukt. Probeer het opnieuw, of gebruik een code per e-mail.',
    google_denied: 'Het inloggen met Google is geannuleerd.',
    google_unverified:
      'Google heeft niet bevestigd dat dit adres van jou is. Log in met een code per e-mail.',
    google_expired: 'Het inloggen met Google duurde te lang. Begin opnieuw.',
    invalid_session: 'Je sessie is afgelopen. Log opnieuw in.',
    key_revoked: 'Deze key is ingetrokken. Maak een nieuwe aan in het dashboard.',
    too_many_keys: 'Dit account heeft 10 keys, en dat is de limiet. Trek er eerst een in.',
    unknown_key: 'Deze key hoort niet bij dit account.',
    unconfirmed_key:
      'Er is een API-key voor je adres aangemaakt voordat je was ingelogd. Behoud die key of trek hem eerst in.',
    payments_not_configured:
      'Betalen is op dit moment niet mogelijk. Schrijf naar hello@mxprobe.dev.',
    unknown: 'Er ging iets mis. Probeer het opnieuw, of schrijf naar hello@mxprobe.dev.',
  } as Record<string, string>,

  login: {
    title: 'Inloggen bij MX Probe',
    google: 'Doorgaan met Google',
    googleBusy: 'Google wordt geopend…',
    googleBack: 'Je wordt ingelogd…',
    or: 'of',
    email: 'E-mail',
    emailPlaceholder: 'jij@bedrijf.nl',
    send: 'Mail me een code',
    sending: 'Bezig met versturen…',
    agree: `Geen wachtwoord. Een nieuw adres krijgt een account met ${FREE} gratis checks, en een creditcard is niet nodig. Als je doorgaat, ga je akkoord met de [voorwaarden](/terms) en het [privacybeleid](/privacy).`,
    connecting: 'Log in om de app met je account te verbinden.',
    sent: 'We hebben een code gestuurd naar {email}. Vul die hier in, in deze browser.',
    code: 'Code van acht cijfers',
    codeTitle: 'De acht cijfers uit de e-mail',
    signIn: 'Inloggen',
    checking: 'Bezig met controleren…',
    otherEmail: 'Een ander e-mailadres gebruiken',
    newCode: 'Een nieuwe code sturen',
    newCodeWait: 'Over een minuut kun je een nieuwe code aanvragen',
  },

  consent: {
    title: '{app} verbinden',
    asks: 'De app vraagt om e-mailadressen te controleren met het account {email}.',
    sentToSite: 'De toegang wordt gestuurd naar {to}. Ga alleen verder als je dit adres kent.',
    sentToComputer:
      'De toegang wordt gestuurd naar een programma op deze computer, op {to}. Ga alleen verder als je deze verbinding zelf hebt gestart.',
    sentToApp:
      'De toegang wordt gestuurd naar de app op dit apparaat die adressen met {to} opent. We kunnen niet controleren welke app dat is. Ga alleen verder als je deze verbinding zelf hebt gestart.',
    points: [
      'De app kan adressen controleren, je saldo zien en een betaallink maken. De app kan niet betalen.',
      'Elke check gebruikt 1 credit van je account. Je hebt {credits} credits.',
      'De app krijgt een eigen API-key. Je ziet die bij [API-keys]({href}) met de naam van de app, en je kunt hem op elk moment intrekken.',
    ],
    allow: 'Toegang toestaan',
    cancel: 'Annuleren',
    otherAccount: 'Een ander account gebruiken',
    opening: 'Terug naar de app…',
    done: 'Je kunt dit tabblad sluiten als de app niet opent.',
    reading: 'Het verzoek wordt gelezen…',
    noRequestTitle: 'Er is geen app die om toegang vraagt',
    noRequest:
      'Start de verbinding in je MCP-client. Die opent deze pagina met een verzoek. Een verzoek is 15 minuten geldig.',
    unknownTitle: 'Deze app is niet geregistreerd',
    unknown:
      'We kennen de app in deze link niet. Er is niets toegestaan. Verwijder de verbinding in je MCP-client en voeg die opnieuw toe.',
    addressTitle: 'Dit retouradres is niet geregistreerd',
    address:
      'De app wil het antwoord ontvangen op een adres dat niet door de app is geregistreerd. Er is niets toegestaan. Verwijder de verbinding in je MCP-client en voeg die opnieuw toe.',
    invalidTitle: 'Het verzoek van de app klopt niet',
    invalid: '{app} stuurde een verzoek dat we niet kunnen accepteren. Er is niets toegestaan.',
    goBack: 'Terug naar {to}',
    fullTitle: 'Dit account heeft 10 keys',
    full: 'Dat is de limiet. Trek er een in en start de verbinding daarna opnieuw.',
    manageKeys: 'API-keys openen',
    failedTitle: 'Dat is niet gelukt',
    howItWorks: 'Hoe de verbinding werkt',
  },

  paid: {
    title: 'Betaling ontvangen',
    text: 'De credits staan op je account zodra Stripe de betaling bevestigt, meestal binnen een paar seconden. Je krijgt een ontvangstbewijs per e-mail.',
    checkTitle: 'Controleer het',
    check:
      'Open het [dashboard](/dashboard/billing), voer `npx mxprobe balance` uit of roep `GET /v1/balance` aan. Een agent die op de credits wacht, kan direct verder met dezelfde key.',
    late: 'Is het saldo na vijf minuten niet veranderd? Beantwoord dan de e-mail met het ontvangstbewijs of schrijf naar [hello@mxprobe.dev](mailto:hello@mxprobe.dev) met het tijdstip van de betaling.',
  },

  nav: {
    home: 'Home',
    usage: 'Gebruik',
    keys: 'API-keys',
    mcp: 'MCP',
    billing: 'Facturering',
    docs: 'Documentatie',
  },
  menu: {
    label: 'Accountmenu',
    account: 'Account',
    theme: 'Thema',
    light: 'Licht',
    dark: 'Donker',
    system: 'Systeem',
    language: 'Taal',
    signOut: 'Uitloggen',
  },
  unconfirmed:
    'Er is een API-key voor je adres aangemaakt voordat je hier was ingelogd. [Behoud die key of trek hem in](/dashboard/keys) voordat je credits koopt.',

  home: {
    balance: 'Saldo',
    credits: 'credits',
    rateLimit: 'Rate limit',
    perMinute: 'checks per minuut',
    last30: 'Laatste 30 dagen',
    requests: 'requests, {credits} credits',
    firstTitle: 'Doe je eerste request',
    noKey: 'Je hebt nog geen API-key. Maak er een aan en voer daarna dit uit.',
    haveKeys: 'Zet een van je API-keys in dit commando. Actieve keys: {n}.',
    command: 'het curl-commando',
    createKey: 'Key aanmaken',
    manageKeys: 'Keys beheren',
    quickstart: 'Quickstart',
    creditsTitle: 'Credits',
    creditsText:
      'Eén credit is één gecontroleerd adres. Een check waarvan de mailserver niet bereikbaar was, wordt terugbetaald. Credits verlopen nooit.',
    linkUsage: 'Requests en credits per dag',
    linkBilling: 'Credits kopen, betalingen en creditgeschiedenis',
    linkStatus: 'Openbare status van de API en de probe',
  },

  usage: {
    title: 'Gebruik',
    note: 'Laatste {n} dagen, UTC',
    requests: 'Requests',
    credits: 'Credits',
    unitRequests: 'requests',
    unitCredits: 'credits',
    perDay: '{unit} per dag',
    byAction: 'Per actie',
    noChecks: 'Geen checks in deze periode.',
    days: 'Dagen',
    daysText:
      'De adressen die je hebt gecontroleerd, staan hier niet: die worden na 24 uur verwijderd. Alleen de aantallen blijven bewaard.',
    noRequests:
      'Geen requests in deze periode. De quickstart in de documentatie laat de eerste zien.',
    day: 'Dag',
    checks: 'Checks',
  },

  keys: {
    title: 'API-keys',
    create: 'Key aanmaken',
    newTitle: 'Je nieuwe key',
    newText: 'Kopieer hem nu. Hij wordt één keer getoond en we bewaren alleen een hash.',
    key: 'key',
    done: 'Klaar',
    createTitle: 'API-key aanmaken',
    createText: 'Stuur hem mee als `Authorization: Bearer`. Alle keys gebruiken dezelfde credits.',
    name: 'Naam',
    namePlaceholder: 'Bijvoorbeeld laptop of prod',
    revoked: 'Key ingetrokken',
    kept: 'Key behouden',
    yoursTitle: 'Is deze key van jou?',
    yoursText:
      'De key {prefix} is op {date} aangemaakt via een registratie met de API, voordat was bewezen dat dit adres van jou is. Heb jij of je agent hem aangemaakt, behoud hem dan. Zo niet, dan heeft iemand anders je adres gebruikt: trek de key in. Je kunt credits kopen nadat je hebt gekozen.',
    keep: 'Key behouden',
    revokeThe: 'Key intrekken',
    emptyTitle: 'Nog geen API-keys',
    emptyText: 'Maak er een aan om requests te gaan sturen, of verbind een app op de pagina MCP.',
    status: 'Status',
    secret: 'Geheime key',
    created: 'Aangemaakt',
    lastUsed: 'Laatst gebruikt',
    unnamed: 'Naamloos',
    waits: 'Wacht op jou',
    active: 'Actief',
    actionsFor: 'Acties voor {name}',
    revoke: 'Key intrekken',
    revokeTitle: 'Deze key intrekken?',
    revokeText:
      'Elk programma dat {name} gebruikt, stopt direct. Je kunt dit niet ongedaan maken. Je credits blijven staan.',
    foot: 'Een app die je via MCP verbindt, heeft hier een eigen key, met de naam van de app. Wil je Claude, ChatGPT, Cursor of een andere client verbinden, zie dan [MCP](/dashboard/mcp). Je kunt {max} keys hebben, bijvoorbeeld één voor elke agent.',
  },

  billing: {
    title: 'Facturering',
    credits: 'credits',
    buyTitle: 'Credits kopen',
    buyText:
      '{checks} checks voor {price}, één betaling, geen abonnement. Credits verlopen nooit en alle pakketten komen in één saldo. Betalen met een kaart via Stripe.',
    one: '1 pakket',
    many: '{n} pakketten',
    amount: '{n} credits',
    buy: 'Kopen',
    opening: 'Bezig met openen…',
    off: 'Betalen is op dit moment niet mogelijk. Schrijf naar hello@mxprobe.dev.',
    payments: 'Betalingen',
    paymentsText:
      'Na elke betaling gaat er een bevestiging naar {email}. Vragen en terugbetalingen: hello@mxprobe.dev.',
    noPayments: 'Nog geen betalingen.',
    date: 'Datum',
    amountHead: 'Bedrag',
    creditsHead: 'Credits',
    status: 'Status',
    paid: 'Betaald',
    history: 'Creditgeschiedenis',
    historyText:
      'Wat er aan het saldo is toegevoegd. Wat de checks hebben gebruikt, staat op de pagina Gebruik.',
    nothing: 'Nog niets.',
    kind: 'Soort',
    reference: 'Referentie',
    expires: 'Verloopt',
    kinds: {
      signup: { label: 'Gratis', reference: 'Gratis checks van een nieuw account' },
      purchase: { label: 'Aankoop', reference: 'Kaartbetaling' },
      refund: { label: 'Terugbetaling', reference: 'De mailserver was niet bereikbaar' },
      manual: { label: 'Correctie', reference: 'Gewijzigd door MX Probe' },
    },
  },

  mcp: {
    title: 'MCP',
    note: 'Geef je agent e-mailverificatie in één regel',
    tabs: 'Installatie per client',
    thenTell: 'Zeg daarna tegen de agent',
    firstPromptLabel: 'Eerste prompt',
    firstPrompt:
      'Controleer hello@example.com met MX Probe. Vertel me de actie, de reden en hoeveel credits er nog over zijn. Controleer elk adres voordat je e-mail naar een lijst stuurt, en sla de adressen met de actie kill over.',
    setup: {
      'claude-code': {
        label: 'Claude Code',
        blurb:
          'Eén regel, en er staat geen key in. Typ daarna /mcp in Claude Code en kies mxprobe: je browser opent, en daar sta je de verbinding toe.',
        commands: [
          'De server toevoegen',
          'Of als plug-in die op je eigen machine draait, in Claude Code',
        ],
      },
      connectors: {
        label: 'Claude.ai / Claude Desktop',
        blurb:
          'Open Connectors in de instellingen en voeg een aangepaste connector toe met dit adres. Claude logt je in en vraagt je om de verbinding toe te staan. Je hoeft niets te plakken.',
        commands: ['Adres van de server'],
      },
      chatgpt: {
        label: 'ChatGPT',
        blurb:
          'Op het web, met een betaald abonnement: zet de ontwikkelaarsmodus aan in de instellingen en voeg dit adres toe als aangepaste MCP-server met OAuth. ChatGPT logt je in. Je hoeft niets te plakken.',
        commands: ['Adres van de server'],
      },
      config: {
        label: 'Cursor / configuratiebestand',
        blurb:
          'Voeg dit toe aan de MCP-configuratie van de client, bijvoorbeeld ~/.cursor/mcp.json. De client opent je browser, en je staat de verbinding toe.',
        commands: ['MCP-configuratie', 'Als je client niet kan inloggen, stuur dan een key'],
      },
      codex: {
        label: 'Codex',
        blurb: 'Twee regels in een terminal. De tweede opent je browser.',
        commands: ['De server toevoegen en inloggen', 'Of met een key, in ~/.codex/config.toml'],
      },
      local: {
        label: 'Op je eigen machine',
        blurb:
          'Dezelfde tools draaien ook op je eigen machine. De DNS-check is daar gratis en heeft geen key nodig; met een key wordt ook de mailserver gevraagd. Je hebt Node 20 of nieuwer nodig.',
        commands: [
          'Lokale MCP-server, bijvoorbeeld in Claude Code',
          'Gratis DNS-check van een lijst vanaf de commandline, zonder key',
          'Mailboxcheck vanaf de commandline, met je key',
        ],
      },
    },
    afterKey:
      'Waar een blok {key} toont, vul je [een API-key](/dashboard/keys) in. Maak één key per agent aan, zodat je er één apart kunt intrekken. Een app die inlogt, krijgt een eigen key.',
    afterDocs:
      'De gehoste server is api.mxprobe.dev/mcp, met dezelfde credits en limieten als de API. De [MCP-documentatie](/docs/mcp) noemt elke tool, en [llms.txt](/llms.txt) heeft de API op één pagina voor een agent.',
  },
};
