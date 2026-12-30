// The text pages in French. The rules are in ../en/pages.ts.
import type { ProseText } from '@/lib/prose';
import type { Pages } from '../en/pages';
import { facts } from '../facts';

const { n, usd, usd2, FREE, PACK, PRICE, PER_1000 } = facts('fr');

const about: ProseText = {
  title: 'À propos de MX Probe',
  lead: 'Ce que c’est, pourquoi le service existe, et ce qu’il ne fait pas.',
  description:
    'Ce qu’est MX Probe, pourquoi le service existe, comment fonctionne la facturation, et ce qu’une API de vérification d’e-mails ne peut pas vous dire.',
  sections: [
    {
      heading: 'Ce que c’est',
      body: [
        'MX Probe est une API de vérification d’adresses e-mail. Vous envoyez une adresse et vous recevez une instruction : `send`, `hold` ou `kill`, avec la raison en une phrase. Derrière, il y a deux étapes : une vérification du domaine dans le DNS, et une question sur la boîte mail au serveur de messagerie du domaine. Le service se vend en packs prépayés : un crédit correspond à une adresse vérifiée, les crédits n’expirent jamais, et il n’y a pas d’abonnement.',
        'Il est conçu pour deux types d’utilisateurs : les développeurs qui veulent une réponse claire et non un score, et les agents IA, qui peuvent obtenir une clé en un appel, utiliser un [serveur MCP](/docs/mcp) et lire le [document OpenAPI](https://mxprobe.dev/openapi.json). Le moteur et l’outil en ligne de commande sont open source sur [GitHub](https://github.com/andrewchmr/mxprobe), sous licence MIT.',
      ],
    },
    {
      heading: 'Pourquoi le service existe',
      body: [
        'Un agent de prospection de l’auteur a envoyé quelques milliers d’e-mails à froid, et des centaines sont revenus en bounce, parfois plusieurs jours plus tard. Une partie de ces adresses se trouvait sur des domaines qui ne peuvent recevoir aucun e-mail : une vérification d’une seconde suffit à le voir. Les autres étaient des boîtes mail qui n’existaient plus.',
        'Le vérificateur, passé ensuite sur la même liste, aurait évité environ la moitié des bounces, et il a laissé passer toutes les adresses où le message était bien arrivé. C’est la règle du produit : un `kill` exige une preuve. Si le serveur de messagerie refuse la sonde, demande de réessayer plus tard ou accepte toutes les adresses, la réponse est `hold` avec la raison, pas une supposition.',
      ],
    },
    {
      heading: 'Comment fonctionne la facturation',
      body: [
        `Les ${FREE} premières vérifications sont gratuites, sans carte. Ensuite, vous achetez des packs : ${PACK} vérifications pour ${PRICE}. Tous les packs s’ajoutent à un même solde, que toutes les clés du compte utilisent. Une adresse avec une erreur de syntaxe ne coûte rien, un doublon dans un appel compte une seule fois, et une vérification dont le serveur de messagerie était injoignable est remboursée. Le solde s’arrête à zéro : l’API répond 402 avec un lien pour acheter d’autres crédits, et il n’y a jamais de facture pour un dépassement.`,
        'Tous les prix et toutes les règles sont sur la [page des tarifs](/pricing).',
      ],
    },
    {
      heading: 'Ce que ce n’est pas',
      body: [
        'Ce n’est pas un outil de nettoyage de listes avec import de fichier : vous l’appelez depuis du code, un shell ou un agent. Il ne trouve pas d’adresses. Il ne signale ni les spam traps ni les personnes qui se plaignent. Il ne peut pas dire si une boîte mail précise existe sur un domaine catch-all, car un tel domaine accepte toutes les adresses ; aucun service ne peut le savoir à partir du seul serveur de messagerie.',
        'Il ne vous dit pas non plus si vous avez le droit d’écrire à une personne. Une boîte mail qui existe n’est pas une autorisation.',
      ],
    },
  ],
};

const contact: ProseText = {
  title: 'Contact',
  lead: 'Une seule adresse pour tout : hello@mxprobe.dev. C’est une personne qui vous lit.',
  description:
    'Comment joindre MX Probe : hello@mxprobe.dev pour les questions, les remboursements, les limites et les signalements de sécurité, et un formulaire pour donner votre avis.',
  sections: [
    {
      heading: 'E-mail',
      body: [
        'Écrivez à [hello@mxprobe.dev](mailto:hello@mxprobe.dev). Votre message arrive à une personne, pas dans une file d’attente. Questions avant l’achat, remboursements, verdict erroné, limite de débit plus élevée, factures : tout va au même endroit.',
        'Si un verdict vous semble faux, joignez la réponse complète de l’API pour cette adresse et l’heure. Le champ `reason` dit ce que le serveur de messagerie a répondu. Les adresses sont supprimées de notre journal après 24 heures : écrivez donc le jour même si vous le pouvez.',
      ],
    },
    {
      heading: 'Avant d’écrire',
      body: [
        'Si l’API répond par des erreurs, consultez d’abord la [page de statut](/status), ou lisez [api.mxprobe.dev/status](https://api.mxprobe.dev/status) pour les mêmes chiffres en JSON.',
        'Les prix, les crédits, les endpoints et les limites sont dans la [documentation](/docs), et en un seul fichier dans [llms-full.txt](https://mxprobe.dev/llms-full.txt) si vous voulez tout donner à un agent.',
      ],
    },
    {
      heading: 'Remboursements',
      body: [
        'Les crédits inutilisés d’un pack acheté au cours des 14 derniers jours sont remboursés sur demande. Envoyez la demande à hello@mxprobe.dev depuis l’adresse du compte.',
      ],
    },
    {
      heading: 'Sécurité',
      body: [
        'Signalez une vulnérabilité à hello@mxprobe.dev. La politique lisible par une machine se trouve dans [security.txt](https://mxprobe.dev/.well-known/security.txt). Merci de ne pas lancer de tests de charge contre l’API de production ; demandez d’abord.',
      ],
    },
  ],
};

const pricing: ProseText = {
  title: `Tarifs : ${PRICE} les ${PACK} vérifications`,
  lead: `Des packs prépayés. Un crédit correspond à une adresse vérifiée. Les ${FREE} premières vérifications sont gratuites, et les crédits n’expirent jamais.`,
  description: `Tarifs de MX Probe : ${FREE} vérifications gratuites, puis ${PRICE} les ${PACK} vérifications d’e-mails (${PER_1000} les ${n(1000)}). Un seul paiement, pas d’abonnement, les crédits n’expirent jamais.`,
  sections: [
    {
      heading: 'Packs',
      body: [
        `Un pack contient ${PACK} vérifications pour ${PRICE}. Le prix d’une vérification est le même quel que soit le volume : il n’y a donc aucune raison d’acheter plus que nécessaire. Un paiement comprend de 1 à 100 packs. Tous les packs s’ajoutent à un même solde, que toutes les clés du compte utilisent. Il n’y a ni abonnement ni limite mensuelle.`,
      ],
    },
    {
      heading: 'Ce que coûte un élément',
      body: [
        'Vous payez une vérification, pas une requête. Un appel avec 100 adresses coûte 100 crédits.',
      ],
      table: {
        head: ['Élément', 'Crédits'],
        rows: [
          ['Adresse dont la syntaxe est valide : `send`, `hold` ou `kill`', '1'],
          ['Adresse avec une erreur de syntaxe', '0'],
          ['La même adresse une deuxième fois dans un appel', '0'],
          [
            'Adresse dont le serveur de messagerie était injoignable',
            '1, remboursé dans la même réponse',
          ],
          ['Requête qui échoue (tout statut autre que 200)', '0'],
          ['Vérification DNS sur votre propre machine, avec la CLI ou le serveur MCP local', '0'],
        ],
      },
    },
    {
      heading: 'Ce qui est gratuit',
      body: [
        `Vos ${FREE} premières vérifications : une fois par adresse IP en 30 jours et une fois par domaine d’entreprise, sans carte.`,
        'La vérification DNS dans l’[outil en ligne de commande](/docs/cli) et dans le [serveur MCP local](/docs/mcp). Elle s’exécute sur votre machine, ne demande pas de clé et trouve les domaines qui ne peuvent pas recevoir d’e-mails. Avec `--hosted`, seules les adresses qui passent cette vérification utilisent des crédits.',
      ],
    },
    {
      heading: 'Limites de débit',
      body: [
        `Chaque compte a droit à 60 vérifications par minute. Un appel accepte jusqu’à 100 adresses. Au-delà de la limite, l’API répond 429 avec un en-tête \`Retry-After\` et ne facture rien. À cette vitesse, ${PACK} vérifications prennent un peu moins de 3 heures. Écrivez à [hello@mxprobe.dev](mailto:hello@mxprobe.dev) s’il vous en faut plus.`,
      ],
    },
    {
      heading: 'Exemples',
      body: [
        `Un formulaire d’inscription avec ${n(3000)} nouvelles adresses par mois : un pack à ${PRICE} dure plus de 3 mois.`,
        `Un agent de prospection qui vérifie 500 adresses par jour ouvré, 22 jours par mois : ${n(11_000)} crédits, soit ${usd2(9.9)} par mois.`,
        `Une ancienne liste de ${n(50_000)} contacts : 5 packs, ${usd(45)}, une seule fois.`,
        'Le [calculateur de coût](/email-verification-cost-calculator) donne le prix pour votre propre volume chez six services.',
      ],
    },
    {
      heading: 'Paiement et remboursements',
      body: [
        'Achetez un pack dans le [tableau de bord](/dashboard/billing), avec `npx mxprobe buy`, ou avec le lien de paiement que donne l’API. Le paiement par carte passe par Stripe, et les crédits arrivent dès que Stripe confirme le paiement, en général en quelques secondes. Les prix sont en dollars américains.',
        'Un agent ne peut pas payer. Quand le solde est à zéro, l’API répond 402 avec un lien de paiement, et l’agent le montre à son opérateur.',
        'Les crédits inutilisés d’un pack acheté au cours des 14 derniers jours sont remboursés sur demande à [hello@mxprobe.dev](mailto:hello@mxprobe.dev). Les crédits utilisés ne sont pas remboursés. Les [conditions d’utilisation](/terms) donnent les règles complètes.',
      ],
    },
  ],
};

const calculator: ProseText = {
  title: 'Calculateur de coût pour la vérification d’e-mails',
  lead: 'Saisissez le nombre d’adresses et voyez ce que coûtent six services. Les prix ont été relevés le {date} sur la page de chaque service. Nous éditons MX Probe, l’un des six.',
  description: `Combien coûte la vérification de ${n(1000)}, ${n(10_000)}, ${n(100_000)} adresses e-mail, ou de votre propre volume, chez MX Probe, MillionVerifier, Bouncer, Emailable, Hunter et ZeroBounce.`,
  sections: [
    {
      heading: 'Comment le coût est calculé',
      body: [
        `Pour chaque service, nous avons le plus petit volume que vous pouvez acheter, le prix pour ${n(10_000)} et le prix pour ${n(100_000)}. Pour MillionVerifier et Emailable, nous avons aussi les volumes jusqu’à 1 million. Le calculateur couvre votre nombre avec ces volumes, au prix le plus bas. C’est pourquoi ${n(1000)} vérifications coûtent autant que ${n(10_000)} chez un service dont le plus petit pack est de ${n(10_000)}.`,
        `Les autres services vendent aussi des volumes intermédiaires. Pour certains nombres, le tableau indique « jusqu’à » : leur prix réel peut être plus bas. Au-delà de ${n(100_000)}, la plupart accordent une remise. Ouvrez la page des tarifs du service avant de décider.`,
      ],
    },
    {
      heading: 'Ce que le tableau ne montre pas',
      body: [
        'Ce que coûte un résultat qui n’est pas certain. MillionVerifier rend par défaut le crédit pour les résultats catch-all et inconnus, et les autres ne facturent pas `unknown`. MX Probe facture un crédit pour un `hold`, et ne rembourse que si le serveur était injoignable.',
        'Les vérifications gratuites chaque mois : ZeroBounce et Hunter en offrent. Pour un petit nombre d’adresses, elles peuvent suffire.',
        `MX Probe n’a pas le prix le plus bas à tous les volumes. À partir d’environ ${n(340_000)} vérifications, MillionVerifier coûte moins cher : 1 million de vérifications y coûte ${usd(449)}, contre ${usd(900)} ici. Pour ${n(1000)} vérifications ou moins, Bouncer a un pack à ${usd(8)}.`,
        `Le temps. MX Probe a une limite de 60 vérifications par minute : ${n(10_000)} vérifications prennent un peu moins de 3 heures.`,
      ],
    },
    {
      heading: 'Comparez plus que le prix',
      body: [
        'La page [les meilleures API de vérification d’e-mails](/best-email-verification-api) compare les six services sur les limites, les statuts et MCP. Chaque service a aussi sa propre page : [ZeroBounce](/vs/zerobounce), [Hunter](/vs/hunter), [MillionVerifier](/vs/millionverifier), [Emailable](/vs/emailable) et [Bouncer](/vs/bouncer).',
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
    mxprobe: `Packs de ${n(10_000)}. Les crédits n’expirent jamais.`,
    millionverifier: `Plus petit pack : ${n(10_000)}. Les crédits n’expirent jamais.`,
    bouncer: 'Paiement à l’usage. Les crédits n’expirent jamais.',
    emailable: 'Paiement à l’usage. Les crédits n’expirent jamais.',
    hunter: 'Un forfait de 12 mois qui se renouvelle ; les crédits durent 12 mois.',
    zerobounce: `Paiement à l’usage. Plus petit pack : ${n(2000)}.`,
  },
};
