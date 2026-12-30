// The comparison pages in French. The rules are in ../en/compare.ts.
import type { CompareText } from '@/lib/compare';
import { facts } from '../facts';

const { n, usd, FREE, PRICE, PACK } = facts('fr');

export const compare: CompareText = {
  services: {
    zerobounce: {
      bestFor: 'signaler les spam traps et suivre la délivrabilité',
      expire:
        '2 ans après le dernier achat, pour les clients inscrits après le 1er juin 2026 ([conditions](https://www.zerobounce.net/terms-of-use))',
      free: '100 par mois, avec un domaine d’entreprise',
      catchAll: 'un statut à part ; une étape supplémentaire peut en résoudre une partie',
      notSure: '`unknown` n’est pas facturé',
      mcp: '[oui, hébergé](https://www.zerobounce.net/mcp)',
      key: 'dans le tableau de bord',
      limits: `[${n(80_000)} requêtes en 10 secondes](https://www.zerobounce.net/docs/api-dashboard/api-rate-limits)`,
      batch: '100 adresses dans un appel par lot ; des fichiers avec l’API de fichiers',
      retention: '30 jours au maximum',
      strengths: [
        'ZeroBounce signale les spam traps connus et les personnes qui se plaignent, avec un statut pour chacun. MX Probe ne le fait pas.',
        'Il a des outils autour de la délivrabilité : tests de placement en boîte de réception, warmup, surveillance des listes de blocage et de DMARC.',
        'Vous pouvez importer un fichier dans le tableau de bord.',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch-all`, `unknown`', '`hold`'],
        ['`spamtrap`, `abuse`, `do_not_mail`', 'pas d’équivalent : MX Probe ne les connaît pas'],
      ],
      priceNote:
        'La page des tarifs de ZeroBounce dit aussi que les crédits n’expirent jamais. Les conditions contiennent la règle pour les nouveaux clients ; le tableau suit donc les conditions.',
    },
    hunter: {
      bestFor: 'trouver des adresses et les vérifier au même endroit',
      expire: '12 mois ([Data Platform](https://hunter.io/data-platform))',
      free: '50 crédits par mois, jusqu’à 100 vérifications',
      catchAll: 'un statut à part, `accept_all`',
      notSure: '`unknown` n’est pas facturé',
      mcp: '[oui, hébergé](https://hunter.io/api-documentation/v2)',
      key: 'dans le tableau de bord ; d’autres clés par API avec une clé que vous avez déjà',
      limits: '[10 par seconde, 300 par minute](https://hunter.io/api-documentation/v2)',
      batch: `1 adresse par appel ; jusqu’à ${n(100_000)} dans l’outil de traitement en masse`,
      retention:
        '15 mois pour les résultats payants du traitement en masse ; d’autres règles pour les autres données ([politique de confidentialité](https://hunter.io/privacy-policy))',
      strengths: [
        'Hunter trouve des adresses, il ne fait pas que les vérifier, et il montre les pages publiques où il a vu une adresse.',
        'Il a des séquences d’e-mails, des intégrations avec des CRM, une extension de navigateur et un module complémentaire pour Google Sheets.',
        'Il a un outil de traitement en masse avec import de fichier.',
      ],
      map: [
        ['`valid`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`accept_all`, `unknown`', '`hold`'],
        ['`webmail`', '`send`, `hold` ou `kill` : MX Probe interroge aussi ces serveurs'],
        ['`disposable`', 'pas d’équivalent : MX Probe ne les signale pas dans une vérification'],
      ],
      priceNote:
        'Les prix de Hunter correspondent à un forfait Data Platform avec des crédits de vérification uniquement. Il se paie en une fois pour 12 mois et se renouvelle jusqu’à ce que vous l’annuliez ; Hunter dit ne pas avoir de paiement à l’usage.',
      summary:
        'Hunter trouve des adresses, il ne fait pas que les vérifier, et il montre les pages publiques où il a vu une adresse. Il a des séquences d’e-mails, des intégrations avec des CRM, une extension de navigateur et un module complémentaire pour Google Sheets. Il a un outil de traitement en masse avec import de fichier.',
    },
    millionverifier: {
      bestFor: 'les gros fichiers à bas prix',
      expire: 'jamais',
      free: '100, une seule fois',
      catchAll: 'un statut à part ; le crédit est rendu par défaut',
      notSure: 'le crédit d’un `unknown` est rendu par défaut',
      mcp: 'non trouvé',
      key: 'dans le tableau de bord',
      limits:
        '[160 requêtes par seconde](https://help.millionverifier.com/email-verification-api/real-time-api)',
      batch: 'des fichiers jusqu’à 1 million d’adresses',
      retention: '30 jours pour les fichiers importés',
      strengths: [
        `Au-delà d’environ ${n(330_000)} adresses, MillionVerifier coûte moins cher : ${n(500_000)} vérifications y coûtent ${usd(299)}, contre ${usd(450)} ici, et 1 million y coûte ${usd(449)}, contre ${usd(900)} ici.`,
        'Il rend par défaut le crédit pour les résultats catch-all et inconnus. MX Probe facture un `hold`, et ne rembourse que si le serveur était injoignable.',
        'Vous pouvez importer un fichier jusqu’à 1 million d’adresses, et l’API est beaucoup plus rapide.',
        'Il a plus de 40 intégrations, et une vérification quotidienne des nouveaux contacts dans Mailchimp, HubSpot et ActiveCampaign.',
      ],
      map: [
        ['`ok`', '`send`'],
        ['`invalid`', '`kill`'],
        ['`catch_all`, `unknown`, `error`', '`hold`'],
        ['`disposable`', 'pas d’équivalent : MX Probe ne les signale pas dans une vérification'],
      ],
      priceNote:
        'Si une grande partie de votre liste se trouve sur des domaines catch-all, les crédits rendus font baisser le prix réel de MillionVerifier par rapport au tableau.',
      summary: `Au-delà d’environ ${n(330_000)} adresses, MillionVerifier coûte moins cher que MX Probe : 1 million de vérifications y coûte ${usd(449)}, contre ${usd(900)} ici. Il rend par défaut le crédit pour les résultats catch-all et inconnus. Vous pouvez importer un fichier jusqu’à 1 million d’adresses. Il a plus de 40 intégrations, et une vérification quotidienne des nouveaux contacts dans Mailchimp, HubSpot et ActiveCampaign.`,
    },
    emailable: {
      bestFor: 'les équipes avec beaucoup d’intégrations',
      expire: 'jamais',
      free: '250, une seule fois',
      catchAll: 'dans `risky`, avec le champ `accept_all`',
      notSure: 'le crédit d’un `unknown` est rendu',
      mcp: 'non trouvé ; il a une CLI et une skill pour les agents de code',
      key: 'dans le tableau de bord',
      limits: '[25 requêtes par seconde](https://emailable.com/docs/api/rate-limits/)',
      batch: `${n(50_000)} adresses dans un lot par API`,
      retention: '30 jours au maximum ; vous pouvez choisir une durée plus courte',
      strengths: [
        'Emailable a des rapports de placement en boîte de réception et une surveillance des listes de blocage.',
        'Vous pouvez importer un fichier dans le tableau de bord, et il a beaucoup d’intégrations.',
        'Il donne plus de vérifications gratuites au départ : 250.',
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`, `unknown`', '`hold`'],
      ],
      priceNote: `La page des tarifs d’Emailable affiche la monnaie locale. Les prix en dollars pour ${n(10_000)} et ${n(100_000)} viennent de sa [propre page de comparaison](https://emailable.com/compare/bouncer/).`,
      summary:
        'Emailable a des rapports de placement en boîte de réception et une surveillance des listes de blocage. Vous pouvez importer un fichier dans le tableau de bord, et il a beaucoup d’intégrations. Il donne plus de vérifications gratuites au départ : 250.',
    },
    bouncer: {
      bestFor: 'des données dans l’UE et des scores de risque',
      expire: 'jamais',
      free: '100, une seule fois',
      catchAll: 'dans `risky`, avec le champ `domain.acceptAll`',
      notSure: '`unknown` n’est pas facturé',
      mcp: '[oui, hébergé](https://www.usebouncer.com/email-verification-mcp-server/)',
      key: 'dans le tableau de bord',
      limits: `[${n(1000)} requêtes par minute](https://docs.usebouncer.com/api-reference/real-time/verify-email)`,
      batch: `${n(100_000)} adresses dans un lot`,
      retention: 'jusqu’à 60 jours, puis anonymisation',
      strengths: [
        'Son contrôle de toxicité donne un score aux adresses qui étaient dans une fuite de données, qui figurent dans de nombreuses listes ou qui peuvent être des spam traps.',
        'Bouncer traite et conserve les données dans l’UE ([DPA](https://www.usebouncer.com/dpa/)).',
        `Vous pouvez acheter un petit pack : ${n(1000)} pour ${usd(8)}.`,
      ],
      map: [
        ['`deliverable`', '`send`'],
        ['`undeliverable`', '`kill`'],
        ['`risky`, `unknown`', '`hold`'],
      ],
      priceNote: 'Bouncer vend ses outils de délivrabilité séparément des crédits de vérification.',
      summary: `Son contrôle de toxicité donne un score aux adresses qui étaient dans une fuite de données, qui figurent dans de nombreuses listes ou qui peuvent être des spam traps. Bouncer traite et conserve les données dans l’UE ([DPA](https://www.usebouncer.com/dpa/)). Vous pouvez acheter un petit pack : ${n(1000)} pour ${usd(8)}.`,
    },
  },

  words: {
    checks: '{n} vérifications',
    sizeFor: '{n} pour {price}',
    never: 'jamais',
    mcpOurs: 'oui, hébergé, et sur votre machine',
    notSureOurs: 'un `hold` coûte 1 crédit, remboursé si le serveur est injoignable',
    catchAllOurs: '`hold`, 1 crédit',
    service: 'Service',
    bestFor: 'Idéal pour',
    expire: 'Expiration des crédits',
    mcp: 'Serveur MCP',
    catchAll: 'Domaine catch-all',
    notSure: 'Pas de réponse certaine',
    bestForOurs: 'les agents et les petites intégrations claires',
    moreAbout: 'En savoir plus : [MX Probe vs {name}]({href}).',
  },

  versus: {
    short: 'vs {name}',
    title: 'MX Probe vs {name}',
    lead: 'Deux API de vérification d’e-mails côte à côte. Les informations sur {name} viennent de ses propres pages, lues le {date}. Nous éditons MX Probe : vérifiez donc ce qui compte pour vous.',
    description: `Comparatif MX Probe et {name} : prix pour ${n(10_000)} et ${n(100_000)} vérifications, expiration des crédits, résultats catch-all et inconnus, limites de débit, MCP, et ce que {name} fait mieux.`,
    same: {
      heading: 'Ce qui est identique',
      body: 'Les deux vérifient la syntaxe, le domaine et la boîte mail, et les deux interrogent le serveur de messagerie sans envoyer de message. Les deux ont une API HTTP avec une clé, et un tableau de bord avec l’utilisation et le solde. Aucun des deux ne peut dire avec certitude si une boîte mail précise existe sur un domaine catch-all à partir de la seule réponse du serveur de messagerie.',
    },
    different: {
      heading: 'Ce qui est différent',
      answer: ['Réponse', '`send`, `hold` ou `kill`, et la raison en une phrase'],
      catchAll: ['Domaine catch-all', '`hold`, avec `catch_all: true`'],
      notSure: 'Pas de réponse certaine',
      key: ['Clé API', 'dans le tableau de bord, ou un appel à `POST /v1/signup`'],
      mcp: [
        'Serveur MCP',
        '[oui, hébergé](/docs/mcp), et sur votre machine avec `npx mxprobe mcp`',
      ],
      limits: ['Limite de débit', '60 vérifications par minute pour un compte'],
      batch: ['Taille d’un appel', '100 adresses ; pas d’import de fichier'],
      retention: ['Conservation des adresses vérifiées', '24 heures'],
      freeCheck: [
        'Vérification gratuite du domaine, sans clé',
        'oui, avec la CLI open source',
        'non trouvé',
      ],
    },
    prices: {
      heading: 'Prix',
      smallest: 'Plus petit achat',
      free: ['Gratuit', `${FREE}, une seule fois`],
      expire: 'Expiration des crédits',
      after:
        'Le [calculateur de coût](/email-verification-cost-calculator) donne le prix pour votre propre volume.',
    },
    better: 'Quand {name} est le meilleur choix',
    moving: {
      heading: 'Passer à MX Probe',
      body: 'L’API a un seul appel : `POST /v1/verify` avec `{"emails": [...]}` et `Authorization: Bearer <key>`. Le résultat de chaque adresse contient `action`, `verdict`, `reason` et `checks`. Voici à quoi correspondent ici les résultats de {name} :',
      after: `Chaque nouveau compte a ${FREE} vérifications gratuites, sans carte. Cela suffit pour passer les mêmes adresses dans les deux services et comparer les réponses avant de changer. Le [démarrage rapide](/docs) contient la première requête.`,
    },
  },

  best: {
    title: 'Les meilleures API de vérification d’e-mails en 2026',
    lead: 'Six services, comparés sur le prix, les résultats incertains, les limites et MCP. Nous éditons MX Probe, et il est premier ici pour un seul usage : des vérifications depuis un agent ou du code, à bas prix. Les informations ont été relevées le {date}.',
    description: `Les meilleures API de vérification d’adresses e-mail en 2026 : MX Probe, MillionVerifier, Bouncer, Emailable, Hunter et ZeroBounce comparés sur le prix pour ${n(10_000)} et ${n(100_000)} vérifications, l’expiration des crédits, les résultats catch-all et MCP.`,
    list: {
      heading: 'La liste courte',
      after:
        'Les prix sont les prix catalogue pour un achat de ce volume, en dollars américains, sans remise. Le prix de Hunter correspond à un forfait de 12 mois qui se renouvelle.',
    },
    choose: {
      heading: 'Comment choisir',
      body: [
        'Vous vérifiez les adresses une par une depuis du code ou un agent ? Alors une réponse claire, un petit minimum d’achat et un serveur MCP comptent plus qu’une page d’import. MX Probe, Bouncer, Hunter et ZeroBounce ont un serveur MCP hébergé.',
        `Vous nettoyez un seul gros fichier et rien d’autre ? Prenez un service avec import de fichier. MillionVerifier accepte un fichier jusqu’à 1 million d’adresses, et il rend le crédit pour les résultats catch-all et inconnus. À partir d’environ ${n(340_000)} vérifications, il a aussi le prix le plus bas des six. MX Probe n’a pas d’import, et à 60 vérifications par minute, une liste de ${n(100_000)} prend un peu plus d’une journée.`,
        'Vous vous inquiétez des spam traps et des personnes qui se plaignent ? ZeroBounce a un statut pour eux, et Bouncer a un score. Aucun service ne les trouve tous.',
        'Vous n’avez pas encore les adresses ? Hunter les trouve et les vérifie au même endroit.',
      ],
    },
    uncertain: {
      heading: 'Ce que vous payez quand la réponse n’est pas certaine',
      body: [
        'Chaque liste contient des adresses sans réponse certaine : le domaine accepte tout, ou le serveur ne parle pas à la sonde. Comparez cette règle, pas seulement le prix catalogue.',
      ],
    },
    limits: {
      heading: 'Ce qu’aucun service ne peut faire',
      body: [
        'Une API pose au serveur de messagerie la même question qu’un expéditeur. Certains serveurs répondent oui à toutes les adresses, d’autres refusent de parler à un ordinateur inconnu, et d’autres demandent de réessayer plus tard. Dans ces cas, une réponse honnête est « pas certain ». Regardez comment un service nomme cette réponse, et ce qu’elle coûte.',
        'Une boîte mail qui existe n’est pas non plus une autorisation d’y écrire. Vérifiez les règles du pays de la personne.',
      ],
    },
  },

  alternatives: {
    title: 'Alternatives à ZeroBounce en 2026',
    lead: 'Cinq services qui peuvent faire le travail de ZeroBounce, et quand rester chez lui. Nous éditons MX Probe, l’un des cinq. Les informations ont été relevées le {date}.',
    description: `Cinq alternatives à ZeroBounce en 2026 : MX Probe, MillionVerifier, Bouncer, Emailable et Hunter, avec les prix pour ${n(10_000)} et ${n(100_000)} vérifications, l’expiration des crédits, et les cas où ZeroBounce est le meilleur choix.`,
    prices: {
      heading: 'Les prix',
      body: `ZeroBounce coûte {p10} pour ${n(10_000)} vérifications et {p100} pour ${n(100_000)}. Les cinq alternatives coûtent toutes moins cher pour ${n(10_000)} vérifications, et quatre des cinq coûtent moins cher pour ${n(100_000)}.`,
    },
    ours: `Un appel donne \`send\`, \`hold\` ou \`kill\` avec la raison : un agent n’a donc pas à interpréter un score. ${PACK} vérifications coûtent ${PRICE}, le prix catalogue le plus bas des six à ce volume, et les crédits n’expirent jamais. MX Probe n’a ni import de fichier ni signalement des spam traps, et sa limite est de 60 vérifications par minute.`,
    stay: {
      heading: 'Quand rester chez ZeroBounce',
      body: 'Restez si vous utilisez ses statuts spam trap et abuse, ses tests de placement en boîte de réception ou son warmup. Ce sont les parties qu’un vérificateur moins cher ne remplace pas. La page [MX Probe vs ZeroBounce](/vs/zerobounce) contient le tableau complet et montre à quoi correspondent les statuts ici.',
    },
  },
};
