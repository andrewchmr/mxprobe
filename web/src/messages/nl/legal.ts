// The terms and the privacy policy in Dutch. Same clauses, same order as in ../en/legal.ts.
import type { LegalText } from '@/lib/prose';
import type { Legal } from '../en/legal';

const terms: LegalText = {
  title: 'Gebruiksvoorwaarden',
  description: 'De voorwaarden voor het gebruik van de API en de site van MX Probe.',
  intro:
    'Laatst bijgewerkt op {date}. Bewust in eenvoudige woorden. Als een regel onduidelijk is, schrijf dan naar hello@mxprobe.dev.',
  sections: [
    {
      heading: '1. Wat de dienst is',
      blocks: [
        'MX Probe (“de dienst”, “wij”) is een HTTP-API die controleert of een e-mailadres mail kan ontvangen. De API leest de DNS-records van het domein en vraagt de mailserver van het domein naar de mailbox. Er wordt nooit een bericht naar het adres verstuurd. De dienst wordt geëxploiteerd door de verkoper die op je ontvangstbewijs staat. De commandlinetool, de lokale MCP-server en de engine zijn open source onder de MIT-licentie, en die licentie is daarop van toepassing.',
      ],
    },
    {
      heading: '2. Je account en keys',
      blocks: [
        [
          'Je logt in met een e-mailadres of met een Google-account. Je bent verantwoordelijk voor elke request die met een key van je account wordt gedaan, ook als een agent of een verbonden app die doet.',
          'Houd keys geheim. Trek een key in het dashboard in zodra je denkt dat die is uitgelekt; je kunt direct een nieuwe aanmaken.',
          'Als je een app toestaat om verbinding te maken met je account, krijgt die een eigen key en gebruikt die jouw credits. Je kunt die key op elk moment in het dashboard intrekken.',
          'Eén persoon of één bedrijf per account. Maak niet meer accounts aan om meer gratis checks te krijgen.',
        ],
      ],
    },
    {
      heading: '3. Credits en betaling',
      blocks: [
        [
          'Credits worden vooraf betaald. Eén credit is één gecontroleerd adres. Een adres met een syntaxfout kost niets, een dubbel adres in één call telt één keer, een check waarvan de mailserver niet bereikbaar was, wordt terugbetaald, en een mislukte request kost niets. De actuele tabel staat op [de creditspagina](/docs/credits).',
          'Credits verlopen niet. Het saldo komt nooit onder nul.',
          'Betaling gebeurt per kaart via Stripe. Prijzen zijn in Amerikaanse dollars.',
          'Terugbetalingen: ongebruikte credits van een pakket dat in de afgelopen 14 dagen is gekocht, worden op verzoek terugbetaald. Gebruikte credits worden niet terugbetaald. Als de dienst wordt stopgezet, worden ongebruikte betaalde credits naar rato terugbetaald.',
        ],
      ],
    },
    {
      heading: '4. Aanvaardbaar gebruik',
      blocks: [
        'Je mag adressen controleren waarvoor je een rechtmatige reden hebt om ze te gebruiken. Je mag niet:',
        [
          'De dienst gebruiken om willekeurig adressen van mensen te vinden of te verzamelen, of om spam, fraude of intimidatie voor te bereiden.',
          'Ruwe toegang tot de API doorverkopen, of een dienst draaien waarvan de hoofdfunctie het spiegelen van de API is. Het gebruik van de API binnen je eigen product is toegestaan.',
          'Proberen de rate limits te omzeilen, of de dienst of de mailservers die de dienst bevraagt te verstoren.',
          'De dienst gebruiken waar dat voor jou onwettig zou zijn.',
        ],
        'We kunnen een key of een account dat deze regels overtreedt opschorten, met terugbetaling van ongebruikte betaalde credits, tenzij de overtreding opzettelijk was.',
      ],
    },
    {
      heading: '5. De resultaten',
      blocks: [
        'Een resultaat zegt wat de mailserver op dat moment heeft geantwoord. Het is geen belofte dat een bericht aankomt, en het is geen toestemming om de persoon te schrijven. Jij beslist wat je met een resultaat doet, en je bent verantwoordelijk voor de adressen die je naar de API stuurt, inclusief de rechten van de mensen van wie ze zijn.',
      ],
    },
    {
      heading: '6. Beschikbaarheid en wijzigingen',
      blocks: [
        [
          'De actuele status staat op de [statuspagina](/status). Er is geen uptimegarantie, tenzij je een ondertekende overeenkomst hebt.',
          'Endpoints en prijzen kunnen veranderen. Prijsverhogingen en verwijderde endpoints worden minstens 30 dagen vooraf per e-mail aangekondigd. Al gekochte credits behouden hun waarde in credits.',
          'We kunnen de dienst beëindigen met een opzegtermijn van 60 dagen en een terugbetaling naar rato van ongebruikte betaalde credits.',
        ],
      ],
    },
    {
      heading: '7. Aansprakelijkheid',
      blocks: [
        'De dienst wordt geleverd zoals hij is. Voor zover de wet het toestaat, zijn we niet aansprakelijk voor indirecte schade, gederfde winst of verloren data, en is onze totale aansprakelijkheid voor elke claim beperkt tot het bedrag dat je ons in de 12 maanden vóór de claim hebt betaald. Niets hierin beperkt de aansprakelijkheid bij opzet, bij grove nalatigheid of waar de wet geen beperking toestaat.',
      ],
    },
    {
      heading: '8. Overige bepalingen',
      blocks: [
        [
          'Privacy: zie het [privacybeleid](/privacy).',
          'Op deze voorwaarden is het recht van toepassing van het land van de verkoper die op je ontvangstbewijs staat, waarbij de rechtbanken van dat land bevoegd zijn, tenzij het consumentenrecht in je land anders bepaalt.',
          'Als we deze voorwaarden wijzigen, verandert de datum bovenaan en krijgen klanten met betaalde credits een e-mail. Als je de dienst na 14 dagen blijft gebruiken, betekent dat dat je de wijziging aanvaardt.',
        ],
      ],
    },
  ],
};

const privacy: LegalText = {
  title: 'Privacybeleid',
  description:
    'Wat MX Probe opslaat over jou en over de adressen die je controleert, waarom en hoelang.',
  intro:
    'Laatst bijgewerkt op {date}. De verwerkingsverantwoordelijke is de verkoper die op je ontvangstbewijs staat; contact: hello@mxprobe.dev.',
  sections: [
    {
      heading: 'Wat we opslaan',
      blocks: [
        {
          head: ['Gegevens', 'Waarom', 'Bewaartermijn'],
          rows: [
            [
              'De adressen die je controleert en hun resultaten',
              'Debugging, en vragen over een resultaat',
              '24 uur, daarna verwijderd',
            ],
            [
              'Je e-mailadres',
              'Inlogcodes, je key, mededelingen over je credits en de dienst',
              'Zolang het account bestaat',
            ],
            [
              'Het IP-adres waarmee het account is aangemaakt',
              'De gratis checks worden één keer per IP-adres in 30 dagen gegeven',
              'Zolang het account bestaat',
            ],
            [
              'API-keys als hash, met de eerste tekens en de naam; bij een verbonden app de naam van de app',
              'Authenticatie en de lijst in het dashboard',
              'Zolang het account bestaat',
            ],
            [
              'Apps die zich registreren voor de MCP-server: de naam en de retouradressen die de app opgeeft',
              'Om de app te verbinden en je de naam ervan te tonen',
              '90 dagen als niemand de app toestaat; langer als iemand dat wel doet',
            ],
            [
              'Checks per dag: het aantal requests en resultaten, zonder de adressen',
              'De pagina Gebruik',
              'Zolang het account bestaat',
            ],
            [
              'Credits: gratis checks, aankopen, terugbetalingen, met de Stripe-referentie en het bedrag',
              'Je saldo en de geschiedenis daarvan, bewijs van aankoop',
              'Zolang het account bestaat, en langer waar de boekhoudwetgeving dat vereist',
            ],
            [
              'Inlogcodes als hash, met het adres en het IP-adres waarvandaan de code is aangevraagd',
              'Inloggen, bescherming tegen misbruik',
              '24 uur',
            ],
            [
              'Inloggen met Google: je e-mailadres, tot het inloggen is voltooid',
              'Inloggen',
              'Niet langer dan 20 minuten',
            ],
            [
              'Sessies: een hash van het sessietoken en het IP-adres',
              'Om je ingelogd te houden',
              'Tot je uitlogt, maximaal 30 dagen',
            ],
            [
              'Feedback die je stuurt: het bericht, je adres als je dat opgeeft, het IP-adres',
              'Om die te lezen en te beantwoorden',
              'Tot je ons vraagt die te verwijderen',
            ],
            [
              'Serverlogs met IP-adres, user agent en request-pad',
              'Beveiliging en debugging',
              '30 dagen',
            ],
          ],
        },
        'We verkopen geen gegevens, en we gebruiken de adressen die je controleert nergens anders voor dan voor de check. De serverlogs bevatten de body van een request niet, dus ze bevatten geen gecontroleerd adres en geen key.',
      ],
    },
    {
      heading: 'De adressen die je controleert',
      blocks: [
        'Voor deze adressen treden we op als verwerker, in jouw opdracht. Om een adres te controleren, vraagt onze server het aan de mailserver van het domein, dus die mailserver ziet het adres. Geen enkel ander bedrijf krijgt het. De gehoste MCP-server werkt op dezelfde manier als de API. De gratis check van de commandlinetool en van de lokale MCP-server draait op je eigen machine en stuurt geen adres naar ons.',
      ],
    },
    {
      heading: 'Inloggen met Google',
      blocks: [
        'Als je kiest voor “Doorgaan met Google”, geeft Google ons je e-mailadres door, en dat het is bevestigd. We vragen om niets anders: geen naam, geen contacten en geen toegang tot je mail. We gebruiken het adres alleen om je in te loggen op het account met dat adres, en we bewaren geen token van Google. Google komt te weten dat je bij MX Probe bent ingelogd. Je kunt in plaats van met Google altijd inloggen met een code per e-mail.',
      ],
    },
    {
      heading: 'Wie gegevens voor ons verwerkt',
      blocks: [
        [
          '**OVH**: de server van de API, de database en deze website.',
          '**Stripe**: betalingen. Je kaartgegevens gaan alleen naar Stripe; wij zien ze nooit.',
          '**Resend**: inlogcodes, je key en bevestigingen per e-mail.',
          '**Sequenzy**: de e-mail die zegt dat je credits bijna op zijn.',
          '**Telegram**: meldingen aan de exploitant over een aankoop, een laag aantal credits of feedback. Een melding kan je e-mailadres en de tekst van je feedback bevatten, nooit een adres dat je hebt gecontroleerd.',
          '**Umami**, op onze eigen server: paginastatistieken zonder cookies. Umami registreert de pagina, de verwijzende site, het land, de browser en de schermgrootte, en acties op de site, zoals een stap bij het inloggen of het begin van een betaling. Een actie wordt alleen met vaste codes geregistreerd, nooit met de key, je e-mailadres of tekst die je hebt getypt.',
        ],
      ],
    },
    {
      heading: 'Rechtsgrond',
      blocks: [
        'Overeenkomst, voor alles wat nodig is om je account te beheren en je te factureren. Gerechtvaardigd belang, voor beveiligingslogs, misbruikdetectie en statistieken zonder cookies. Wettelijke verplichting, voor de boekhouding. Deze site plaatst geen cookies. Je browser bewaart de sessie in zijn lokale opslag tot je uitlogt, en ook de taal die je kiest.',
      ],
    },
    {
      heading: 'Je rechten',
      blocks: [
        'Je kunt je keys, je gebruik en je credits op elk moment in het dashboard bekijken. Schrijf naar hello@mxprobe.dev om je account te exporteren of te verwijderen. Bij verwijdering worden het e-mailadres en de keys gewist, en blijft alleen bewaard wat de boekhoudwetgeving vereist. Als je in de EU/EER of het VK bent, kun je ook een klacht indienen bij je toezichthouder voor gegevensbescherming.',
        'Als iemand jouw adres met deze dienst heeft gecontroleerd, is de registratie daarvan na 24 uur verdwenen. Je kunt ons schrijven als je niet wilt dat je adres wordt gecontroleerd.',
      ],
    },
    {
      heading: 'Wijzigingen',
      blocks: [
        'De datum bovenaan verandert bij elke wijziging. Klanten met betaalde credits krijgen een e-mail bij wezenlijke wijzigingen. De regels voor de dienst staan in de [voorwaarden](/terms).',
      ],
    },
  ],
};

export const legal: Legal = {
  translation:
    'Deze vertaling is bedoeld om je te helpen de tekst te begrijpen; alleen de [Engelse versie]({href}) is bindend.',
  terms,
  privacy,
};
