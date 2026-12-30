// The comparison pages in Dutch. The rules for the facts are in ../en/compare.ts.
import type { CompareText } from '@/lib/compare';
import { facts } from '../facts';

const { n, usd, FREE, PRICE, PACK } = facts('nl');

export const compare: CompareText = {
  services: {
    zerobounce: {
      bestFor: 'markering van spamtraps en tools voor afleverbaarheid',
      expire:
        '2 jaar na de laatste aankoop, voor klanten die zich na 1 juni 2026 hebben geregistreerd ([voorwaarden](https://www.zerobounce.net/terms-of-use))',
      free: '100 per maand, met een zakelijk domein',
      catchAll: 'een aparte status; een extra stap kan een deel ervan oplossen',
      notSure: 'voor `unknown` wordt niets gerekend',
      mcp: '[ja, gehost](https://www.zerobounce.net/mcp)',
      key: 'in het dashboard',
      limits: `[${n(80_000)} requests in 10 seconden](https://www.zerobounce.net/docs/api-dashboard/api-rate-limits)`,
      batch: '100 adressen in een batch-call; bestanden via de bestands-API',
      retention: 'niet langer dan 30 dagen',
      strengths: [
        'ZeroBounce markeert bekende spamtraps en mensen die klachten indienen met een eigen status. MX Probe doet dat niet.',
        'Het heeft tools rond aflevering: tests voor inboxplaatsing, e-mail-warm-up, en monitoring van blocklists en DMARC.',
        'Je kunt een bestand uploaden in het dashboard.',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch-all`, `unknown`', '`hold`'],
        ['`spamtrap`, `abuse`, `do_not_mail`', 'geen equivalent: MX Probe kent deze niet'],
      ],
      priceNote:
        'Op de prijzenpagina van ZeroBounce staat ook dat credits nooit verlopen. De regel voor nieuwe klanten staat in de voorwaarden, dus de tabel volgt de voorwaarden.',
    },
    hunter: {
      bestFor: 'adressen vinden en controleren op één plek',
      expire: 'na 12 maanden ([Data Platform](https://hunter.io/data-platform))',
      free: '50 credits per maand, tot 100 verificaties',
      catchAll: 'een aparte status, `accept_all`',
      notSure: 'voor `unknown` wordt niets gerekend',
      mcp: '[ja, gehost](https://hunter.io/api-documentation/v2)',
      key: 'in het dashboard; meer keys via de API met een key die je al hebt',
      limits: '[10 per seconde, 300 per minuut](https://hunter.io/api-documentation/v2)',
      batch: `1 adres in een call; tot ${n(100_000)} in de bulktool`,
      retention:
        '15 maanden voor betaalde bulkresultaten; andere regels voor andere data ([privacybeleid](https://hunter.io/privacy-policy))',
      strengths: [
        'Hunter vindt adressen, en controleert ze niet alleen. Het toont ook de openbare pagina’s waarop het een adres heeft gezien.',
        'Het heeft e-mailreeksen, integraties met CRM’s, een browserextensie en een add-on voor Google Spreadsheets.',
        'Het heeft een bulktool met upload.',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`accept_all`, `unknown`', '`hold`'],
        ['`webmail`', '`send`, `hold` of `kill`: MX Probe bevraagt ook die servers'],
        ['`disposable`', 'geen equivalent: MX Probe markeert ze niet in een check'],
      ],
      priceNote:
        'De prijzen van Hunter gelden voor een Data Platform-abonnement met alleen verificatiecredits. Je betaalt één keer voor 12 maanden en het wordt verlengd tot je opzegt; Hunter zegt dat het geen abonnement heeft waarbij je naar gebruik betaalt.',
      summary:
        'Hunter vindt adressen, en controleert ze niet alleen. Het toont ook de openbare pagina’s waarop het een adres heeft gezien. Het heeft e-mailreeksen, integraties met CRM’s, een browserextensie en een add-on voor Google Spreadsheets. Het heeft een bulktool met upload.',
    },
    millionverifier: {
      bestFor: 'grote bestanden voor een lage prijs',
      expire: 'nooit',
      free: '100, eenmalig',
      catchAll: 'een aparte status; je krijgt de credit standaard terug',
      notSure: 'voor `unknown` krijg je de credit standaard terug',
      mcp: 'niet gevonden',
      key: 'in het dashboard',
      limits:
        '[160 requests per seconde](https://help.millionverifier.com/email-verification-api/real-time-api)',
      batch: 'bestanden met maximaal 1 miljoen adressen',
      retention: '30 dagen voor geüploade bestanden',
      strengths: [
        `Als je meer dan ongeveer ${n(330_000)} adressen controleert, is het goedkoper: ${n(500_000)} checks kosten daar ${usd(299)} en hier ${usd(450)}, en 1 miljoen kosten daar ${usd(449)} en hier ${usd(900)}.`,
        'Het geeft de credit voor catch-all- en onbekende resultaten standaard terug. MX Probe rekent een credit voor een `hold`, en betaalt alleen terug als een server niet bereikbaar was.',
        'Je kunt een bestand met maximaal 1 miljoen adressen uploaden, en de API is veel sneller.',
        'Het heeft meer dan 40 integraties, en een dagelijkse check van nieuwe contacten in Mailchimp, HubSpot en ActiveCampaign.',
      ],
      map: [
        ['`ok`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch_all`, `unknown`, `error`', '`hold`'],
        ['`disposable`', 'geen equivalent: MX Probe markeert ze niet in een check'],
      ],
      priceNote:
        'Als een groot deel van je lijst op catch-all-domeinen staat, is de echte prijs van MillionVerifier door de teruggegeven credits lager dan in de tabel.',
      summary: `Als je meer dan ongeveer ${n(330_000)} adressen controleert, is het goedkoper dan MX Probe: 1 miljoen checks kosten daar ${usd(449)} en hier ${usd(900)}. Het geeft de credit voor catch-all- en onbekende resultaten standaard terug. Je kunt een bestand met maximaal 1 miljoen adressen uploaden. Het heeft meer dan 40 integraties, en een dagelijkse check van nieuwe contacten in Mailchimp, HubSpot en ActiveCampaign.`,
    },
    emailable: {
      bestFor: 'teams met veel integraties',
      expire: 'nooit',
      free: '250, eenmalig',
      catchAll: 'in `risky`, met het veld `accept_all`',
      notSure: 'voor `unknown` krijg je de credit terug',
      mcp: 'niet gevonden; er is wel een CLI en een skill voor coding agents',
      key: 'in het dashboard',
      limits: '[25 requests per seconde](https://emailable.com/docs/api/rate-limits/)',
      batch: `${n(50_000)} adressen in een API-batch`,
      retention: 'niet langer dan 30 dagen; je kunt het korter instellen',
      strengths: [
        'Emailable heeft rapporten over inboxplaatsing en monitoring van blocklists.',
        'Je kunt een bestand uploaden in het dashboard, en het heeft veel integraties.',
        'Het geeft meer gratis checks bij de start: 250.',
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`, `unknown`', '`hold`'],
      ],
      priceNote: `De prijzenpagina van Emailable toont de lokale valuta. De dollarprijzen voor ${n(10_000)} en ${n(100_000)} komen van de [eigen vergelijkingspagina](https://emailable.com/compare/bouncer/).`,
      summary:
        'Emailable heeft rapporten over inboxplaatsing en monitoring van blocklists. Je kunt een bestand uploaden in het dashboard, en het heeft veel integraties. Het geeft meer gratis checks bij de start: 250.',
    },
    bouncer: {
      bestFor: 'data in de EU en risicoscores',
      expire: 'nooit',
      free: '100, eenmalig',
      catchAll: 'in `risky`, met het veld `domain.acceptAll`',
      notSure: 'voor `unknown` wordt niets gerekend',
      mcp: '[ja, gehost](https://www.usebouncer.com/email-verification-mcp-server/)',
      key: 'in het dashboard',
      limits: `[${n(1000)} requests per minuut](https://docs.usebouncer.com/api-reference/real-time/verify-email)`,
      batch: `${n(100_000)} adressen in een batch`,
      retention: 'maximaal 60 dagen, daarna geanonimiseerd',
      strengths: [
        'De toxiciteitscheck van Bouncer geeft een score aan adressen die in een datalek zaten, die in veel lijsten staan of die een spamtrap kunnen zijn.',
        'Het verwerkt de data in de EU en slaat die daar op ([DPA](https://www.usebouncer.com/dpa/)).',
        `Je kunt een klein pakket kopen: ${n(1000)} voor ${usd(8)}.`,
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`, `unknown`', '`hold`'],
      ],
      priceNote: 'Bouncer verkoopt zijn tools voor afleverbaarheid los van de verificatiecredits.',
      summary: `De toxiciteitscheck van Bouncer geeft een score aan adressen die in een datalek zaten, die in veel lijsten staan of die een spamtrap kunnen zijn. Het verwerkt de data in de EU en slaat die daar op ([DPA](https://www.usebouncer.com/dpa/)). Je kunt een klein pakket kopen: ${n(1000)} voor ${usd(8)}.`,
    },
  },

  words: {
    checks: '{n} checks',
    sizeFor: '{n} voor {price}',
    never: 'nooit',
    mcpOurs: 'ja, gehost, en op je eigen machine',
    notSureOurs: 'een `hold` kost 1 credit; bij een onbereikbare server wordt die terugbetaald',
    catchAllOurs: '`hold`, 1 credit',
    service: 'Dienst',
    bestFor: 'Beste keuze voor',
    expire: 'Credits verlopen',
    mcp: 'MCP-server',
    catchAll: 'Catch-all-domein',
    notSure: 'Geen zeker antwoord',
    bestForOurs: 'agents en kleine, duidelijke integraties',
    moreAbout: 'Meer: [MX Probe vs {name}]({href}).',
  },

  versus: {
    short: 'vs {name}',
    title: 'MX Probe vs {name}',
    lead: 'Twee e-mailverificatie-API’s naast elkaar. De feiten over {name} komen van de eigen pagina’s van die dienst, gelezen op {date}. Wij maken MX Probe, dus controleer zelf wat voor jou belangrijk is.',
    description: `MX Probe en {name} vergeleken: prijs voor ${n(10_000)} en ${n(100_000)} checks, geldigheid van credits, catch-all- en onbekende resultaten, rate limits, MCP en wat {name} beter doet.`,
    same: {
      heading: 'Wat hetzelfde is',
      body: 'Beide controleren de syntax, het domein en de mailbox, en beide vragen het aan de mailserver zonder een bericht te versturen. Beide hebben een HTTP-API met een key, en een dashboard met het gebruik en het saldo. Geen van beide kan alleen op basis van het antwoord van de mailserver met zekerheid zeggen of één bepaalde mailbox op een catch-all-domein bestaat.',
    },
    different: {
      heading: 'Wat anders is',
      answer: ['Antwoord', '`send`, `hold` of `kill`, en de reden in één zin'],
      catchAll: ['Catch-all-domein', '`hold`, met `catch_all: true`'],
      notSure: 'Geen zeker antwoord',
      key: ['API-key', 'in het dashboard, of met één call naar `POST /v1/signup`'],
      mcp: ['MCP-server', '[ja, gehost](/docs/mcp), en op je eigen machine met `npx mxprobe mcp`'],
      limits: ['Snelheidslimiet', '60 checks per minuut voor een account'],
      batch: ['Grootte van een call', '100 adressen; geen bestandsupload'],
      retention: ['Bewaartijd van gecontroleerde adressen', '24 uur'],
      freeCheck: [
        'Gratis check van het domein, zonder key',
        'ja, met de opensource-CLI',
        'niet gevonden',
      ],
    },
    prices: {
      heading: 'Prijzen',
      smallest: 'Kleinste aankoop',
      free: ['Gratis', `${FREE}, eenmalig`],
      expire: 'Credits verlopen',
      after:
        'De [kostencalculator](/email-verification-cost-calculator) geeft de prijs voor je eigen aantal.',
    },
    better: 'Wanneer {name} de betere keuze is',
    moving: {
      heading: 'Overstappen',
      body: 'De API heeft één call: `POST /v1/verify` met `{"emails": [...]}` en `Authorization: Bearer <key>`. Het resultaat van elk adres heeft `action`, `verdict`, `reason` en `checks`. Zo vertaal je de resultaten van {name} naar MX Probe:',
      after: `Elk nieuw account heeft ${FREE} gratis checks, zonder creditcard. Dat is genoeg om dezelfde adressen door beide diensten te laten controleren en de antwoorden te vergelijken voordat je overstapt. In de [quickstart](/docs) staat de eerste request.`,
    },
  },

  best: {
    title: 'De beste e-mailverificatie-API’s in 2026',
    lead: 'Zes diensten, vergeleken op prijs, onzekere resultaten, limieten en MCP. Wij maken MX Probe, en het staat hier op de eerste plaats voor één taak: checks vanuit een agent of vanuit code voor een lage prijs. De feiten zijn gelezen op {date}.',
    description: `De beste e-mailverificatie-API’s in 2026: MX Probe, MillionVerifier, Bouncer, Emailable, Hunter en ZeroBounce vergeleken op prijs per ${n(10_000)} en ${n(100_000)} checks, geldigheid van credits, catch-all-resultaten en MCP.`,
    list: {
      heading: 'De korte lijst',
      after:
        'De prijzen zijn lijstprijzen voor één aankoop van dat aantal, in Amerikaanse dollars, zonder kortingen. De prijs van Hunter geldt voor een abonnement van 12 maanden dat wordt verlengd.',
    },
    choose: {
      heading: 'Hoe je kiest',
      body: [
        'Controleer je adressen één voor één vanuit code of vanuit een agent? Dan zijn een duidelijk antwoord, een laag minimum en een MCP-server belangrijker dan een uploadpagina. MX Probe, Bouncer, Hunter en ZeroBounce hebben een gehoste MCP-server.',
        `Schoon je één groot bestand op en verder niets? Neem een dienst met upload. MillionVerifier accepteert een bestand met maximaal 1 miljoen adressen, en geeft de credit voor catch-all- en onbekende resultaten terug. Vanaf ongeveer ${n(340_000)} checks heeft het ook de laagste prijs van de zes. MX Probe heeft geen upload, en met 60 checks per minuut duurt een lijst van ${n(100_000)} iets langer dan een dag.`,
        'Maak je je zorgen over spamtraps en mensen die klachten indienen? ZeroBounce heeft er een status voor, en Bouncer een score. Geen enkele dienst vindt ze allemaal.',
        'Heb je de adressen nog niet? Hunter vindt en controleert ze op één plek.',
      ],
    },
    uncertain: {
      heading: 'Wat je betaalt als het antwoord niet zeker is',
      body: [
        'Elke lijst heeft adressen zonder zeker antwoord: het domein accepteert alles, of de server praat niet met de probe. Vergelijk deze regel, niet alleen de lijstprijs.',
      ],
    },
    limits: {
      heading: 'Wat geen enkele dienst kan',
      body: [
        'Een API stelt de mailserver dezelfde vraag als een afzender. Sommige servers zeggen ja tegen elk adres, sommige weigeren met een onbekende computer te praten, en sommige vragen om het later te proberen. In die gevallen is “niet zeker” het eerlijke antwoord. Kijk hoe een dienst dat antwoord noemt, en wat het kost.',
        'Een mailbox die bestaat, is ook geen toestemming om ernaar te schrijven. Controleer de regels voor het land van de persoon.',
      ],
    },
  },

  alternatives: {
    title: 'Alternatieven voor ZeroBounce in 2026',
    lead: 'Vijf diensten die het werk van ZeroBounce kunnen doen, en wanneer je er beter kunt blijven. Wij maken MX Probe, een van de vijf. De feiten zijn gelezen op {date}.',
    description: `Vijf alternatieven voor ZeroBounce in 2026: MX Probe, MillionVerifier, Bouncer, Emailable en Hunter, met prijzen voor ${n(10_000)} en ${n(100_000)} checks, geldigheid van credits, en wanneer ZeroBounce de betere keuze is.`,
    prices: {
      heading: 'De prijzen',
      body: `ZeroBounce kost {p10} voor ${n(10_000)} checks en {p100} voor ${n(100_000)}. Alle vijf alternatieven zijn goedkoper bij ${n(10_000)} checks, en vier van de vijf zijn goedkoper bij ${n(100_000)}.`,
    },
    ours: `Eén call geeft \`send\`, \`hold\` of \`kill\` met de reden, dus een agent hoeft geen score te interpreteren. ${PACK} checks kosten ${PRICE}, de laagste lijstprijs van de zes bij dat aantal, en credits verlopen nooit. MX Probe heeft geen bestandsupload en geen markering van spamtraps, en de limiet is 60 checks per minuut.`,
    stay: {
      heading: 'Wanneer je bij ZeroBounce blijft',
      body: 'Blijf als je de statussen voor spamtraps en misbruik, de inboxtests of de warm-up gebruikt. Dat zijn de onderdelen die een goedkopere checker niet vervangt. Op de pagina [MX Probe vs ZeroBounce](/vs/zerobounce) staat de volledige tabel, en hoe je de statussen naar MX Probe vertaalt.',
    },
  },
};
