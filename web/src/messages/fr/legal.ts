// The terms and the privacy policy in French. SAME CLAUSES, SAME ORDER as in ../en/legal.ts.
import type { LegalText } from '@/lib/prose';
import type { Legal } from '../en/legal';

const terms: LegalText = {
  title: 'Conditions d’utilisation',
  description: 'Les conditions d’utilisation de l’API et du site MX Probe.',
  intro:
    'Dernière mise à jour : {date}. Rédigées volontairement en termes simples. Si une ligne n’est pas claire, écrivez à hello@mxprobe.dev.',
  sections: [
    {
      heading: '1. Ce qu’est le service',
      blocks: [
        'MX Probe (« le service », « nous ») est une API HTTP qui vérifie si une adresse e-mail peut recevoir des e-mails. Elle lit les enregistrements DNS du domaine et interroge le serveur de messagerie du domaine au sujet de la boîte mail. Elle n’envoie jamais de message à l’adresse. Le service est exploité par le vendeur indiqué sur votre reçu. L’outil en ligne de commande, le serveur MCP local et le moteur sont open source sous licence MIT, et cette licence s’applique à eux.',
      ],
    },
    {
      heading: '2. Votre compte et vos clés',
      blocks: [
        [
          'Vous vous connectez avec une adresse e-mail ou avec un compte Google. Vous êtes responsable de chaque requête effectuée avec une clé de votre compte, y compris lorsqu’elle est effectuée par un agent ou une application connectée.',
          'Gardez vos clés secrètes. Révoquez une clé dans le tableau de bord dès que vous pensez qu’elle a fuité ; vous pouvez en créer une nouvelle immédiatement.',
          'Si vous autorisez une application à se connecter à votre compte, elle reçoit sa propre clé et utilise vos crédits. Vous pouvez révoquer cette clé dans le tableau de bord à tout moment.',
          'Une personne ou une entreprise par compte. Ne créez pas d’autres comptes pour obtenir davantage de vérifications gratuites.',
        ],
      ],
    },
    {
      heading: '3. Crédits et paiement',
      blocks: [
        [
          'Les crédits sont prépayés. Un crédit correspond à une adresse vérifiée. Une adresse avec une erreur de syntaxe ne coûte rien, un doublon dans un appel compte une seule fois, une vérification dont le serveur de messagerie était injoignable est remboursée, et une requête en échec ne coûte rien. Le tableau actuel figure sur [la page des crédits](/docs/credits).',
          'Les crédits n’expirent pas. Le solde ne descend jamais en dessous de zéro.',
          'Le paiement s’effectue par carte via Stripe. Les prix sont en dollars américains.',
          'Remboursements : les crédits inutilisés d’un pack acheté au cours des 14 derniers jours sont remboursés sur demande. Les crédits utilisés ne sont pas remboursés. Si le service est arrêté, les crédits payés inutilisés sont remboursés au prorata.',
        ],
      ],
    },
    {
      heading: '4. Utilisation acceptable',
      blocks: [
        'Vous pouvez vérifier les adresses que vous avez une raison licite d’utiliser. Il vous est interdit de :',
        [
          'Utiliser le service pour trouver ou collecter au hasard des adresses de personnes, ou pour préparer du spam, une fraude ou du harcèlement.',
          'Revendre un accès brut à l’API, ou exploiter un service dont la fonction principale est de reproduire l’API en miroir. L’utilisation de l’API à l’intérieur de votre propre produit est autorisée.',
          'Tenter de contourner les limites de débit, ou perturber le service ou les serveurs de messagerie qu’il interroge.',
          'Utiliser le service là où cela serait illégal pour vous.',
        ],
        'Nous pouvons suspendre une clé ou un compte qui enfreint ces règles, avec remboursement des crédits payés inutilisés, sauf si l’infraction était délibérée.',
      ],
    },
    {
      heading: '5. Les résultats',
      blocks: [
        'Un résultat dit ce que le serveur de messagerie a répondu à ce moment-là. Ce n’est ni une promesse qu’un message arrivera, ni une autorisation d’écrire à la personne. Vous décidez de ce que vous faites d’un résultat, et vous êtes responsable des adresses que vous envoyez à l’API, y compris des droits des personnes à qui elles appartiennent.',
      ],
    },
    {
      heading: '6. Disponibilité et modifications',
      blocks: [
        [
          'L’état en direct figure sur la [page de statut](/status). Il n’y a aucune garantie de disponibilité, sauf si vous avez un accord signé.',
          'Les endpoints et les prix peuvent changer. Les hausses de prix et les endpoints supprimés sont annoncés par e-mail au moins 30 jours à l’avance. Les crédits déjà achetés conservent leur valeur en crédits.',
          'Nous pouvons mettre fin au service avec un préavis de 60 jours et un remboursement au prorata des crédits payés inutilisés.',
        ],
      ],
    },
    {
      heading: '7. Responsabilité',
      blocks: [
        'Le service est fourni en l’état. Dans la mesure permise par la loi, nous ne sommes pas responsables des dommages indirects, du manque à gagner ni de la perte de données, et notre responsabilité totale pour toute réclamation est limitée au montant que vous nous avez payé au cours des 12 mois précédant la réclamation. Rien dans les présentes ne limite la responsabilité en cas de faute intentionnelle, de négligence grave, ou lorsque la loi n’autorise pas de limitation.',
      ],
    },
    {
      heading: '8. Dispositions diverses',
      blocks: [
        [
          'Confidentialité : voir la [politique de confidentialité](/privacy).',
          'Les présentes conditions sont régies par le droit du pays du vendeur indiqué sur votre reçu, dont les tribunaux sont compétents, sauf disposition contraire du droit de la consommation de votre pays.',
          'Si nous modifions ces conditions, la date en haut de la page change et les clients disposant de crédits payés reçoivent un e-mail. Continuer à utiliser le service après 14 jours vaut acceptation de la modification.',
        ],
      ],
    },
  ],
};

const privacy: LegalText = {
  title: 'Politique de confidentialité',
  description:
    'Ce que MX Probe conserve sur vous et sur les adresses que vous vérifiez, pourquoi, et pendant combien de temps.',
  intro:
    'Dernière mise à jour : {date}. Le responsable du traitement est le vendeur indiqué sur votre reçu ; contact : hello@mxprobe.dev.',
  sections: [
    {
      heading: 'Ce que nous conservons',
      blocks: [
        {
          head: ['Données', 'Pourquoi', 'Durée de conservation'],
          rows: [
            [
              'Les adresses que vous vérifiez et leurs résultats',
              'Débogage, et questions sur un résultat',
              '24 heures, puis suppression',
            ],
            [
              'Votre adresse e-mail',
              'Codes de connexion, votre clé, notifications concernant vos crédits et le service',
              'Tant que le compte existe',
            ],
            [
              'L’adresse IP qui a créé le compte',
              'Les vérifications gratuites sont accordées une fois par adresse IP en 30 jours',
              'Tant que le compte existe',
            ],
            [
              'Les clés API sous forme de hash, avec les premiers caractères et le nom ; pour une application connectée, le nom de l’application',
              'Authentification et liste dans le tableau de bord',
              'Tant que le compte existe',
            ],
            [
              'Les applications qui s’enregistrent auprès du serveur MCP : le nom et les adresses de retour que l’application donne',
              'Connecter l’application et vous montrer son nom',
              '90 jours si personne n’autorise l’application ; plus longtemps si quelqu’un l’autorise',
            ],
            [
              'Les vérifications de chaque jour : le nombre de requêtes et de résultats, sans les adresses',
              'La page Utilisation',
              'Tant que le compte existe',
            ],
            [
              'Les crédits : vérifications gratuites, achats, remboursements, avec la référence Stripe et le montant',
              'Votre solde et son historique, preuve d’achat',
              'Tant que le compte existe, et plus longtemps lorsque le droit comptable l’exige',
            ],
            [
              'Les codes de connexion sous forme de hash, avec l’adresse et l’adresse IP qui les ont demandés',
              'Connexion, protection contre les abus',
              '24 heures',
            ],
            [
              'Une connexion avec Google : votre adresse e-mail, jusqu’à ce que la connexion soit terminée',
              'Connexion',
              '20 minutes au maximum',
            ],
            [
              'Les sessions : un hash du jeton de session et l’adresse IP',
              'Vous garder connecté',
              'Jusqu’à votre déconnexion, 30 jours au maximum',
            ],
            [
              'Les avis que vous envoyez : le message, votre adresse si vous la donnez, l’adresse IP',
              'Les lire et y répondre',
              'Jusqu’à ce que vous nous demandiez de les supprimer',
            ],
            [
              'Les journaux du serveur avec l’adresse IP, le user agent et le chemin de la requête',
              'Sécurité et débogage',
              '30 jours',
            ],
          ],
        },
        'Nous ne vendons pas de données, et nous n’utilisons les adresses que vous vérifiez pour rien d’autre que la vérification. Les journaux du serveur ne contiennent pas le corps des requêtes : ils ne contiennent donc aucune adresse vérifiée ni aucune clé.',
      ],
    },
    {
      heading: 'Les adresses que vous vérifiez',
      blocks: [
        'Nous agissons comme sous-traitant pour ces adresses, sur vos instructions. Pour vérifier une adresse, notre serveur interroge le serveur de messagerie de son domaine : ce serveur de messagerie voit donc l’adresse. Aucune autre entreprise ne la reçoit. Le serveur MCP hébergé fonctionne de la même manière que l’API. La vérification gratuite de l’outil en ligne de commande et du serveur MCP local s’exécute sur votre propre machine et ne nous envoie aucune adresse.',
      ],
    },
    {
      heading: 'Connexion avec Google',
      blocks: [
        'Si vous choisissez « Continuer avec Google », Google nous communique votre adresse e-mail et le fait qu’elle est confirmée. Nous ne demandons rien d’autre : ni nom, ni contacts, ni accès à vos e-mails. Nous utilisons l’adresse uniquement pour vous connecter au compte qui porte cette adresse, et nous ne conservons aucun jeton de Google. Google apprend que vous vous êtes connecté à MX Probe. Vous pouvez toujours vous connecter avec un code par e-mail à la place de Google.',
      ],
    },
    {
      heading: 'Qui traite des données pour nous',
      blocks: [
        [
          '**OVH** : le serveur de l’API, la base de données et ce site web.',
          '**Stripe** : les paiements. Les données de votre carte vont uniquement à Stripe ; nous ne les voyons jamais.',
          '**Resend** : les codes de connexion, votre clé et les confirmations par e-mail.',
          '**Sequenzy** : l’e-mail qui signale que vos crédits sont bas.',
          '**Telegram** : les notifications à l’exploitant concernant un achat, des crédits bas ou un avis envoyé par un utilisateur. Une notification peut contenir votre adresse e-mail et le texte de votre avis, jamais une adresse que vous avez vérifiée.',
          '**Umami**, sur notre propre serveur : la mesure d’audience sans cookies. Umami enregistre la page, le site référent, le pays, le navigateur et la taille d’écran, ainsi que des actions sur le site, comme une étape de la connexion ou le début d’un paiement. Une action est enregistrée uniquement avec des codes fixes, jamais avec la clé, votre adresse e-mail ou un texte que vous avez saisi.',
        ],
      ],
    },
    {
      heading: 'Base légale',
      blocks: [
        'Le contrat, pour tout ce qui est nécessaire à la gestion de votre compte et à la facturation. L’intérêt légitime, pour les journaux de sécurité, la détection des abus et la mesure d’audience sans cookies. L’obligation légale, pour les documents comptables. Ce site ne dépose aucun cookie. Votre navigateur garde la session dans son stockage local jusqu’à votre déconnexion, ainsi que la langue que vous choisissez.',
      ],
    },
    {
      heading: 'Vos droits',
      blocks: [
        'Vous pouvez voir vos clés, votre utilisation et vos crédits dans le tableau de bord à tout moment. Écrivez à hello@mxprobe.dev pour exporter ou supprimer votre compte. La suppression efface l’adresse e-mail et les clés, et ne conserve que ce que le droit comptable exige. Si vous êtes dans l’UE/EEE ou au Royaume-Uni, vous pouvez aussi introduire une réclamation auprès de votre autorité de protection des données.',
        'Si quelqu’un a vérifié votre adresse avec ce service, l’enregistrement disparaît après 24 heures. Vous pouvez nous écrire si vous ne voulez pas que votre adresse soit vérifiée.',
      ],
    },
    {
      heading: 'Modifications',
      blocks: [
        'La date en haut de la page change à chaque modification. Les clients disposant de crédits payés reçoivent un e-mail en cas de modification importante. Les règles du service figurent dans les [conditions d’utilisation](/terms).',
      ],
    },
  ],
};

export const legal: Legal = {
  translation:
    'Cette traduction est fournie pour faciliter la lecture ; seule la [version anglaise]({href}) fait foi.',
  terms,
  privacy,
};
