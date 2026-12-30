// The use case pages in Dutch. The rules are in ../en/use-cases.ts.
import type { UseCaseSlug, UseCaseText } from '@/lib/use-cases';
import { facts } from '../facts';

const { n, usd, PACK, PRICE } = facts('nl');
const DEAL = `${PRICE} voor ${PACK} checks`;

export const useCases: Record<UseCaseSlug, UseCaseText> = {
  'ai-agents': {
    title: 'E-mailchecks voor AI-agents',
    short: 'Geef een agent een tool die send, hold of kill zegt voordat hij een adres aanschrijft.',
    lead: 'Een agent die mail verstuurt, heeft een duidelijke instructie nodig, geen score. Eén tool-call geeft send, hold of kill, met de reden.',
    description:
      'Geef een AI-agent een tool voor e-mailverificatie: een MCP-server, een key via de API en één antwoord per adres: send, hold of kill.',
    sections: [
      {
        heading: 'Het probleem',
        body: [
          'Agents vinden adressen op webpagina’s, stellen ze samen uit een naam en een domein, of halen ze uit een oud bestand. Veel daarvan bestaan niet. De bounces komen later, als de agent al met iets anders bezig is, en ze schaden de reputatie van je domein.',
        ],
      },
      {
        heading: 'Hoe het werkt',
        body: [
          'Verbind de gehoste MCP-server. Je logt in en staat de verbinding toe in je browser, en de agent heeft vier tools: `verify_email`, `verify_batch`, `balance` en `buy_credits`.',
          '```text\nclaude mcp add --transport http mxprobe https://api.mxprobe.dev/mcp\n```',
          'Geef de agent daarna één regel: controleer het adres voor elke verzending. `send` betekent versturen. `hold` betekent mij vragen, of een ander kanaal gebruiken. `kill` betekent nooit naar dit adres schrijven. In de [handleiding voor agents](/docs/agents) staat de tekst om te plakken.',
        ],
      },
      {
        heading: 'De key en de betaling',
        body: [
          'De verbinding gebruikt de credits van je account, en je kunt die op elk moment in het dashboard beëindigen. Een agent zonder browser kan zelf een key krijgen: `POST /v1/signup` met jouw adres geeft een key terug, en je krijgt de key ook per mail. De agent kan niet betalen. Als de credits op zijn, bevat het antwoord een betaallink, en de agent laat die aan jou zien.',
          `Een mailboxcheck kost 1 credit, ${DEAL}. Dezelfde server [draait ook op je eigen machine](/docs/mcp) met \`npx mxprobe mcp\`. Daar is de DNS-check gratis en zonder key, en die vindt de domeinen die geen mail kunnen ontvangen.`,
        ],
      },
    ],
  },
  'cold-outreach': {
    title: 'Minder bounces bij cold outreach',
    short: 'Controleer elk adres voor het eerste bericht, zodat bounces je domein niet schaden.',
    lead: 'Mailproviders letten erop hoeveel van je berichten een bounce geven. Controleer elk adres voor het eerste bericht, en verwijder de adressen die geen mail kunnen ontvangen.',
    description: `Controleer adressen voor cold outreach voordat je verstuurt. MX Probe vindt domeinen zonder mailserver en mailboxen die niet bestaan, voor ${PRICE} per ${PACK} checks.`,
    sections: [
      {
        heading: 'Het probleem',
        body: [
          'Dit is de taak waarvoor MX Probe is gemaakt. Een outreach-agent van de maker verstuurde een paar duizend cold e-mails, en honderden daarvan gaven een bounce, sommige pas dagen later. Achteraf hebben we de check op dezelfde lijst uitgevoerd. Die zou ongeveer de helft van de bounces hebben voorkomen, en keurde elk adres goed waar de mail wel was aangekomen.',
          'De andere helft is de eerlijke grens: sommige servers accepteren elk adres en sturen de bounce later. Daarvoor krijg je `hold`.',
        ],
      },
      {
        heading: 'Hoe het werkt',
        body: [
          'Stuur tot 100 adressen in één call naar `POST /v1/verify`. Zet de adressen met `send` in de reeks, en sla de adressen met `kill` over.',
          'Wees voorzichtig met `hold`: verstuur in kleine groepen, let op de bounces en stop als ze komen. Het veld `checks.catch_all` zegt of het domein elk adres accepteert, en `reason` zegt wat de server heeft geantwoord.',
        ],
      },
      {
        heading: 'Wat het kost',
        body: [
          `Eén credit per adres: ${DEAL}. Een reeks met ${n(2000)} nieuwe contacten per maand gebruikt één pakket in vijf maanden. Credits verlopen nooit.`,
          'Een check vertelt je niet of je iemand mag schrijven. Dat hangt af van de wet van het land en van hoe je aan het adres bent gekomen.',
        ],
      },
    ],
  },
  'signup-forms': {
    title: 'Adressen controleren bij de registratie',
    short: 'Vang een typefout in het domein op terwijl de persoon nog op de pagina is.',
    lead: 'Wie het verkeerde adres typt, krijgt je bevestigingsmail nooit. Controleer het adres bij het versturen van het formulier, als het nog te verbeteren is.',
    description:
      'Controleer e-mailadressen in een registratieformulier: vind verkeerde domeinen en ontbrekende mailboxen voordat je het account aanmaakt. Eén call vanaf je server.',
    sections: [
      {
        heading: 'Hoe het werkt',
        body: [
          'Roep `POST /v1/verify` met één adres aan vanaf je server als het formulier binnenkomt. Doe dat nooit vanuit de browser: de key zou voor iedereen zichtbaar zijn.',
          'Toon bij `kill` het veld opnieuw met een korte melding, bijvoorbeeld “Dit adres kan geen mail ontvangen. Klopt het?”. Ga bij `send` en `hold` verder.',
        ],
      },
      {
        heading: 'Regels om echte mensen niet te weigeren',
        body: [
          'Weiger een `hold` niet. Veel bedrijfsdomeinen accepteren elk adres, en sommige servers vragen een onbekende afzender om later terug te komen. Achter elk van die adressen kan een echt mens zitten.',
          'Stel een tijdslimiet in voor de call, en accepteer het adres als het antwoord te laat is of als de API faalt. Een formulier mag niet afhankelijk zijn van een andere dienst.',
          'Blijf je bevestigingsmail sturen. De check zegt dat de mailbox bestaat, niet dat die van deze persoon is.',
        ],
      },
      {
        heading: 'Kosten en limieten',
        body: [
          `Eén credit per adres: ${DEAL}. Een adres met een syntaxfout is gratis. Een account heeft 60 checks per minuut, met maximaal 100 tegelijk. Schrijf ons als je formulier er meer krijgt.`,
        ],
      },
    ],
  },
  'list-cleaning': {
    title: 'Een oude e-maillijst opschonen',
    short: 'Vind de dode adressen in een oude lijst voordat je die weer gebruikt.',
    lead: 'Mensen wisselen van baan en bedrijven sluiten. Controleer een oude lijst één keer voordat je ernaar verstuurt, en verwijder wat dood is.',
    description: `Schoon een oude e-maillijst op vanaf de commandline of via de API: verwijder dode domeinen gratis en controleer daarna de mailboxen voor ${PRICE} per ${PACK}.`,
    sections: [
      {
        heading: 'Hoe het werkt',
        body: [
          'Begin met de gratis stap. De commandlinetool controleert elk domein in DNS op je eigen machine, zonder key, en vindt de domeinen die geen mail kunnen ontvangen.',
          '```text\nnpx mxprobe check --file list.txt\n```',
          'Controleer daarna de mailboxen die overblijven: stuur groepen van 100 adressen naar `POST /v1/verify`. Op de pagina over [batchchecks](/docs/batch) staat een lus die je kunt kopiëren. Voor een lijst van maximaal 100 adressen doet `--hosted` beide stappen in één commando, en de dode domeinen gebruiken geen credits.',
        ],
      },
      {
        heading: 'Hoelang het duurt',
        body: [
          `Een account heeft 60 checks per minuut. ${n(1000)} adressen duren ongeveer 17 minuten, ${n(10_000)} iets minder dan 3 uur en ${n(100_000)} ongeveer 28 uur. Krijg je een 429 als antwoord, wacht dan de tijd in \`retry_after_seconds\` en stuur dezelfde groep opnieuw: een geweigerde call kost niets.`,
          'Er is geen bestandsupload. Heb je één heel groot bestand en wil je het resultaat binnen een uur, dan is [een andere dienst](/best-email-verification-api) een betere keuze.',
        ],
      },
      {
        heading: 'Wat het kost',
        body: [
          `Een lijst met ${n(50_000)} adressen is 5 pakketten: ${usd(45)}, eenmalig. Hetzelfde adres twee keer in één call telt één keer. Als een server niet bereikbaar was, wordt de check terugbetaald.`,
        ],
      },
    ],
  },
  'crm-data': {
    title: 'De adressen in je CRM actueel houden',
    short: 'Controleer contacten volgens een schema, en markeer wie het bedrijf heeft verlaten.',
    lead: 'Een contact dat vorig jaar klopte, kan vandaag dood zijn. Controleer elke week een deel van je CRM, en markeer wat er is veranderd.',
    description:
      'Controleer CRM-contacten volgens een schema met een e-mailverificatie-API, en markeer de mailboxen die niet meer bestaan.',
    sections: [
      {
        heading: 'Hoe het werkt',
        body: [
          'Draai elke week een script. Neem de contacten die je de afgelopen 6 maanden niet hebt gecontroleerd, stuur ze in groepen van 100 naar `POST /v1/verify`, en sla `action`, `reason` en de datum op bij het contact.',
          'Als een contact van `send` naar `kill` gaat, is de persoon waarschijnlijk vertrokken. Dat is een signaal voor de accountmanager, niet alleen voor de mailtool.',
        ],
      },
      {
        heading: 'Wat je opslaat',
        body: [
          'Sla de `action` en de datum op. Verwijder een contact niet bij een `kill`: de persoon bestaat nog, alleen de mailbox niet. Controleer een `hold` na een paar dagen opnieuw, want een server die vroeg om te wachten, kan later wel een antwoord geven.',
        ],
      },
      {
        heading: 'Wat het kost',
        body: [
          `${n(20_000)} contacten, twee keer per jaar gecontroleerd, zijn ${n(40_000)} checks: 4 pakketten, ${usd(36)} per jaar. ${DEAL}, en credits verlopen nooit.`,
        ],
      },
    ],
  },
  'lead-generation': {
    title: 'Geraden adressen bevestigen',
    short: 'Je kent de naam en het bedrijf. Ontdek welke vorm van het adres bestaat.',
    lead: 'Je kent de naam en het domein, maar niet de vorm van het adres. Controleer de gebruikelijke vormen, en gebruik de vorm die de mailserver accepteert.',
    description:
      'Controleer geraden zakelijke e-mailadressen: stuur de gebruikelijke naampatronen in één call en houd het adres over dat de mailserver accepteert.',
    sections: [
      {
        heading: 'Hoe het werkt',
        body: [
          'Maak de gebruikelijke vormen: `anna.smith@`, `asmith@`, `anna@` enzovoort. Stuur ze in één call. Als er één `send` is en de andere `kill` zijn, heb je het adres.',
          'Als ze allemaal `hold` zijn en `checks.catch_all` `true` is, accepteert het domein elk adres, en kan geen enkele check je vertellen welke vorm klopt. Verstuur niet naar allemaal. Gebruik een ander kanaal.',
        ],
      },
      {
        heading: 'Wat het kost',
        body: [
          `Elke vorm is één check. 6 vormen voor ${n(1000)} mensen zijn ${n(6000)} credits: minder dan één pakket, ${DEAL}. Als het domein geen mailserver heeft, vindt de gratis DNS-check van de commandlinetool dat voordat je een credit gebruikt.`,
        ],
      },
      {
        heading: 'Regels',
        body: [
          'Een adres van een persoon is in veel landen een persoonsgegeven, ook als je het hebt geraden. Zorg dat je een reden hebt om het te gebruiken, vertel de persoon hoe je eraan komt, en stop als die daarom vraagt.',
        ],
      },
    ],
  },
  newsletters: {
    title: 'Een nieuwsbrieflijst controleren voor een grote verzending',
    short:
      'Verwijder de dode adressen voor een grote verzending, en betaal je mailtool voor minder contacten.',
    lead: 'De meeste mailtools rekenen per contact, en ze letten op je bouncepercentage. Verwijder de dode adressen voor een grote verzending.',
    description:
      'Controleer nieuwsbriefabonnees voor een grote verzending: verwijder dode mailboxen, bescherm je bouncepercentage en betaal voor minder contacten.',
    sections: [
      {
        heading: 'Hoe het werkt',
        body: [
          'Exporteer de abonnees die al een paar maanden geen bericht hebben geopend. Bij hen is een dode mailbox waarschijnlijk. Controleer ze in groepen van 100, en verwijder de adressen met `kill` van de lijst.',
          'Houd de adressen met `hold` als de persoon het adres bij de aanmelding heeft bevestigd. Een bevestigd adres op een catch-all-domein is een echt adres.',
        ],
      },
      {
        heading: 'Voordat je in een nieuwe tool importeert',
        body: [
          'Een nieuwe mailtool let goed op je eerste verzendingen. Controleer de lijst vóór de import, zodat de eerste verzending weinig bounces heeft.',
        ],
      },
      {
        heading: 'Wat het kost',
        body: [
          `${DEAL}. Voor een lijst van ${n(25_000)} heb je 3 pakketten nodig, ${usd(27)}, en dan blijven er ${n(5000)} checks over.`,
        ],
      },
    ],
  },
  'import-checks': {
    title: 'Bestanden controleren die je klanten importeren',
    short: 'Je klanten importeren contacten in je product. Toon ze eerst de foute rijen.',
    lead: 'Je klanten importeren contacten in je product, en jouw domein verstuurt de mail. Toon ze de foute rijen voordat de import klaar is.',
    description:
      'Controleer geïmporteerde contacten binnen je eigen product: roep voor elk bestand de e-mailverificatie-API aan en toon de rijen die geen mail kunnen ontvangen.',
    sections: [
      {
        heading: 'Hoe het werkt',
        body: [
          'Als een klant een bestand uploadt, stuur je de adressen in groepen van 100 naar `POST /v1/verify` vanuit een achtergrondtaak. Toon de rijen met `kill` samen met de `reason`, een zin die een mens kan lezen.',
          'De gratis DNS-check is er ook als library: `mxprobe-core` draait zonder key in je eigen Node-proces, en vindt dode domeinen voordat je een credit gebruikt.',
        ],
      },
      {
        heading: 'Eén key voor elk deel van je product',
        body: [
          'Een account heeft maximaal 10 keys, en die gebruiken allemaal één saldo. Maak één key voor productie en één voor tests, dan kun je de ene intrekken zonder dat de andere stopt. De pagina [Gebruik](/dashboard/usage) toont de checks per dag.',
        ],
      },
      {
        heading: 'Limieten',
        body: [
          'De limiet van 60 checks per minuut geldt voor het account, niet voor een key. Importeren je klanten grote bestanden, zet de calls dan in een wachtrij en gebruik `retry_after_seconds`. Schrijf ons als je meer nodig hebt.',
        ],
      },
    ],
  },
};
