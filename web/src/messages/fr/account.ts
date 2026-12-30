// The words of the sign-in and the dashboard in French. The rules are in ../en/account.ts.
import type { AccountTexts } from '../en/account';
import { facts } from '../facts';

const { FREE } = facts('fr');

export const account: AccountTexts = {
  common: {
    loading: 'Chargement',
    copied: 'Copié',
    copyFailed: 'Copie impossible. Sélectionnez plutôt le texte.',
    copyWhat: 'Copier : {what}',
    copiedWhat: 'Copié : {what}',
    cancel: 'Annuler',
    neverUsed: 'Jamais',
    neverExpires: 'Jamais',
    noScript:
      'Cette page a besoin de JavaScript. L’outil en ligne de commande fait la même chose : `npx mxprobe --help`',
  },

  errors: {
    network:
      'L’API n’a pas répondu. Vérifiez votre connexion et la page de statut, puis réessayez.',
    invalid_email: 'Cette adresse e-mail n’est pas valide.',
    disposable_domain:
      'Utilisez une adresse que vous allez conserver : c’est là que le code est envoyé.',
    undeliverable_email: 'Cette adresse ne peut pas recevoir d’e-mails.',
    rate_limited: 'Trop de requêtes. Attendez une minute, puis réessayez.',
    too_many_signups:
      'Trop de nouveaux comptes créés depuis votre réseau aujourd’hui. Réessayez demain.',
    mail_failed:
      'Le code n’a pas pu être envoyé. Réessayez dans quelques minutes, ou écrivez à hello@mxprobe.dev.',
    invalid_login_code:
      'Ce code n’est pas correct, ou il n’est plus valide. Un code fonctionne une seule fois, pendant 10 minutes et pour 5 tentatives.',
    invalid_google_login:
      'Cette connexion avec Google n’est pas valide ou a pris fin. Recommencez.',
    google_failed:
      'La connexion avec Google n’a pas abouti. Réessayez, ou utilisez un code par e-mail.',
    google_denied: 'La connexion avec Google a été annulée.',
    google_unverified:
      'Google n’a pas confirmé que cette adresse est la vôtre. Connectez-vous avec un code par e-mail.',
    google_expired: 'La connexion avec Google a pris trop de temps. Recommencez.',
    invalid_session: 'Votre session a pris fin. Reconnectez-vous.',
    key_revoked: 'Cette clé a été révoquée. Créez-en une nouvelle dans le tableau de bord.',
    too_many_keys: 'Ce compte a 10 clés, et c’est la limite. Révoquez-en une d’abord.',
    unknown_key: 'Ce compte n’a pas cette clé.',
    unconfirmed_key:
      'Une clé API a été créée pour votre adresse avant votre première connexion. Gardez-la ou révoquez-la d’abord.',
    payments_not_configured:
      'Les paiements sont désactivés en ce moment. Écrivez à hello@mxprobe.dev.',
    unknown: 'Une erreur s’est produite. Réessayez, ou écrivez à hello@mxprobe.dev.',
  },

  login: {
    title: 'Se connecter à MX Probe',
    google: 'Continuer avec Google',
    googleBusy: 'Ouverture de Google…',
    googleBack: 'Connexion en cours…',
    or: 'ou',
    email: 'E-mail',
    emailPlaceholder: 'you@company.com',
    send: 'Recevoir un code par e-mail',
    sending: 'Envoi…',
    agree: `Pas de mot de passe. Une nouvelle adresse reçoit un compte avec ${FREE} vérifications gratuites, et aucune carte n’est nécessaire. En continuant, vous acceptez les [conditions d’utilisation](/terms) et la [politique de confidentialité](/privacy).`,
    connecting: 'Connectez-vous pour relier l’application à votre compte.',
    sent: 'Nous avons envoyé un code à {email}. Saisissez-le ici, dans ce navigateur.',
    code: 'Code à huit chiffres',
    codeTitle: 'Les huit chiffres de l’e-mail',
    signIn: 'Se connecter',
    checking: 'Vérification…',
    otherEmail: 'Utiliser une autre adresse e-mail',
    newCode: 'Envoyer un nouveau code',
    newCodeWait: 'Nouveau code possible dans une minute',
  },

  consent: {
    title: 'Connecter {app}',
    asks: 'L’application demande à vérifier des adresses e-mail avec le compte {email}.',
    sentToSite: 'L’accès est envoyé à {to}. Continuez uniquement si vous connaissez cette adresse.',
    sentToComputer:
      'L’accès est envoyé à un programme sur cet ordinateur, à l’adresse {to}. Continuez uniquement si vous avez lancé cette connexion vous-même.',
    sentToApp:
      'L’accès est envoyé à l’application de cet appareil qui ouvre les adresses {to}. Nous ne pouvons pas vérifier de quelle application il s’agit. Continuez uniquement si vous avez lancé cette connexion vous-même.',
    points: [
      'Elle peut vérifier des adresses, voir votre solde et créer un lien de paiement. Elle ne peut pas payer.',
      'Chaque vérification utilise 1 crédit de votre compte. Vous avez {credits} crédits.',
      'Elle reçoit sa propre clé API. Vous la voyez dans [Clés API]({href}) sous le nom de l’application, et vous pouvez la révoquer à tout moment.',
    ],
    allow: 'Autoriser l’accès',
    cancel: 'Annuler',
    otherAccount: 'Utiliser un autre compte',
    opening: 'Retour à l’application…',
    done: 'Vous pouvez fermer cet onglet si l’application ne s’ouvre pas.',
    reading: 'Lecture de la demande…',
    noRequestTitle: 'Aucune application ne demande l’accès',
    noRequest:
      'Lancez la connexion dans votre client MCP. Il ouvre cette page avec une demande. Une demande est valable 15 minutes.',
    unknownTitle: 'Cette application n’est pas enregistrée',
    unknown:
      'Nous ne connaissons pas l’application de ce lien. Rien n’a été autorisé. Supprimez la connexion dans votre client MCP et ajoutez-la de nouveau.',
    addressTitle: 'Cette adresse de retour n’est pas enregistrée',
    address:
      'L’application veut la réponse à une adresse qu’elle n’a pas enregistrée. Rien n’a été autorisé. Supprimez la connexion dans votre client MCP et ajoutez-la de nouveau.',
    invalidTitle: 'La demande de l’application n’est pas correcte',
    invalid: '{app} a envoyé une demande que nous ne pouvons pas accepter. Rien n’a été autorisé.',
    goBack: 'Revenir à {to}',
    fullTitle: 'Ce compte a 10 clés',
    full: 'C’est la limite. Révoquez-en une, puis relancez la connexion.',
    manageKeys: 'Ouvrir les clés API',
    failedTitle: 'Cela n’a pas fonctionné',
    howItWorks: 'Comment fonctionne la connexion',
  },

  paid: {
    title: 'Paiement reçu',
    text: 'Les crédits arrivent sur votre compte dès que Stripe confirme le paiement, en général en quelques secondes. Un reçu vous est envoyé par e-mail.',
    checkTitle: 'Vérifier le solde',
    check:
      'Ouvrez le [tableau de bord](/dashboard/billing), exécutez `npx mxprobe balance`, ou appelez `GET /v1/balance`. Un agent qui attend les crédits peut continuer immédiatement avec la même clé.',
    late: 'Si le solde n’a pas changé au bout de cinq minutes, répondez au reçu ou écrivez à [hello@mxprobe.dev](mailto:hello@mxprobe.dev) en indiquant l’heure du paiement.',
  },

  nav: {
    home: 'Accueil',
    usage: 'Utilisation',
    keys: 'Clés API',
    mcp: 'MCP',
    billing: 'Facturation',
    docs: 'Documentation',
  },
  menu: {
    label: 'Menu du compte',
    account: 'Compte',
    theme: 'Thème',
    light: 'Clair',
    dark: 'Sombre',
    system: 'Système',
    language: 'Langue',
    signOut: 'Se déconnecter',
  },
  unconfirmed:
    'Une clé API a été créée pour votre adresse avant votre première connexion ici. [Gardez-la ou révoquez-la](/dashboard/keys) avant d’acheter des crédits.',

  home: {
    balance: 'Solde',
    credits: 'crédits',
    rateLimit: 'Limite de débit',
    perMinute: 'vérifications par minute',
    last30: '30 derniers jours',
    requests: 'requêtes, {credits} crédits',
    firstTitle: 'Faire votre première requête',
    noKey: 'Vous n’avez pas encore de clé API. Créez-en une, puis exécutez ceci.',
    haveKeys: 'Mettez l’une de vos clés API dans cette commande. Clés actives : {n}.',
    command: 'la commande curl',
    createKey: 'Créer une clé',
    manageKeys: 'Gérer les clés',
    quickstart: 'Démarrage rapide',
    creditsTitle: 'Crédits',
    creditsText:
      'Un crédit correspond à une adresse vérifiée. Une vérification dont le serveur de messagerie était injoignable est remboursée. Les crédits n’expirent jamais.',
    linkUsage: 'Requêtes et crédits par jour',
    linkBilling: 'Acheter des crédits, paiements et historique des crédits',
    linkStatus: 'Statut public de l’API et de la sonde',
  },

  usage: {
    title: 'Utilisation',
    note: '{n} derniers jours, UTC',
    requests: 'Requêtes',
    credits: 'Crédits',
    unitRequests: 'requêtes',
    unitCredits: 'crédits',
    perDay: '{unit} par jour',
    byAction: 'Par action',
    noChecks: 'Aucune vérification sur cette période.',
    days: 'Jours',
    daysText:
      'Les adresses que vous avez vérifiées ne sont pas ici : elles sont supprimées après 24 heures. Seuls les totaux restent.',
    noRequests:
      'Aucune requête sur cette période. Le démarrage rapide de la documentation montre la première.',
    day: 'Jour',
    checks: 'Vérifications',
  },

  keys: {
    title: 'Clés API',
    create: 'Créer une clé',
    newTitle: 'Votre nouvelle clé',
    newText: 'Copiez-la maintenant. Elle n’est affichée qu’une fois et seul un hash est conservé.',
    key: 'clé',
    done: 'Terminé',
    createTitle: 'Créer une clé API',
    createText:
      'Envoyez-la sous la forme `Authorization: Bearer`. Toutes les clés utilisent les mêmes crédits.',
    name: 'Nom',
    namePlaceholder: 'Par exemple laptop ou prod',
    revoked: 'Clé révoquée',
    kept: 'Clé gardée',
    yoursTitle: 'Cette clé est-elle à vous ?',
    yoursText:
      'La clé {prefix} a été créée le {date} par une inscription via l’API, avant que cette adresse soit confirmée. Si vous ou votre agent l’avez créée, gardez-la. Sinon, une autre personne a utilisé votre adresse : révoquez la clé. Vous pourrez acheter des crédits après votre décision.',
    keep: 'Garder la clé',
    revokeThe: 'Révoquer la clé',
    emptyTitle: 'Aucune clé API pour l’instant',
    emptyText:
      'Créez-en une pour commencer à envoyer des requêtes, ou connectez une application sur la page MCP.',
    status: 'Statut',
    secret: 'Clé secrète',
    created: 'Créée le',
    lastUsed: 'Dernière utilisation',
    unnamed: 'Sans nom',
    waits: 'À confirmer',
    active: 'Active',
    actionsFor: 'Actions pour {name}',
    revoke: 'Révoquer la clé',
    revokeTitle: 'Révoquer cette clé ?',
    revokeText:
      'Tous les programmes qui utilisent {name} s’arrêtent immédiatement. Vous ne pouvez pas annuler cette action. Vos crédits restent.',
    foot: 'Une application que vous connectez via MCP a sa propre clé ici, sous le nom de l’application. Pour connecter Claude, ChatGPT, Cursor ou un autre client, voir [MCP](/dashboard/mcp). Vous pouvez avoir {max} clés, par exemple une par agent.',
  },

  billing: {
    title: 'Facturation',
    credits: 'crédits',
    buyTitle: 'Acheter des crédits',
    buyText:
      '{checks} vérifications pour {price}, un seul paiement, pas d’abonnement. Les crédits n’expirent jamais et tous les packs s’ajoutent au même solde. Paiement par carte via Stripe.',
    one: '1 pack',
    many: '{n} packs',
    amount: '{n} crédits',
    buy: 'Acheter',
    opening: 'Ouverture…',
    off: 'Les paiements sont désactivés en ce moment. Écrivez à hello@mxprobe.dev.',
    payments: 'Paiements',
    paymentsText:
      'Une confirmation est envoyée à {email} après chaque paiement. Questions et remboursements : hello@mxprobe.dev.',
    noPayments: 'Aucun paiement pour l’instant.',
    date: 'Date',
    amountHead: 'Montant',
    creditsHead: 'Crédits',
    status: 'Statut',
    paid: 'Payé',
    history: 'Historique des crédits',
    historyText:
      'Ce qui a été ajouté au solde. Ce que les vérifications ont utilisé figure sur la page Utilisation.',
    nothing: 'Rien pour l’instant.',
    kind: 'Type',
    reference: 'Référence',
    expires: 'Expire le',
    kinds: {
      signup: { label: 'Gratuit', reference: 'Vérifications gratuites d’un nouveau compte' },
      purchase: { label: 'Achat', reference: 'Paiement par carte' },
      refund: { label: 'Remboursement', reference: 'Le serveur de messagerie était injoignable' },
      manual: { label: 'Ajustement', reference: 'Modifié par MX Probe' },
    },
  },

  mcp: {
    title: 'MCP',
    note: 'Donnez la vérification d’e-mails à votre agent en une ligne',
    tabs: 'Configuration par client',
    thenTell: 'Puis dites à l’agent',
    firstPromptLabel: 'Premier prompt',
    firstPrompt:
      'Vérifiez hello@example.com avec MX Probe. Donnez-moi l’action, la raison et le nombre de crédits restants. Avant d’envoyer des e-mails à une liste, vérifiez chaque adresse et ignorez celles dont l’action est kill.',
    setup: {
      'claude-code': {
        label: 'Claude Code',
        blurb:
          'Une ligne, et aucune clé dedans. Tapez ensuite /mcp dans Claude Code et choisissez mxprobe : votre navigateur s’ouvre, et vous y autorisez la connexion.',
        commands: [
          'Ajouter le serveur',
          'Ou comme plugin qui s’exécute sur votre machine, dans Claude Code',
        ],
      },
      connectors: {
        label: 'Claude.ai / Claude Desktop',
        blurb:
          'Dans les paramètres, ouvrez les connecteurs et ajoutez un connecteur personnalisé avec cette adresse. Claude vous connecte et vous demande d’autoriser la connexion. Il n’y a rien à coller.',
        commands: ['Adresse du serveur'],
      },
      chatgpt: {
        label: 'ChatGPT',
        blurb:
          'Sur le web, avec un forfait payant : activez le mode développeur dans les paramètres, puis ajoutez cette adresse comme serveur MCP personnalisé avec OAuth. ChatGPT vous connecte. Il n’y a rien à coller.',
        commands: ['Adresse du serveur'],
      },
      config: {
        label: 'Cursor / fichier de configuration',
        blurb:
          'Ajoutez ceci à la configuration MCP du client, par exemple ~/.cursor/mcp.json. Le client ouvre votre navigateur, et vous autorisez la connexion.',
        commands: [
          'Configuration MCP',
          'Si votre client ne peut pas ouvrir de session, envoyez une clé',
        ],
      },
      codex: {
        label: 'Codex',
        blurb: 'Deux lignes dans un terminal. La seconde ouvre votre navigateur.',
        commands: [
          'Ajouter le serveur et se connecter',
          'Ou avec une clé, dans ~/.codex/config.toml',
        ],
      },
      local: {
        label: 'Sur votre machine',
        blurb:
          'Les mêmes outils s’exécutent aussi sur votre machine. La vérification DNS y est gratuite et ne demande pas de clé ; avec une clé, ils interrogent aussi le serveur de messagerie. Il faut Node 20 ou plus récent.',
        commands: [
          'Serveur MCP local, par exemple dans Claude Code',
          'Vérification DNS gratuite d’une liste en ligne de commande, sans clé',
          'Vérification des boîtes mail en ligne de commande, avec votre clé',
        ],
      },
    },
    afterKey:
      'Là où un bloc affiche {key}, mettez [une clé API](/dashboard/keys). Créez une clé par agent, pour pouvoir en révoquer une seule. Une application qui se connecte par le navigateur reçoit sa propre clé.',
    afterDocs:
      'Le serveur hébergé est api.mxprobe.dev/mcp, avec les mêmes crédits et les mêmes limites que l’API. La [documentation MCP](/docs/mcp) décrit chaque outil, et [llms.txt](/llms.txt) présente l’API en une page pour un agent.',
  },
};
