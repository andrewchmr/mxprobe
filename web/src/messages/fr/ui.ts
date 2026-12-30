// The words of the public pages in French. The rules are in ../en/ui.ts.
import type { Ui } from '../en/ui';
import { facts } from '../facts';

const { n, FREE, PACK, PRICE, PER_1000 } = facts('fr');

export const ui: Ui = {
  meta: {
    title: 'MX Probe : vérification d’e-mails pour les agents',
    description: `API de vérification d’adresses e-mail pour les agents IA et les développeurs. Un appel renvoie send, hold ou kill pour une adresse, avec la raison. ${FREE} vérifications gratuites, puis ${PRICE} les ${PACK}. Les crédits n’expirent jamais.`,
  },
  nav: {
    docs: 'Docs',
    status: 'Statut',
    pricing: 'Tarifs',
    reference: 'Référence de l’API',
    dashboard: 'Tableau de bord',
    getKey: 'Obtenir une clé API',
  },
  footer: {
    label: 'Site',
    product: 'Produit',
    home: 'Accueil',
    useCases: 'Cas d’usage',
    allUseCases: 'Tous les cas d’usage',
    docs: 'Docs',
    compare: 'Comparer',
    best: 'Meilleures API de vérification 2026',
    alternatives: 'Alternatives à ZeroBounce',
    calculator: 'Calculateur de coût',
    company: 'Entreprise',
    about: 'À propos',
    contact: 'Contact',
    terms: 'Conditions',
    privacy: 'Confidentialité',
    facts:
      'La sonde n’envoie jamais de message. Les adresses vérifiées sont supprimées après 24 heures. Le moteur et l’outil en ligne de commande sont open source (MIT).',
    notice:
      'Créé par [@andrewchmr](https://x.com/andrewchmr). MX Probe n’est affilié ni aux fournisseurs de messagerie ni aux services auxquels il est comparé.',
    operational: 'Tous les services sont en ligne',
    degraded: 'Certains services sont dégradés',
    outage: 'Panne du service',
  },
  landing: {
    title: 'La vérification d’e-mails pour les agents.',
    subtitle: 'Send, hold ou kill.',
    lead: `API de vérification d’adresses e-mail pour les agents IA et les développeurs. Un appel dit si une adresse peut recevoir des e-mails, et pourquoi. ${FREE} vérifications sont gratuites, puis ${PRICE} les ${PACK}. Les crédits n’expirent jamais. Les requêtes en échec sont gratuites.`,
    getKey: `Obtenir une clé, ${FREE} vérifications gratuites`,
    readDocs: 'Lire la documentation',
    points: [
      {
        title: 'Une instruction, pas un score',
        text: 'Chaque adresse reçoit `send`, `hold` ou `kill`, et une phrase qui donne la raison. Un `kill` exige une preuve : la syntaxe est incorrecte, il n’y a pas de serveur de messagerie, ou le serveur dit que la boîte mail n’existe pas. Toutes les règles sont dans [la documentation](/docs/verdicts).',
      },
      {
        title: 'Des crédits qui ne vous pénalisent pas',
        text: 'Requête en échec : gratuit. Erreur de syntaxe : gratuit. Doublon dans un appel : gratuit. Serveur de messagerie injoignable : remboursé. Les crédits n’expirent jamais, et le solde s’arrête à zéro, jamais en dessous.',
      },
      {
        title: 'Conçu pour les agents',
        text: 'Un [serveur MCP](/docs/mcp) hébergé que vous connectez avec une seule adresse, une clé en un appel, un document OpenAPI, un [outil en ligne de commande](/docs/cli) et un client Node. La sonde n’envoie jamais de message. Le moteur est [open source](https://github.com/andrewchmr/mxprobe).',
      },
    ],
    request: {
      title: 'Une requête, à votre façon',
      text: 'La même vérification depuis un shell, depuis Node, depuis l’outil en ligne de commande, ou comme outil qu’un agent appelle via MCP. Même réponse, même prix, quel que soit le moyen choisi.',
      tabs: 'Requête par client',
      cli: 'Ligne de commande',
      copy: 'Copier',
      copied: 'Copié',
      copyLabel: 'Copier la requête',
      response: 'réponse, la même partout',
      keyTitle: `Obtenez une clé : ${FREE} vérifications gratuites, sans carte`,
    },
    status: {
      title: 'Statut',
      text: 'L’API et la sonde de boîtes mail sont contrôlées toutes les heures. La page contient 90 jours d’historique.',
      more: 'Par contrôle, 90 jours',
    },
    pricing: {
      title: 'Tarifs',
      text: 'Achetez un pack et utilisez-le à votre rythme. Tous les packs s’ajoutent au même solde. Un seul paiement, pas d’abonnement. Les prix sont en dollars américains.',
      after:
        'Limite de débit : 60 vérifications par minute, jusqu’à 100 adresses par appel. Les crédits inutilisés sont remboursés pendant 14 jours. [Tous les prix et toutes les règles](/pricing).',
    },
    faqTitle: 'Questions',
  },
  packs: {
    pack: 'Pack',
    price: 'Prix',
    checks: 'Vérifications',
    per: `Pour ${n(1000)} vérifications`,
    free: 'Gratuit',
    freeNote: 'une seule fois, sans carte',
    one: '1 pack',
    many: '{n} packs',
  },
  faq: [
    {
      q: 'Qu’est-ce que MX Probe ?',
      a: `MX Probe est une API de vérification d’adresses e-mail pour les agents IA et les développeurs. Vous envoyez une adresse et vous recevez une instruction : send, hold ou kill, avec la raison. MX Probe demande au serveur de messagerie du domaine si la boîte mail existe. Il n’envoie jamais de message. ${FREE} vérifications sont gratuites, puis ${PRICE} les ${PACK}.`,
    },
    {
      q: 'Que signifient send, hold et kill ?',
      a: '**send** : le serveur de messagerie a accepté la boîte mail. **hold** : la réponse n’est pas certaine, par exemple avec un domaine catch-all, un greylisting ou un serveur qui a refusé la sonde ; n’envoyez que si vous avez une solution de repli. **kill** : le domaine n’a pas de serveur de messagerie, ou le serveur a dit que la boîte mail n’existe pas. Un refus de la sonde ne devient jamais un kill.',
    },
    {
      q: 'Combien coûte une vérification ?',
      a: `Un crédit par adresse dont la syntaxe est valide. Une adresse avec une erreur de syntaxe ne coûte rien, un doublon dans le même appel compte une seule fois, et une vérification dont le serveur de messagerie était injoignable est remboursée. Un pack contient ${PACK} crédits pour ${PRICE}, soit ${PER_1000} les ${n(1000)}.`,
    },
    {
      q: 'Y a-t-il un abonnement ?',
      a: 'Non. Vous achetez un pack quand vous en avez besoin. Les crédits n’expirent jamais. À zéro, l’API répond 402 avec un lien de paiement, et il n’y a jamais de facture pour un dépassement.',
    },
    {
      q: 'Comment l’utiliser depuis un agent ?',
      a: 'Connectez le serveur MCP hébergé : `claude mcp add --transport http mxprobe https://api.mxprobe.dev/mcp`. Vous vous identifiez et vous autorisez la connexion dans votre navigateur ; il n’y a pas de clé à copier. Cela fonctionne aussi dans Claude.ai, ChatGPT, Cursor et Codex. Les mêmes outils s’exécutent aussi sur votre machine avec `npx mxprobe mcp`, et un agent peut obtenir sa propre clé API avec un seul appel à `POST /v1/signup`.',
    },
    {
      q: 'Un agent peut-il payer ?',
      a: 'Non. Quand les crédits sont épuisés, l’agent reçoit un lien de paiement pour son opérateur. Une personne ouvre le lien et paie par carte chez Stripe, et les crédits arrivent sur le compte.',
    },
    {
      q: 'La vérification envoie-t-elle un e-mail ?',
      a: 'Non. La sonde ouvre une connexion au serveur de messagerie, nomme le destinataire, lit la réponse et se déconnecte avant l’envoi du moindre message.',
    },
    {
      q: 'Que deviennent les adresses que je vérifie ?',
      a: 'Elles restent 24 heures dans un journal pour le débogage, puis elles sont supprimées. Elles ne sont transmises à aucune autre entreprise : seul le serveur de messagerie de l’adresse voit l’adresse.',
    },
    {
      q: 'Qu’est-ce que MX Probe ne peut pas me dire ?',
      a: 'Un domaine catch-all accepte toutes les adresses : aucune vérification ne peut donc dire si une boîte mail précise y existe. Certains serveurs de messagerie ne répondent pas à une sonde. Dans ces cas, vous recevez hold et la raison, pas une supposition.',
    },
    {
      q: 'Puis-je me faire rembourser ?',
      a: 'Oui. Les crédits inutilisés d’un pack acheté au cours des 14 derniers jours sont remboursés sur demande. Écrivez à hello@mxprobe.dev.',
    },
  ],
  status: {
    title: 'Statut',
    description:
      'État en direct de l’API MX Probe et de la sonde de boîtes mail, contrôlé toutes les heures, avec 90 jours d’historique.',
    reading: 'Lecture du statut…',
    states: {
      operational: 'Tous les systèmes sont opérationnels',
      degraded: 'Performances dégradées',
      outage: 'Panne',
      unknown: 'Statut inconnu',
    },
    checkNames: {
      api: { title: 'API', sub: 'L’API répond à une requête.' },
      smtp_probe: {
        title: 'Sonde de boîtes mail',
        sub: 'La sonde interroge un vrai serveur de messagerie et obtient une réponse nette.',
      },
    },
    lastCheckAt: 'Dernier contrôle : {when}.',
    noAnswer: 'L’API n’a pas répondu.',
    how: 'L’état vient d’un contrôle qui s’exécute toutes les heures sur notre serveur : il appelle l’API, et il interroge un serveur de messagerie de Google au sujet d’une boîte mail. Les mêmes données en JSON : [api.mxprobe.dev/status](https://api.mxprobe.dev/status).',
    daily: 'Réussite par jour, {n} derniers jours',
    noData: 'aucune donnée',
    noNewData: 'aucune nouvelle donnée',
    successIn: 'de réussite sur {n} jours',
    lastCheck: 'Dernier contrôle',
    lastSuccess: 'Dernière réussite',
    never: 'jamais',
    checks: 'Contrôles',
    checksText:
      'Le résultat le plus récent de chaque contrôle. L’historique d’un contrôle commence le jour de la mise en ligne de cette page ; une barre grise est un jour sans données.',
    check: 'Contrôle',
    days90: '90 jours',
    newest: 'Dernier résultat',
    noCheck: 'Aucun contrôle n’a encore été exécuté.',
    promise: 'Ce que nous promettons',
    promises: [
      'Les chiffres de cette page sont ce que le contrôle a vu. Un contrôle en échec est compté comme un échec.',
      'Une requête qui échoue ne coûte rien.',
      'Une vérification dont le serveur de messagerie était injoignable donne `hold`, et son crédit est remboursé dans la même réponse.',
      'Il n’y a pas de garantie de disponibilité signée. S’il vous en faut une, écrivez à [hello@mxprobe.dev](mailto:hello@mxprobe.dev).',
    ],
    incidents: 'Incidents',
    noIncidents: 'Aucun incident enregistré.',
  },
  calculator: {
    addresses: 'Adresses à vérifier',
    range: 'De {min} à {max}.',
    sizes: 'Volumes courants',
    caption:
      '{n} vérifications, en dollars américains. « Jusqu’à » : le service vend aussi des volumes que nous n’avons pas ici, le prix réel peut donc être plus bas.',
    service: 'Service',
    pay: 'Vous payez',
    per: `Par ${n(1000)} utilisées`,
    upTo: 'jusqu’à {price}',
  },
  useCases: {
    title: 'À quoi sert la vérification d’e-mails',
    lead: 'Huit usages de la vérification d’adresses e-mail, chacun avec les appels utilisés, le coût et les limites à prévoir.',
    description:
      'Cas d’usage d’une API de vérification d’e-mails : agents IA, prospection à froid, formulaires d’inscription, nettoyage de listes, données CRM, génération de leads, newsletters et contrôle des imports, avec les appels et les coûts.',
    free: `${FREE} vérifications gratuites, sans carte.`,
    getKey: 'Obtenir une clé gratuite',
    readDocs: 'Lire la documentation',
    readMore: 'En savoir plus',
    calls: 'Appels utilisés',
    reference: 'Référence complète de l’API',
    more: 'Autres cas d’usage',
    all: 'Tous les cas d’usage',
    tryTitle: 'Essayez avec vos propres adresses',
    tryText: `${FREE} vérifications gratuites, sans carte. Les crédits n’expirent jamais, et les requêtes en échec ne coûtent rien.`,
  },
  feedback: {
    title: 'Donner votre avis',
    message: 'Message',
    placeholder:
      'Qu’est-ce qui vous ferait payer pour ce service, ou qu’est-ce qui vous a arrêté ?',
    email: 'Votre e-mail, si vous voulez une réponse',
    send: 'Envoyer',
    sending: 'Envoi…',
    done: 'Bien reçu. Merci.',
    failed: 'L’envoi a échoué. Écrivez à hello@mxprobe.dev.',
  },
  copy: 'Copier',
  copied: 'Copié',
};
