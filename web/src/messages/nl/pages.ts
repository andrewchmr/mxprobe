// The text pages in Dutch: about, contact, pricing and the cost calculator. The rules are in ../en/pages.ts.
import type { ProseText } from '@/lib/prose';
import type { Pages } from '../en/pages';
import { facts } from '../facts';

const { n, usd, usd2, FREE, PACK, PRICE, PER_1000 } = facts('nl');

const about: ProseText = {
  title: 'Over MX Probe',
  lead: 'Wat het is, waarom het bestaat en wat het niet doet.',
  description:
    'Wat MX Probe is, waarom het bestaat, hoe de facturering werkt en wat een e-mailverificatie-API je niet kan vertellen.',
  sections: [
    {
      heading: 'Wat dit is',
      body: [
        'MX Probe is een e-mailverificatie-API. Je stuurt een adres en krijgt één instructie: `send`, `hold` of `kill`, met de reden in één zin. Daarachter zitten twee stappen: een controle van het domein in DNS, en een vraag over de mailbox aan de mailserver van het domein. Je koopt het als prepaid pakketten: één credit is één gecontroleerd adres, credits verlopen nooit en er is geen abonnement.',
        'Het is gebouwd voor twee soorten gebruikers. Voor developers die een duidelijk antwoord willen in plaats van een score, en voor AI-agents, die met één call een key kunnen krijgen, een [MCP-server](/docs/mcp) kunnen gebruiken en het [OpenAPI-document](https://mxprobe.dev/openapi.json) kunnen lezen. De engine en de commandlinetool zijn open source en staan op [GitHub](https://github.com/andrewchmr/mxprobe), met de MIT-licentie.',
      ],
    },
    {
      heading: 'Waarom het bestaat',
      body: [
        'Een outreach-agent van de maker verstuurde een paar duizend cold e-mails, en honderden daarvan gaven een bounce, sommige pas dagen later. Een deel van die adressen stond op domeinen die helemaal geen mail kunnen ontvangen: een check van één seconde vindt dat. De rest waren mailboxen die niet meer bestonden.',
        'Achteraf hebben we de check op dezelfde lijst uitgevoerd. Die zou ongeveer de helft van de bounces hebben voorkomen, en keurde elk adres goed waar de mail wel was aangekomen. Dat is de regel van het product: voor een `kill` is bewijs nodig. Als de mailserver de probe weigert, vraagt om het later te proberen of elk adres accepteert, is het antwoord `hold` met de reden, geen gok.',
      ],
    },
    {
      heading: 'Hoe de facturering werkt',
      body: [
        `De eerste ${FREE} checks zijn gratis, zonder creditcard. Daarna koop je pakketten: ${PACK} checks voor ${PRICE}. Alle pakketten komen in één saldo dat elke key van het account gebruikt. Een adres met een syntaxfout kost niets, een dubbel adres in één call telt één keer, en een check waarvan de mailserver niet bereikbaar was, wordt terugbetaald. Het saldo stopt bij nul: de API antwoordt met 402 en een link om meer te kopen, en er komt nooit een factuur voor meerverbruik.`,
        'Alle prijzen en regels staan op de [prijzenpagina](/pricing).',
      ],
    },
    {
      heading: 'Wat het niet is',
      body: [
        'Het is geen tool om lijsten op te schonen met een bestandsupload: je roept het aan vanuit code, vanuit een shell of vanuit een agent. Het zoekt geen adressen. Het markeert geen spamtraps of mensen die klachten indienen. Het kan niet zeggen of één bepaalde mailbox op een catch-all-domein bestaat, omdat zo’n domein elk adres accepteert; geen enkele dienst kan dat alleen via de mailserver weten.',
        'Het vertelt je ook niet of je iemand mag schrijven. Een mailbox die bestaat, is geen toestemming.',
      ],
    },
  ],
};

const contact: ProseText = {
  title: 'Contact',
  lead: 'Eén adres voor alles: hello@mxprobe.dev. Je bereikt daar een mens.',
  description:
    'Zo bereik je MX Probe: hello@mxprobe.dev voor vragen, terugbetalingen, limieten en beveiligingsmeldingen, en een formulier voor feedback.',
  sections: [
    {
      heading: 'E-mail',
      body: [
        'Schrijf naar [hello@mxprobe.dev](mailto:hello@mxprobe.dev). Je bericht komt bij een mens terecht, niet in een wachtrij. Vragen voordat je koopt, terugbetalingen, een verkeerd verdict, een hogere rate limit en facturen: alles gaat naar hetzelfde adres.',
        'Lijkt een verdict niet te kloppen, stuur dan het volledige antwoord van de API voor dat adres mee, en het tijdstip. Het veld `reason` zegt wat de mailserver heeft geantwoord. De adressen worden na 24 uur uit onze log verwijderd, dus schrijf zo mogelijk op dezelfde dag.',
      ],
    },
    {
      heading: 'Voordat je schrijft',
      body: [
        'Antwoordt de API met fouten, kijk dan eerst op de [statuspagina](/status), of lees [api.mxprobe.dev/status](https://api.mxprobe.dev/status) voor dezelfde cijfers als JSON.',
        'Prijzen, credits, endpoints en limieten staan in de [documentatie](/docs), en in één bestand op [llms-full.txt](https://mxprobe.dev/llms-full.txt) als je alles aan een agent wilt geven.',
      ],
    },
    {
      heading: 'Terugbetalingen',
      body: [
        'Ongebruikte credits van een pakket dat in de afgelopen 14 dagen is gekocht, worden op verzoek terugbetaald. Stuur het verzoek naar hello@mxprobe.dev vanaf het adres van het account.',
      ],
    },
    {
      heading: 'Beveiliging',
      body: [
        'Meld een kwetsbaarheid bij hello@mxprobe.dev. Het machineleesbare beleid staat in [security.txt](https://mxprobe.dev/.well-known/security.txt). Voer geen loadtests uit op de productie-API; vraag het eerst.',
      ],
    },
  ],
};

const pricing: ProseText = {
  title: `Prijzen: ${PRICE} per ${PACK} checks`,
  lead: `Prepaid pakketten. Eén credit is één gecontroleerd adres. De eerste ${FREE} checks zijn gratis, en credits verlopen nooit.`,
  description: `Prijzen van MX Probe: ${FREE} gratis checks, daarna ${PRICE} per ${PACK} e-mailverificaties (${PER_1000} per ${n(1000)}). Eén betaling, geen abonnement, credits verlopen nooit.`,
  sections: [
    {
      heading: 'Pakketten',
      body: [
        `Eén pakket is ${PACK} checks voor ${PRICE}. De prijs per check is bij elk aantal hetzelfde, dus er is geen reden om meer te kopen dan je nodig hebt. In één betaling koop je 1 tot 100 pakketten. Alle pakketten komen in één saldo, dat elke key van het account gebruikt. Er is geen abonnement en geen maandlimiet.`,
      ],
    },
    {
      heading: 'Wat één item kost',
      body: [
        'Je betaalt voor een check, niet voor een request. Een call met 100 adressen kost 100 credits.',
      ],
      table: {
        head: ['Item', 'Credits'],
        rows: [
          ['Adres met een geldige syntax: `send`, `hold` of `kill`', '1'],
          ['Adres met een syntaxfout', '0'],
          ['Hetzelfde adres nog een keer in één call', '0'],
          [
            'Adres waarvan de mailserver niet bereikbaar was',
            '1, terugbetaald in hetzelfde antwoord',
          ],
          ['Request die mislukt (elke status behalve 200)', '0'],
          ['DNS-check op je eigen machine, met de CLI of de lokale MCP-server', '0'],
        ],
      },
    },
    {
      heading: 'Wat gratis is',
      body: [
        `Je eerste ${FREE} checks: één keer per IP-adres in 30 dagen en één keer per bedrijfsdomein, zonder creditcard.`,
        'De DNS-check in de [commandlinetool](/docs/cli) en in de [lokale MCP-server](/docs/mcp). Die draait op je eigen machine, heeft geen key nodig en vindt de domeinen die geen mail kunnen ontvangen. Met `--hosted` gebruiken alleen de adressen die deze check doorstaan credits.',
      ],
    },
    {
      heading: 'Rate limits',
      body: [
        `Elk account heeft 60 checks per minuut. Eén call bevat maximaal 100 adressen. Boven de limiet antwoordt de API met 429 en een \`Retry-After\`-header, en wordt er niets afgerekend. In dit tempo duren ${PACK} checks iets minder dan 3 uur. Schrijf naar [hello@mxprobe.dev](mailto:hello@mxprobe.dev) als je meer nodig hebt.`,
      ],
    },
    {
      heading: 'Voorbeelden',
      body: [
        `Een registratieformulier met ${n(3000)} nieuwe adressen per maand: met één pakket van ${PRICE} doe je meer dan 3 maanden.`,
        `Een outreach-agent die elke werkdag 500 adressen controleert, 22 dagen per maand: ${n(11_000)} credits, oftewel ${usd2(9.9)} per maand.`,
        `Een oude lijst met ${n(50_000)} contacten: 5 pakketten, ${usd(45)}, eenmalig.`,
        'De [kostencalculator](/email-verification-cost-calculator) geeft de prijs voor jouw eigen aantal bij zes diensten.',
      ],
    },
    {
      heading: 'Betaling en terugbetalingen',
      body: [
        'Koop een pakket in het [dashboard](/dashboard/billing), met `npx mxprobe buy` of met de betaallink die de API geeft. Je betaalt met een kaart via Stripe, en de credits staan op je account zodra Stripe de betaling bevestigt, meestal binnen enkele seconden. Prijzen zijn in Amerikaanse dollars.',
        'Een agent kan niet betalen. Bij een saldo van nul antwoordt de API met 402 en een betaallink, en de agent laat die aan zijn beheerder zien.',
        'Ongebruikte credits van een pakket dat in de afgelopen 14 dagen is gekocht, worden terugbetaald op verzoek aan [hello@mxprobe.dev](mailto:hello@mxprobe.dev). Gebruikte credits worden niet terugbetaald. In de [voorwaarden](/terms) staan de volledige regels.',
      ],
    },
  ],
};

const calculator: ProseText = {
  title: 'Kostencalculator voor e-mailverificatie',
  lead: 'Typ het aantal adressen en zie wat zes diensten kosten. De prijzen zijn op {date} overgenomen van de pagina van elke dienst. Wij maken MX Probe, een van de zes.',
  description: `Wat het kost om ${n(1000)}, ${n(10_000)}, ${n(100_000)} of je eigen aantal e-mailadressen te controleren bij MX Probe, MillionVerifier, Bouncer, Emailable, Hunter en ZeroBounce.`,
  sections: [
    {
      heading: 'Hoe het wordt berekend',
      body: [
        `Voor elke dienst hebben we de kleinste hoeveelheid die je kunt kopen, de prijs voor ${n(10_000)} en de prijs voor ${n(100_000)}. Voor MillionVerifier en Emailable hebben we ook de hoeveelheden tot 1 miljoen. De calculator dekt jouw aantal met deze hoeveelheden tegen de laagste prijs. Daarom kosten ${n(1000)} checks evenveel als ${n(10_000)} bij een dienst waarvan het kleinste pakket ${n(10_000)} is.`,
        `De andere diensten verkopen ook hoeveelheden die hiertussen liggen. Bij sommige aantallen staat er “tot” in de tabel: de echte prijs kan dan lager zijn. Boven ${n(100_000)} geven de meeste korting. Open de prijzenpagina van de dienst voordat je beslist.`,
      ],
    },
    {
      heading: 'Wat de tabel niet laat zien',
      body: [
        'Wat een resultaat kost als het niet zeker is. MillionVerifier geeft de credit voor catch-all- en onbekende resultaten standaard terug, en de andere rekenen niets voor `unknown`. MX Probe rekent één credit voor een `hold`, en betaalt alleen terug als een server niet bereikbaar was.',
        'Gratis checks per maand: ZeroBounce en Hunter geven er een aantal. Voor een klein aantal adressen kan dat genoeg zijn.',
        `MX Probe heeft niet bij elk aantal de laagste prijs. Vanaf ongeveer ${n(340_000)} checks is MillionVerifier goedkoper: 1 miljoen checks kosten daar ${usd(449)} en hier ${usd(900)}. Voor ${n(1000)} checks of minder heeft Bouncer een pakket van ${usd(8)}.`,
        `De tijd. MX Probe heeft een limiet van 60 checks per minuut: ${n(10_000)} checks duren iets minder dan 3 uur.`,
      ],
    },
    {
      heading: 'Vergelijk meer dan de prijs',
      body: [
        'De pagina [de beste e-mailverificatie-API’s](/best-email-verification-api) vergelijkt de zes op limieten, statussen en MCP. Elke dienst heeft ook een eigen pagina: [ZeroBounce](/vs/zerobounce), [Hunter](/vs/hunter), [MillionVerifier](/vs/millionverifier), [Emailable](/vs/emailable) en [Bouncer](/vs/bouncer).',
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
    mxprobe: `Pakketten van ${n(10_000)}. Credits verlopen nooit.`,
    millionverifier: `Kleinste pakket ${n(10_000)}. Credits verlopen nooit.`,
    bouncer: 'Betalen naar gebruik. Credits verlopen nooit.',
    emailable: 'Betalen naar gebruik. Credits verlopen nooit.',
    hunter: 'Een abonnement van 12 maanden dat wordt verlengd; credits zijn 12 maanden geldig.',
    zerobounce: `Betalen naar gebruik. Kleinste pakket ${n(2000)}.`,
  },
};
