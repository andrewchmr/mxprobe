// The use case pages in French. The rules are in ../en/use-cases.ts.
import type { UseCaseSlug, UseCaseText } from '@/lib/use-cases';
import { facts } from '../facts';

const { n, usd, PACK, PRICE } = facts('fr');
const DEAL = `${PRICE} les ${PACK} vérifications`;

export const useCases: Record<UseCaseSlug, UseCaseText> = {
  'ai-agents': {
    title: 'Vérification d’e-mails pour les agents IA',
    short:
      'Donnez à un agent un outil qui dit send, hold ou kill avant qu’il écrive à une adresse.',
    lead: 'Un agent qui envoie des e-mails a besoin d’une instruction claire, pas d’un score. Un appel d’outil donne send, hold ou kill, avec la raison.',
    description:
      'Donnez à un agent IA un outil de vérification d’e-mails : un serveur MCP, une clé par API, et une réponse par adresse : send, hold ou kill.',
    sections: [
      {
        heading: 'Le problème',
        body: [
          'Les agents trouvent des adresses sur des pages web, les construisent à partir d’un nom et d’un domaine, ou les prennent dans un ancien fichier. Beaucoup n’existent pas. Les bounces arrivent plus tard, quand l’agent est déjà passé à autre chose, et ils nuisent à la réputation de votre domaine.',
        ],
      },
      {
        heading: 'Comment ça marche',
        body: [
          'Connectez le serveur MCP hébergé. Vous vous identifiez et vous autorisez la connexion dans votre navigateur, et l’agent dispose de quatre outils : `verify_email`, `verify_batch`, `balance` et `buy_credits`.',
          '```text\nclaude mcp add --transport http mxprobe https://api.mxprobe.dev/mcp\n```',
          'Donnez ensuite une règle à l’agent : avant chaque envoi, vérifier l’adresse. `send` veut dire : envoyer. `hold` veut dire : me demander, ou utiliser un autre canal. `kill` veut dire : ne jamais écrire à cette adresse. Le [guide pour les agents](/docs/agents) contient le texte à coller.',
        ],
      },
      {
        heading: 'La clé et le paiement',
        body: [
          'La connexion utilise les crédits de votre compte, et vous pouvez y mettre fin dans le tableau de bord à tout moment. Un agent sans navigateur peut obtenir une clé lui-même : `POST /v1/signup` avec votre adresse renvoie une clé, et la clé vous est aussi envoyée par e-mail. L’agent ne peut pas payer. Quand les crédits sont épuisés, la réponse contient un lien de paiement, et l’agent vous le montre.',
          `Une vérification de boîte mail coûte 1 crédit, ${DEAL}. Le même serveur [s’exécute aussi sur votre machine](/docs/mcp) avec \`npx mxprobe mcp\`. La vérification DNS y est gratuite et sans clé, et elle trouve les domaines qui ne peuvent pas recevoir d’e-mails.`,
        ],
      },
    ],
  },
  'cold-outreach': {
    title: 'Moins de bounces en prospection à froid',
    short:
      'Vérifiez chaque adresse avant le premier message, pour que les bounces ne nuisent pas à votre domaine.',
    lead: 'Les fournisseurs de messagerie surveillent combien de vos messages reviennent en bounce. Vérifiez chaque adresse avant le premier message, et retirez celles qui ne peuvent pas recevoir d’e-mails.',
    description: `Vérifiez les adresses de vos cold emails avant l’envoi. MX Probe trouve les domaines sans serveur de messagerie et les boîtes mail qui n’existent pas, pour ${PRICE} les ${PACK} vérifications.`,
    sections: [
      {
        heading: 'Le problème',
        body: [
          'C’est pour cette tâche que MX Probe a été créé. Un agent de prospection de l’auteur a envoyé quelques milliers d’e-mails à froid et des centaines sont revenus en bounce, parfois plusieurs jours plus tard. Le vérificateur, passé ensuite sur la même liste, aurait évité environ la moitié des bounces, et il a laissé passer toutes les adresses où le message était bien arrivé.',
          'L’autre moitié est la limite, en toute honnêteté : certains serveurs acceptent toutes les adresses et envoient le bounce plus tard. Pour ceux-là, vous recevez `hold`.',
        ],
      },
      {
        heading: 'Comment ça marche',
        body: [
          'Envoyez jusqu’à 100 adresses en un appel à `POST /v1/verify`. Mettez les adresses `send` dans la séquence, et écartez les adresses `kill`.',
          'Traitez `hold` avec prudence : envoyez par petits groupes, regardez les bounces, et arrêtez s’il y en a. Le champ `checks.catch_all` vous dit si le domaine accepte toutes les adresses, et `reason` dit ce que le serveur a répondu.',
        ],
      },
      {
        heading: 'Ce que ça coûte',
        body: [
          `Un crédit par adresse : ${DEAL}. Une séquence avec ${n(2000)} nouveaux contacts par mois utilise un pack en cinq mois. Les crédits n’expirent jamais.`,
          'Une vérification ne vous dit pas si vous avez le droit d’écrire à une personne. Cela dépend de la loi du pays et de la façon dont vous avez obtenu l’adresse.',
        ],
      },
    ],
  },
  'signup-forms': {
    title: 'Vérifier les adresses à l’inscription',
    short:
      'Repérez une faute de frappe dans le domaine pendant que la personne est encore sur la page.',
    lead: 'Une personne qui saisit une mauvaise adresse ne reçoit jamais votre e-mail de confirmation. Vérifiez l’adresse à l’envoi du formulaire, quand il est encore temps de la corriger.',
    description:
      'Vérifiez les adresses e-mail dans un formulaire d’inscription : repérez les mauvais domaines et les boîtes mail inexistantes avant de créer le compte. Un appel depuis votre serveur.',
    sections: [
      {
        heading: 'Comment ça marche',
        body: [
          'Appelez `POST /v1/verify` avec une adresse depuis votre serveur quand le formulaire arrive. Ne l’appelez jamais depuis le navigateur : la clé serait visible par tout le monde.',
          'Sur `kill`, affichez de nouveau le champ avec un court message, par exemple « Cette adresse ne peut pas recevoir d’e-mails. Est-elle correcte ? ». Sur `send` et `hold`, continuez.',
        ],
      },
      {
        heading: 'Des règles pour ne pas perdre de vraies personnes',
        body: [
          'Ne refusez pas un `hold`. Beaucoup de domaines d’entreprise acceptent toutes les adresses, et certains serveurs demandent à un expéditeur inconnu de revenir plus tard. Une vraie personne peut se trouver derrière chacun d’eux.',
          'Fixez un délai maximal pour l’appel, et acceptez l’adresse si la réponse tarde ou si l’API échoue. Un formulaire ne doit pas dépendre d’un autre service.',
          'Gardez votre e-mail de confirmation. La vérification dit que la boîte mail existe ; elle ne dit pas qu’elle appartient à la personne.',
        ],
      },
      {
        heading: 'Coût et limites',
        body: [
          `Un crédit par adresse : ${DEAL}. Une adresse avec une erreur de syntaxe est gratuite. Un compte a droit à 60 vérifications par minute, jusqu’à 100 à la fois. Écrivez-nous si votre formulaire en reçoit plus.`,
        ],
      },
    ],
  },
  'list-cleaning': {
    title: 'Nettoyer une ancienne liste d’e-mails',
    short: 'Trouvez les adresses mortes d’une ancienne liste avant de la réutiliser.',
    lead: 'Les gens changent de travail et les entreprises ferment. Vérifiez une ancienne liste une fois avant d’y envoyer un message, et retirez ce qui est mort.',
    description: `Nettoyez une ancienne liste d’e-mails en ligne de commande ou par API : retirez gratuitement les domaines morts, puis vérifiez les boîtes mail pour ${PRICE} les ${PACK}.`,
    sections: [
      {
        heading: 'Comment ça marche',
        body: [
          'Commencez par l’étape gratuite. L’outil en ligne de commande vérifie chaque domaine dans le DNS sur votre machine, sans clé, et trouve les domaines qui ne peuvent pas recevoir d’e-mails.',
          '```text\nnpx mxprobe check --file list.txt\n```',
          'Vérifiez ensuite les boîtes mail qui restent : envoyez des groupes de 100 adresses à `POST /v1/verify`. La [page sur les lots](/docs/batch) contient une boucle que vous pouvez copier. Pour une liste de 100 adresses au maximum, `--hosted` fait les deux étapes en une commande, et les domaines morts n’utilisent aucun crédit.',
        ],
      },
      {
        heading: 'Combien de temps cela prend',
        body: [
          `Un compte a droit à 60 vérifications par minute. ${n(1000)} adresses prennent environ 17 minutes, ${n(10_000)} un peu moins de 3 heures, et ${n(100_000)} environ 28 heures. Quand vous recevez une réponse 429, attendez la durée indiquée dans \`retry_after_seconds\` et renvoyez le même groupe : un appel refusé ne coûte rien.`,
          'Il n’y a pas d’import de fichier. Si vous avez un seul très gros fichier et que vous voulez le résultat en une heure, [un autre service](/best-email-verification-api) est un meilleur choix.',
        ],
      },
      {
        heading: 'Ce que ça coûte',
        body: [
          `Une liste de ${n(50_000)} adresses représente 5 packs : ${usd(45)}, une seule fois. La même adresse deux fois dans un appel compte une seule fois. Si un serveur est injoignable, le crédit est remboursé.`,
        ],
      },
    ],
  },
  'crm-data': {
    title: 'Garder à jour les adresses de votre CRM',
    short:
      'Vérifiez les contacts à intervalles réguliers, et signalez les personnes qui ont quitté l’entreprise.',
    lead: 'Un contact correct l’an dernier peut être mort aujourd’hui. Vérifiez une partie de votre CRM chaque semaine, et signalez ce qui a changé.',
    description:
      'Vérifiez régulièrement les contacts de votre CRM avec une API de vérification d’e-mails, et signalez les boîtes mail qui n’existent plus.',
    sections: [
      {
        heading: 'Comment ça marche',
        body: [
          'Exécutez un script chaque semaine. Prenez les contacts que vous n’avez pas vérifiés au cours des 6 derniers mois, envoyez-les par groupes de 100 à `POST /v1/verify`, et enregistrez `action`, `reason` et la date dans le contact.',
          'Quand un contact passe de `send` à `kill`, la personne est probablement partie. C’est un signal pour le responsable du compte client, pas seulement pour l’outil d’e-mailing.',
        ],
      },
      {
        heading: 'Ce qu’il faut enregistrer',
        body: [
          'Enregistrez l’`action` et la date. Ne supprimez pas un contact sur un `kill` : la personne existe toujours, seule la boîte mail n’existe plus. Vérifiez de nouveau un `hold` après quelques jours, car un serveur qui a demandé d’attendre peut répondre plus tard.',
        ],
      },
      {
        heading: 'Ce que ça coûte',
        body: [
          `${n(20_000)} contacts vérifiés deux fois par an représentent ${n(40_000)} vérifications : 4 packs, ${usd(36)} par an. ${DEAL}, et les crédits n’expirent jamais.`,
        ],
      },
    ],
  },
  'lead-generation': {
    title: 'Confirmer les adresses que vous avez devinées',
    short: 'Vous connaissez le nom et l’entreprise. Trouvez quelle forme de l’adresse existe.',
    lead: 'Vous connaissez le nom et le domaine, mais pas la forme de l’adresse. Vérifiez les formes habituelles, et utilisez celle que le serveur de messagerie accepte.',
    description:
      'Vérifiez des adresses e-mail professionnelles devinées : envoyez les formats de nom habituels en un appel et gardez l’adresse que le serveur de messagerie accepte.',
    sections: [
      {
        heading: 'Comment ça marche',
        body: [
          'Créez les formes habituelles : `anna.smith@`, `asmith@`, `anna@`, etc. Envoyez-les en un appel. Si l’une est `send` et les autres `kill`, vous avez l’adresse.',
          'Si toutes sont `hold` et que `checks.catch_all` vaut `true`, le domaine accepte toutes les adresses, et aucune vérification ne peut vous dire quelle forme est correcte. N’écrivez pas à toutes. Utilisez un autre canal.',
        ],
      },
      {
        heading: 'Ce que ça coûte',
        body: [
          `Chaque forme est une vérification. 6 formes pour ${n(1000)} personnes représentent ${n(6000)} crédits : moins d’un pack, ${DEAL}. Si le domaine n’a pas de serveur de messagerie, la vérification DNS gratuite de l’outil en ligne de commande le trouve avant que vous utilisiez un crédit.`,
        ],
      },
      {
        heading: 'Règles',
        body: [
          'L’adresse d’une personne est une donnée personnelle dans de nombreux pays, même si vous l’avez devinée. Ayez une raison de l’utiliser, dites à la personne où vous l’avez obtenue, et arrêtez quand elle le demande.',
        ],
      },
    ],
  },
  newsletters: {
    title: 'Vérifier une liste de newsletter avant un gros envoi',
    short:
      'Retirez les adresses mortes avant un gros envoi, et payez votre outil d’e-mailing pour moins de contacts.',
    lead: 'La plupart des outils d’e-mailing facturent au contact, et ils surveillent votre taux de bounce. Retirez les adresses mortes avant un gros envoi.',
    description:
      'Vérifiez les abonnés de votre newsletter avant un gros envoi : retirez les boîtes mail mortes, protégez le taux de bounce, et payez pour moins de contacts.',
    sections: [
      {
        heading: 'Comment ça marche',
        body: [
          'Exportez les abonnés qui n’ont ouvert aucun message depuis quelques mois. C’est chez eux qu’une boîte mail morte est probable. Vérifiez-les par groupes de 100, et retirez les adresses `kill` de la liste.',
          'Gardez les adresses `hold` si la personne a confirmé son adresse lors de l’abonnement. Une adresse confirmée sur un domaine catch-all est une vraie adresse.',
        ],
      },
      {
        heading: 'Avant d’importer dans un nouvel outil',
        body: [
          'Un nouvel outil d’e-mailing regarde de près vos premiers envois. Vérifiez la liste avant l’import, pour que le premier envoi ait peu de bounces.',
        ],
      },
      {
        heading: 'Ce que ça coûte',
        body: [
          `${DEAL}. Une liste de ${n(25_000)} demande 3 packs, ${usd(27)}, et il reste ${n(5000)} vérifications.`,
        ],
      },
    ],
  },
  'import-checks': {
    title: 'Vérifier les fichiers que vos clients importent',
    short:
      'Vos clients importent des contacts dans votre produit. Montrez-leur d’abord les mauvaises lignes.',
    lead: 'Vos clients importent des contacts dans votre produit, et c’est votre domaine qui envoie les e-mails. Montrez-leur les mauvaises lignes avant la fin de l’import.',
    description:
      'Vérifiez les contacts importés dans votre propre produit : appelez l’API de vérification d’e-mails pour chaque fichier et montrez les lignes qui ne peuvent pas recevoir d’e-mails.',
    sections: [
      {
        heading: 'Comment ça marche',
        body: [
          'Quand un client importe un fichier, envoyez les adresses par groupes de 100 à `POST /v1/verify` depuis une tâche en arrière-plan. Affichez les lignes `kill` avec `reason`, une phrase qu’une personne peut lire.',
          'La vérification DNS gratuite est aussi une bibliothèque : `mxprobe-core` s’exécute dans votre propre processus Node, sans clé, et trouve les domaines morts avant que vous utilisiez un crédit.',
        ],
      },
      {
        heading: 'Une clé pour chaque partie de votre produit',
        body: [
          'Un compte a jusqu’à 10 clés, et toutes utilisent le même solde. Créez une clé pour la production et une pour les tests : vous pouvez révoquer l’une sans arrêter l’autre. La [page Utilisation](/dashboard/usage) montre les vérifications de chaque jour.',
        ],
      },
      {
        heading: 'Limites',
        body: [
          'La limite de 60 vérifications par minute vaut pour le compte, pas pour une clé. Si vos clients importent de gros fichiers, mettez les appels dans une file d’attente et utilisez `retry_after_seconds`. Écrivez-nous s’il vous en faut plus.',
        ],
      },
    ],
  },
};
