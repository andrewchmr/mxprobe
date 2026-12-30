// The words of the public pages in Dutch. The rules are in ../en/ui.ts.
import type { Ui } from '../en/ui';
import { facts } from '../facts';

const { n, FREE, PACK, PRICE, PER_1000 } = facts('nl');

export const ui: Ui = {
  meta: {
    title: 'MX Probe: e-mailverificatie voor agents',
    description: `E-mailverificatie-API voor AI-agents en developers. Eén call geeft send, hold of kill voor een e-mailadres, met de reden. ${FREE} gratis checks, daarna ${PRICE} per ${PACK}. Credits verlopen nooit.`,
  },
  nav: {
    docs: 'Docs',
    status: 'Status',
    pricing: 'Prijzen',
    reference: 'API-referentie',
    dashboard: 'Dashboard',
    getKey: 'API-key aanvragen',
  },
  footer: {
    label: 'Site',
    product: 'Product',
    home: 'Home',
    useCases: 'Toepassingen',
    allUseCases: 'Alle toepassingen',
    docs: 'Docs',
    compare: 'Vergelijken',
    best: 'Beste verificatie-API’s 2026',
    alternatives: 'Alternatieven voor ZeroBounce',
    calculator: 'Kostencalculator',
    company: 'Bedrijf',
    about: 'Over MX Probe',
    contact: 'Contact',
    terms: 'Voorwaarden',
    privacy: 'Privacy',
    facts:
      'De probe verstuurt nooit een bericht. Gecontroleerde adressen worden na 24 uur verwijderd. De engine en de commandlinetool zijn open source (MIT).',
    notice:
      'Gemaakt door [@andrewchmr](https://x.com/andrewchmr). MX Probe is niet gelieerd aan de mailproviders of aan de diensten waarmee het wordt vergeleken.',
    operational: 'Alle diensten zijn online',
    degraded: 'Sommige diensten zijn verstoord',
    outage: 'Storing',
  },
  landing: {
    title: 'E-mailchecks voor agents.',
    subtitle: 'Send, hold of kill.',
    lead: `E-mailverificatie-API voor AI-agents en developers. Eén call zegt of een adres mail kan ontvangen, en waarom. ${FREE} checks zijn gratis, daarna ${PRICE} per ${PACK}. Credits verlopen nooit. Mislukte requests zijn gratis.`,
    getKey: `Vraag een key aan, ${FREE} gratis checks`,
    readDocs: 'Lees de documentatie',
    points: [
      {
        title: 'Een instructie, geen score',
        text: 'Elk adres krijgt `send`, `hold` of `kill`, en één zin met de reden. Voor een `kill` is bewijs nodig: de syntaxis is fout, er is geen mailserver, of de server zegt dat de mailbox niet bestaat. Alle regels staan in [de documentatie](/docs/verdicts).',
      },
      {
        title: 'Credits die je niet straffen',
        text: 'Mislukte request: gratis. Syntaxfout: gratis. Dubbel adres in een call: gratis. Mailserver die niet bereikbaar was: terugbetaald. Credits verlopen nooit, en het saldo stopt bij nul, nooit eronder.',
      },
      {
        title: 'Gebouwd voor agents',
        text: 'Een gehoste [MCP-server](/docs/mcp) die je met één adres verbindt, een key met één call, een OpenAPI-document, een [commandlinetool](/docs/cli) en een Node-client. De probe verstuurt nooit een bericht. De engine is [open source](https://github.com/andrewchmr/mxprobe).',
      },
    ],
    request: {
      title: 'Eén request, op jouw manier',
      text: 'Dezelfde check vanuit een shell, vanuit Node, met de commandlinetool, of als tool die een agent via MCP aanroept. Hetzelfde antwoord, dezelfde prijs, hoe je het ook vraagt.',
      tabs: 'Request per client',
      cli: 'Commandline',
      copy: 'Kopiëren',
      copied: 'Gekopieerd',
      copyLabel: 'De request kopiëren',
      response: 'antwoord, hetzelfde via elke route',
      keyTitle: `Vraag een key aan: ${FREE} gratis checks, zonder creditcard`,
    },
    status: {
      title: 'Status',
      text: 'De API en de mailboxprobe worden elk uur gecontroleerd. De pagina toont 90 dagen geschiedenis.',
      more: 'Per controle, 90 dagen',
    },
    pricing: {
      title: 'Prijzen',
      text: 'Koop een pakket en gebruik het in je eigen tempo. Alle pakketten komen in één saldo. Eén betaling, geen abonnement. Prijzen zijn in Amerikaanse dollars.',
      after:
        'Rate limit: 60 checks per minuut, tot 100 adressen in een call. Ongebruikte credits worden tot 14 dagen na aankoop terugbetaald. [Alle prijzen en regels](/pricing).',
    },
    faqTitle: 'Vragen',
  },
  packs: {
    pack: 'Pakket',
    price: 'Prijs',
    checks: 'Checks',
    per: `Per ${n(1000)} checks`,
    free: 'Gratis',
    freeNote: 'eenmalig, zonder creditcard',
    one: '1 pakket',
    many: '{n} pakketten',
  },
  faq: [
    {
      q: 'Wat is MX Probe?',
      a: `MX Probe is een e-mailverificatie-API voor AI-agents en developers. Je stuurt een adres en krijgt één instructie: send, hold of kill, met de reden. De API vraagt aan de mailserver van het domein of de mailbox bestaat. Er wordt nooit een bericht verstuurd. ${FREE} checks zijn gratis, daarna ${PRICE} per ${PACK}.`,
    },
    {
      q: 'Wat betekenen send, hold en kill?',
      a: '**send**: de mailserver heeft de mailbox geaccepteerd. **hold**: het antwoord is niet zeker, bijvoorbeeld door een catch-all-domein, greylisting of een server die de probe weigerde; verstuur alleen als je een alternatief hebt. **kill**: het domein heeft geen mailserver, of de server zei dat de mailbox niet bestaat. Een weigering van de probe wordt nooit een kill.',
    },
    {
      q: 'Wat kost één check?',
      a: `Eén credit voor elk adres met een geldige syntax. Een adres met een syntaxfout kost niets, een dubbel adres in dezelfde call telt één keer, en een check waarvan de mailserver niet bereikbaar was, wordt terugbetaald. Een pakket is ${PACK} credits voor ${PRICE}, oftewel ${PER_1000} per ${n(1000)}.`,
    },
    {
      q: 'Is er een abonnement?',
      a: 'Nee. Je koopt een pakket wanneer je er een nodig hebt. Credits verlopen nooit. Bij nul antwoordt de API met 402 en een betaallink, en er komt nooit een factuur voor meerverbruik.',
    },
    {
      q: 'Hoe gebruik ik het vanuit een agent?',
      a: 'Verbind de gehoste MCP-server: `claude mcp add --transport http mxprobe https://api.mxprobe.dev/mcp`. Je logt in en staat de verbinding toe in je browser; je hoeft geen key te kopiëren. Het werkt ook in Claude.ai, ChatGPT, Cursor en Codex. Op je eigen machine draait de MCP-server met `npx mxprobe mcp`, en een agent kan zelf een API-key krijgen met één call naar `POST /v1/signup`.',
    },
    {
      q: 'Kan een agent betalen?',
      a: 'Nee. Als de credits op zijn, krijgt de agent een betaallink voor zijn beheerder. Een mens opent de link en betaalt met een kaart bij Stripe, en de credits komen op het account.',
    },
    {
      q: 'Verstuurt de check een e-mail?',
      a: 'Nee. De probe maakt verbinding met de mailserver, noemt de ontvanger, leest het antwoord en verbreekt de verbinding voordat er een bericht wordt verstuurd.',
    },
    {
      q: 'Wat gebeurt er met de adressen die ik controleer?',
      a: 'Ze staan 24 uur in een log voor debugging en worden daarna verwijderd. Ze gaan naar geen enkel ander bedrijf: alleen de mailserver van het adres ziet het adres.',
    },
    {
      q: 'Wat kan een check me niet vertellen?',
      a: 'Een catch-all-domein accepteert elk adres, dus geen enkele check kan zeggen of één bepaalde mailbox daar bestaat. Sommige mailservers antwoorden niet op een probe. In die gevallen krijg je hold en de reden, geen gok.',
    },
    {
      q: 'Kan ik mijn geld terugkrijgen?',
      a: 'Ja. Ongebruikte credits van een pakket dat je in de afgelopen 14 dagen hebt gekocht, worden op verzoek terugbetaald. Schrijf naar hello@mxprobe.dev.',
    },
  ],
  status: {
    title: 'Status',
    description:
      'Actuele status van de MX Probe-API en van de mailboxprobe, elk uur gecontroleerd, met 90 dagen geschiedenis.',
    reading: 'Status wordt opgehaald…',
    states: {
      operational: 'Alle systemen operationeel',
      degraded: 'Verminderde prestaties',
      outage: 'Storing',
      unknown: 'Status onbekend',
    },
    checkNames: {
      api: { title: 'API', sub: 'De API beantwoordt een request.' },
      smtp_probe: {
        title: 'Mailboxprobe',
        sub: 'De probe vraagt het aan een echte mailserver en krijgt een duidelijk antwoord.',
      },
    },
    lastCheckAt: 'Laatste controle: {when}.',
    noAnswer: 'De API gaf geen antwoord.',
    how: 'De status komt van een controle die elk uur op onze server draait: die roept de API aan en vraagt een mailserver van Google naar een mailbox. Dezelfde data als JSON: [api.mxprobe.dev/status](https://api.mxprobe.dev/status).',
    daily: 'Dagelijks succes, laatste {n} dagen',
    noData: 'geen data',
    noNewData: 'geen nieuwe data',
    successIn: 'succes in {n} dagen',
    lastCheck: 'Laatste controle',
    lastSuccess: 'Laatste succes',
    never: 'nooit',
    checks: 'Controles',
    checksText:
      'Het nieuwste resultaat van elke controle. De geschiedenis van een controle begint op de dag dat deze pagina online kwam; een grijze balk is een dag zonder data.',
    check: 'Controle',
    days90: '90 dagen',
    newest: 'Nieuwste resultaat',
    noCheck: 'Er is nog geen controle uitgevoerd.',
    promise: 'Wat we beloven',
    promises: [
      'De cijfers op deze pagina zijn wat de controle heeft gezien. Een mislukte controle telt als een mislukking.',
      'Een request die mislukt, kost niets.',
      'Een check waarvan de mailserver niet bereikbaar was, geeft `hold`, en de credit wordt in hetzelfde antwoord terugbetaald.',
      'Er is geen ondertekende uptimegarantie. Heb je die nodig, schrijf dan naar [hello@mxprobe.dev](mailto:hello@mxprobe.dev).',
    ],
    incidents: 'Incidenten',
    noIncidents: 'Geen incidenten geregistreerd.',
  },
  calculator: {
    addresses: 'Aantal te controleren adressen',
    range: 'Van {min} tot {max}.',
    sizes: 'Gangbare aantallen',
    caption:
      '{n} checks, in Amerikaanse dollars. “Tot”: de dienst verkoopt ook hoeveelheden die we hier niet hebben, dus de echte prijs kan lager zijn.',
    service: 'Dienst',
    pay: 'Je betaalt',
    per: `Per ${n(1000)} gebruikt`,
    upTo: 'tot {price}',
  },
  useCases: {
    title: 'Wat je met e-mailverificatie kunt doen',
    lead: 'Acht taken voor een e-mailcheck, elk met de calls die je gebruikt, wat het kost en met welke limieten je rekening houdt.',
    description:
      'Toepassingen voor een e-mailverificatie-API: AI-agents, cold outreach, registratieformulieren, e-maillijsten opschonen, CRM-data, leadgeneratie, nieuwsbrieven en importcontroles, met calls en kosten.',
    free: `${FREE} gratis checks, zonder creditcard.`,
    getKey: 'Vraag een gratis key aan',
    readDocs: 'Lees de documentatie',
    readMore: 'Lees meer',
    calls: 'Gebruikte calls',
    reference: 'Volledige API-referentie',
    more: 'Meer toepassingen',
    all: 'Alle toepassingen',
    tryTitle: 'Probeer het met je eigen adressen',
    tryText: `${FREE} gratis checks, zonder creditcard. Credits verlopen nooit, en mislukte requests kosten niets.`,
  },
  feedback: {
    title: 'Feedback sturen',
    message: 'Bericht',
    placeholder: 'Waarvoor zou je wel betalen, of wat hield je tegen?',
    email: 'Je e-mailadres, als je antwoord wilt',
    send: 'Versturen',
    sending: 'Bezig met versturen…',
    done: 'Ontvangen. Dank je wel.',
    failed: 'Het is niet gelukt. Schrijf naar hello@mxprobe.dev.',
  },
  copy: 'Kopiëren',
  copied: 'Gekopieerd',
};
