# Yugo : cahier des charges

Public : l'agent qui code, et la trace du projet (D22). Source des futures issues GitHub et des BPMN. Les décisions citées (Dxx, Qxx) sont dans [DECISIONS.md](../DECISIONS.md), l'analyse dans [ANALYSE.md](../ANALYSE.md).

## 0. Conventions

- Identifiant d'exigence : `EX-<processus>-<nn>` (ex. `EX-CON-03`). **Jamais renuméroté ni réutilisé** ; une exigence retirée reste listée « retirée ».
- Niveau : `MUST` (bloquant pour la version), `SHOULD` (souhaité).
- Version : `V0` à `V4` (voir chapitre 4). La matrice de suivi est générée à partir de cette colonne.
- Test : `Étant donné / Quand / Alors`, abrégé `É/Q/A`. Toute exigence `MUST` a un test automatisé, sauf mention « manuel ».
- `[à confirmer]` : hypothèse par défaut retenue en attendant la réponse de Rudy ; l'exigence peut changer.
- Chaque processus indique : acteurs, déclencheur, étapes, cas d'erreur, état final (entrée directe des BPMN).

Glossaire : **admin** = administrateur, seul rôle privilégié. **Utilisateur** = compte ordinaire. **Asset** = fichier stocké. **Original** = fichier tel qu'envoyé, jamais modifié. **Dérivé** = miniature, aperçu ou transcodage, régénérable. **Support** = volume de stockage physique, identifié par un identifiant (D14).

## 1. Contraintes transverses

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-TRA-01 | MUST | V0 | Stack : Vue 3 + Vite en PWA (D1, D9), Fastify + TypeScript + drizzle + PostgreSQL, Docker Compose, Traefik existant (D2). Aucun code, clé ni API partagé avec abflow ou abview (D12). | Revue : aucune dépendance vers ces projets. |
| EX-TRA-02 | MUST | V0 | Dépôt AGPL-3.0 (D10). Aucun secret, IP, adresse Tailscale ni `.env` versionné ; `.env.example` fourni. | CI : détection de secrets verte ; `git ls-files` sans `.env`. |
| EX-TRA-03 | MUST | V0 | Aucune illustration, logo ni capture Ankama dans le dépôt ; seules les couleurs (D6). | Revue de PR ; recherche des extensions d'image à chaque PR. |
| EX-TRA-14 | MUST | V0 | Couverture de tests de **toute** l'application (API, web, scripts) : 100 % des lignes, instructions et fonctions, seuil bloquant en CI ; branches visées à 100 % `[à confirmer]`. Aucun fichier exclu sans justification écrite en PR. | CI échoue si un fichier passe sous 100 %. |
| EX-TRA-13 | MUST | V0 | Thème défini par variables CSS (jetons de couleur), clair et sombre ; palette finale extraite des images de référence de Rudy (T3) `[à préciser]`, couleurs provisoires d'ici là. | Changer les variables change toute l'interface ; aucune couleur en dur dans les composants. |
| EX-TRA-04 | MUST | V0 | Pipeline `bam` (D7) : branches `dev`, `staging`, `main`, image construite une fois, promotion par digest, `services.json`, route de santé, dependabot vers `dev`. Aucun push direct sur ces branches. | Ruleset actif ; push direct refusé. |
| EX-TRA-05 | MUST | V0 | Interface en français, sans jargon. Navigation latérale (barre à gauche sur ordinateur, barre du bas sur mobile) (D21). | Test e2e : navigation présente aux deux largeurs. |
| EX-TRA-06 | MUST | V0 | Couches séparées : stockage de fichiers derrière une interface remplaçable ; chemins **relatifs** à un support, identifiant de support en base (D14, migration NAS). | Test : changer la racine d'un support ne casse aucun accès. |
| EX-TRA-07 | MUST | V0 | Secrets fournis par fichiers (pas de variables d'environnement en clair dans les images). PostgreSQL et services internes non exposés hors du réseau Docker. | Scan de ports depuis l'extérieur : seuls 80/443. |
| EX-TRA-08 | MUST | V0 | Journaux applicatifs **et journaux d'accès Traefik** : jamais de nom de fichier, de nom de dossier ni de contenu (sinon D17 est violé) ; URLs avec identifiants opaques seulement ; recherche et filtres en POST, jamais en paramètre d'URL. | Test : envoyer `secret-π.jpg` et chercher `secret`, la chaîne est absente de tous les journaux (appli, Traefik) et métriques. |
| EX-TRA-09 | MUST | V1 | Chaque requête de fichier, miniature, aperçu ou Range vérifie **côté serveur** que l'appelant est propriétaire. Réponse 404 (pas 403) pour un élément d'autrui. | Deux utilisateurs : A obtient 404 sur chaque URL de B (fichier, miniature, aperçu, Range). |
| EX-TRA-10 | MUST | V0 | Protection CSRF sur toute requête modifiante ; cookies `HttpOnly`, `Secure`, `SameSite=Lax` minimum. | Requête cross-site sans jeton refusée. |
| EX-TRA-11 | MUST | V1 | Noms de stockage générés par le serveur ; le nom d'origine est une donnée, jamais un chemin. Traversée de chemin impossible. | Test : nom `../../x`, `..%2f`, nom Unicode, nom de 1000 caractères. |
| EX-TRA-12 | MUST | V1 | Validation du type réel (signature) et de la taille ; limite configurable par fichier. | Test : `.jpg` contenant un exécutable est refusé ou traité comme `application/octet-stream`. |

### Modèle de menace (D17, D19)

| Adversaire | Protégé par Yugo en V1 ? |
|---|---|
| Utilisateur curieux (autre compte) | Oui : EX-TRA-09. |
| Admin via l'interface Yugo | Oui : aucune API admin n'expose noms, dossiers, contenu (EX-ADM-02). |
| Admin avec accès shell (root sur le Pi) ou administrateur Pocket ID | **Non** en V1 : peut lire les fichiers sur disque ou se connecter en tant que n'importe quel compte. `[à confirmer]` |
| Vol d'une sauvegarde | Oui : sauvegardes chiffrées (EX-SAU-06). |
| Vol du disque de production | Non en V1 (fichiers en clair sur le support). `[à confirmer]` |

Hypothèse par défaut `[à confirmer]` (Rudy) : la promesse D17 est « **dans l'application** ». Le chiffrement à clé utilisateur (D19) est reporté et reste une piste ; il changerait P6 et P7 (pas de miniature côté serveur). La promesse faite aux utilisateurs doit reprendre exactement ce tableau.

## 2. Processus, dans l'ordre logique

### P1 Amorçage (premier admin)

Acteurs : Rudy, système. Déclencheur : premier démarrage sur base vide. État final : un seul compte admin lié à Pocket ID.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-AMO-01 | MUST | V0 | Au premier démarrage, la commande `yugo admin:init <email>` crée l'admin (rôle `admin`, état `invité`) et affiche un lien d'invitation à usage unique. Aucune route web d'amorçage ouverte. | É base vide / Q lancer la commande / A un admin existe et la route web d'amorçage n'existe pas. |
| EX-AMO-02 | MUST | V0 | La commande échoue si un admin existe déjà. | É admin présent / Q relancer / A code de sortie non nul, base inchangée. |
| EX-AMO-03 | MUST | V0 | Au moins un second admin ou une procédure documentée de reprise (EX-REC-05) évite le blocage si l'unique admin perd son accès. | Manuel : procédure déroulée sur base de test. |

### P2 Création de compte et invitation

Acteurs : admin, futur utilisateur. Déclencheur : l'admin crée un compte. État final : compte `invité` avec jeton valide.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-CPT-01 | MUST | V0 | Pas d'inscription libre (D16). Seul l'admin crée un compte : nom, e-mail, quota. | É anonyme / Q POST création / A 401. É utilisateur non admin / Q POST création / A 403. |
| EX-CPT-02 | MUST | V0 | Création → jeton d'invitation aléatoire (≥128 bits), stocké **haché**, usage unique, durée 72 h, envoyé par e-mail (SMTP). Un nouveau jeton annule l'ancien. | É jeton utilisé / Q rejouer / A refus. É jeton expiré / A refus. |
| EX-CPT-03 | MUST | V0 | Compte lié à Pocket ID par **(émetteur, sujet)**, jamais par e-mail seul. | É même e-mail, autre sujet / Q connexion / A aucun accès au compte existant. |
| EX-CPT-04 | MUST | V0 | Réponses identiques (message, durée) pour jeton inconnu, expiré ou utilisé. Limitation de débit sur la page d'invitation (D20). | Test de timing et de message. |
| EX-CPT-06 | MUST | V0 | À la création, l'admin crée aussi l'utilisateur dans Pocket ID et lui fait envoyer un code d'accès unique pour enregistrer sa première passkey ; l'e-mail d'invitation Yugo (EX-CPT-02) renvoie vers ce parcours. `[à confirmer]` : étape manuelle ou via l'API de Pocket ID, à vérifier dans sa documentation. | Invité sans compte Pocket ID : le parcours aboutit à une passkey et à une session. |
| EX-CPT-05 | SHOULD | V1 | L'admin peut renvoyer, révoquer l'invitation, désactiver ou supprimer un compte (voir P8 pour la suppression). | Test par action. |

### P3 Première connexion et enregistrement de la passkey

Acteurs : utilisateur invité, Pocket ID. Déclencheur : clic sur le lien d'invitation. État final : compte `actif`, passkey enregistrée, session ouverte.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-PRE-01 | MUST | V0 | Le lien déclenche un flux OIDC code + PKCE vers Pocket ID (découverte du fournisseur, `state` et `nonce` vérifiés). | Test d'intégration avec Pocket ID de test ; `state` falsifié → refus. |
| EX-PRE-02 | MUST | V0 | Au retour, le sujet est lié au compte invité, le jeton consommé, l'état passe à `actif`, en une transaction. | Échec en cours de route : jeton non consommé. |
| EX-PRE-03 | MUST | V0 | Aucun mot de passe géré par Yugo (règle plan initial). Les passkeys sont gérées par Pocket ID ; Yugo invite à en enregistrer une deuxième sur un autre appareil. | Revue : aucune table ni colonne de mot de passe. |
| EX-PRE-04 | SHOULD | V1 | Écran d'information expliquant la récupération (P5) avant la fin de l'inscription. | Manuel. |

### P4 Connexion et sessions

Acteurs : utilisateur, admin. Déclencheur : ouverture de Yugo sans session. État final : session valide.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-CON-01 | MUST | V0 | Connexion par OIDC code + PKCE ; l'identité vient du jeton d'identité vérifié (signature, émetteur, audience, expiration). | Jeton signé par une autre clé → refus. |
| EX-CON-02 | MUST | V0 | Session serveur, identifiant aléatoire en cookie `HttpOnly`/`Secure`/`SameSite=Lax`, durée absolue 30 jours, inactivité 7 jours (validé). | Session expirée → 401. |
| EX-CON-03 | MUST | V0 | Déconnexion : session détruite côté serveur. « Déconnecter tous mes appareils » liste et révoque les sessions. | Session révoquée → 401 immédiat. |
| EX-CON-04 | MUST | V0 | Compte `désactivé` ou `supprimé` : connexion refusée, sessions existantes révoquées. | Désactiver pendant une session → 401 à la requête suivante. |
| EX-CON-05 | MUST | V0 | Anti force brute (D20) : **où** chaque mesure s'applique est explicite : (a) tentatives sur Pocket ID : réglages de Pocket ID et CrowdSec/Traefik, hors code Yugo ; (b) jetons d'invitation : dans Yugo, 10 essais par minute par adresse et par jeton, verrouillage de 15 min du jeton après 10 échecs (réponse 429) ; (c) alerte admin par e-mail après 10 échecs en 10 minutes (adresse ou compte). La limitation de débit Traefik et CrowdSec devant Yugo est exigée dès la V0 (EX-SUP-05). | (b) 11e essai en 1 min → 429 ; jeton verrouillé 15 min ; (c) e-mail envoyé. |
| EX-CON-06 | MUST | V0 | Le rôle est lu en base à chaque requête, jamais dans un jeton modifiable par le client. | Rôle changé → effet immédiat. |
| EX-CON-07 | MUST | V1 | L'identité est revérifiée auprès de Pocket ID au plus toutes les 24 h (jeton de rafraîchissement ou redirection silencieuse). Échec ou sujet absent : session révoquée et compte `désactivé`. | Sujet supprimé dans Pocket ID : au plus 24 h plus tard, 401 et état `désactivé`. |

### P5 Récupération de compte (D5)

Acteurs : utilisateur, admin. Déclencheur : perte d'un appareil ou de toutes les passkeys. État final : nouvelle passkey enregistrée, anciennes sessions révoquées.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-REC-01 | MUST | V0 | Au moins deux passkeys encouragées (EX-PRE-03) : la perte d'un appareil ne bloque pas. | Manuel. |
| EX-REC-02 | MUST | V0 | Perte de toutes les passkeys : l'utilisateur prévient l'admin, qui fait générer dans Pocket ID un code d'accès à usage unique (24 h) envoyé à l'e-mail du compte ; l'utilisateur enregistre une nouvelle passkey **chez Pocket ID**. L'admin ne voit jamais le code. `[à confirmer]` : capacités de Pocket ID à vérifier dans sa documentation. | É code / Q utilisé deux fois / A refus par Pocket ID ; (émetteur, sujet) inchangé côté Yugo. |
| EX-REC-03 | MUST | V0 | La récupération révoque toutes les sessions du compte et prévient l'utilisateur par e-mail. | Sessions révoquées ; e-mail envoyé. |
| EX-REC-04 | MUST | V0 | Une seule voie : **même sujet**. Yugo ne rattache jamais un compte à un autre sujet (EX-CPT-03, EX-ADM-04). L'admin ne peut pas ouvrir de session au nom de l'utilisateur via Yugo. | Aucune route Yugo ne modifie le sujet d'un compte ; aucune route admin ne crée de session pour autrui. |
| EX-REC-05 | MUST | V0 | Procédure documentée si l'admin perd lui-même l'accès (accès shell, Pocket ID). | Manuel, répétée une fois avant V1. |

### P6 Drive : dossiers, envoi, aperçu, corbeille

Acteurs : utilisateur. Déclencheur : action dans l'interface. État final : fichiers rangés, comptés au quota.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-DRI-01 | MUST | V1 | Dossiers librement créés, renommés, déplacés, imbriqués (D13). Déplacer un dossier dans lui-même ou un descendant est refusé. | Test du cycle. |
| EX-DRI-02 | MUST | V1 | Tout type de fichier accepté (D13) dans les limites de EX-TRA-12. Noms normalisés en Unicode NFC (iOS envoie du NFD) ; même nom dans un dossier : fenêtre de choix « Remplacer » (l'ancienne version va à la corbeille, restaurable 30 jours), « Garder les deux » (suffixe automatique) ou « Annuler » `[à confirmer]`. Jamais d'écrasement silencieux. | `é` NFD et NFC dans le même dossier : un seul nom normalisé, deux fichiers distincts. |
| EX-DRI-03 | MUST | V1 | Envoi **reprenable** par morceaux (protocole ouvert type tus), taille de morceau configurable, flux sans chargement complet en mémoire. | Coupure à 50 % : reprise sans renvoyer les 50 % déjà reçus ; RAM stable sur un fichier de 4 Go. |
| EX-DRI-04 | MUST | V1 | Intégrité : SHA-256 calculé côté serveur sur le fichier reçu ; l'envoi n'est « terminé » qu'après écriture complète et vérification. Les morceaux incomplets sont purgés après 24 h. | Fichier tronqué → jamais visible ; purge vérifiée. |
| EX-DRI-05 | MUST | V1 | **Aucune gestion des doublons** : l'utilisateur fait ce qu'il veut. Chaque envoi crée un fichier distinct, même identique à un autre ; aucune déduplication, ni dans un compte ni entre comptes (donc aucune fuite d'existence). Le SHA-256 ne sert qu'à l'intégrité (EX-DRI-04). Chaque fichier compte pour son plein poids dans le quota. | A envoie deux fois le même fichier : deux fichiers, quota doublé. A et B envoient le même fichier : aucun indice visible pour l'un de l'existence chez l'autre. |
| EX-DRI-06 | MUST | V1 | Quota (D16) : réservé au début de l'envoi, libéré si échec ; envois simultanés ne peuvent pas dépasser le quota ; la corbeille compte dans le quota jusqu'à purge (30 jours) ; quota abaissé sous l'usage : lecture et suppression seules, plus d'envoi. | Deux envois parallèles dépassant ensemble le quota : un seul réussit. |
| EX-DRI-07 | MUST | V1 | Disque plein distinct du quota : message explicite, aucun fichier partiel conservé, alerte admin. | Volume de test plein : envoi échoue proprement. |
| EX-DRI-08 | MUST | V1 | Aperçu et lecture dans l'application : image, vidéo (lecture partielle Range), PDF, texte, audio. Le HTML et le SVG ne sont **jamais** rendus dans l'origine de l'application : servis en `Content-Disposition: attachment` ou dans un `iframe sandbox` avec CSP stricte ; `X-Content-Type-Options: nosniff` partout. | Un SVG avec `<script>` ne s'exécute pas. |
| EX-DRI-09 | MUST | V1 | Traitement de fichiers non fiables (sharp, ffmpeg) : limites de pixels, de durée, de mémoire et de temps par tâche ; échec → fichier conservé sans aperçu, état `aperçu indisponible`. | Image « bombe de décompression » : tâche tuée, Yugo reste disponible. |
| EX-DRI-10 | MUST | V1 | Corbeille : suppression logique, restauration, purge automatique à 30 jours (validé), vidage manuel ; la suppression définitive efface original et dérivés. | Après purge, fichiers absents du disque. |
| EX-DRI-11 | MUST | V1 | Téléchargement de l'original à l'octet près, un fichier ou un dossier (archive en flux). | SHA-256 du téléchargement = SHA-256 de l'envoi. |
| EX-DRI-12 | SHOULD | V1 | Recherche **par nom** dans ses propres fichiers, requête en POST (EX-TRA-08). La recherche avancée (contenu, personnes) est en V4. | Test de portée : aucun résultat d'autrui ; terme absent des journaux. |

### P7 Galerie

Acteurs : utilisateur. Déclencheur : ouverture de la galerie. État final : photos et vidéos de tous ses dossiers, par date.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-GAL-01 | MUST | V1 | Vue rassemblant photos et vidéos de tous ses dossiers, regroupées par date de prise de vue (D13). | Fichiers de deux dossiers dans une même vue. |
| EX-GAL-02 | MUST | V1 | Date : EXIF `DateTimeOriginal`, sinon date de création du conteneur vidéo, sinon date d'envoi. Photo sans fuseau : interprétée en heure Europe/Paris, sans décalage (validé) (réglage de fuseau par compte hors V1). | Test sur 5 jeux : avec/sans EXIF, avec/sans fuseau, vidéo. |
| EX-GAL-03 | MUST | V1 | Miniatures et aperçus générés en tâche de fond (file en base), régénérables ; les originaux ne sont jamais modifiés ni leurs métadonnées retirées (Q1 : politique `[à confirmer]` = originaux intacts). | SHA-256 de l'original inchangé après traitement. |
| EX-GAL-04 | MUST | V1 | Orientation EXIF appliquée aux dérivés ; HEIC converti en JPEG ou WebP pour l'affichage. | Photo portrait iPhone affichée droite. |
| EX-GAL-05 | MUST | V1 | Les coordonnées GPS des métadonnées ne sont jamais exposées à un autre compte. | Aucun endpoint d'autrui ne renvoie l'EXIF. |
| EX-GAL-06 | MUST | V1 | Défilement fluide de 10 000 éléments (pagination par curseur, chargement paresseux). | Test de charge : défilement sans requête > 100 éléments. |
| EX-GAL-07 | SHOULD | V1 | Lecture vidéo : transcodage à la demande **seulement** si le navigateur ne lit pas le format ; sinon lecture directe. Sur le Pi : pas d'encodeur H.264 matériel (à vérifier), tâches limitées à un travail à la fois. | Une seule tâche ffmpeg simultanée. |
| EX-GAL-08 | SHOULD | V4 | Albums, partage familial, recherche avancée (hors périmètre V1 à V3). | — |

### P8 Administration (sans voir le contenu)

Acteurs : admin. État final : comptes et quotas gérés, aucun contenu visible.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-ADM-01 | MUST | V1 | L'admin voit par compte : nom, e-mail, état, quota, espace utilisé, date de dernière connexion. Rien d'autre (D17) `[à confirmer]`. | Réponse JSON de l'API admin comparée à une liste blanche de champs. |
| EX-ADM-02 | MUST | V1 | Aucun endpoint admin ne renvoie noms de fichiers, de dossiers, nombres de fichiers par dossier, dérivés ni contenu. | Test automatisé sur tous les endpoints `/admin`. |
| EX-ADM-03 | MUST | V1 | L'admin crée, désactive, supprime un compte, change le quota à tout moment (D16). Suppression : confirmation explicite, export proposé à l'utilisateur d'abord, données effacées puis purge des sauvegardes selon la rétention (délai affiché). | Compte supprimé : sessions révoquées, fichiers absents, sujet Pocket ID délié. |
| EX-ADM-04 | MUST | V1 | Désynchronisation avec Pocket ID : détectée par la revérification d'identité (EX-CON-07) ou à la connexion suivante ; le compte passe `désactivé` ; jamais de réattribution à un autre sujet. | Sujet supprimé côté Pocket ID simulé : compte `désactivé` au plus 24 h plus tard. |
| EX-ADM-05 | MUST | V1 | Journal d'audit des actions admin (qui, quoi, quand), sans contenu d'utilisateur, non modifiable depuis l'interface. | Chaque action admin produit une ligne. |
| EX-ADM-06 | SHOULD | V1 | Espaces dédiés (D14) : un support réservé à un utilisateur, avec capacité propre ; affectation par l'admin. À préciser avant implémentation (voir ANALYSE.md). | `[à préciser]` |

### P9 Sauvegarde système (3-2-1) et restauration

Acteurs : admin, système. Déclencheur : planification quotidienne. État final : copie locale, copie sur second support, copie hors site, restauration prouvée.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-SAU-01 | MUST | V1 | Sauvegarde quotidienne. Base : dumps, rétention 14 quotidiennes + 8 hebdomadaires (modèle `abatelier/scripts/backup`). Fichiers : sauvegarde **incrémentale dédupliquée** (restic, recommandé `[à confirmer]`), même rétention ; pas de copies complètes multipliées. | Rotation vérifiée ; volume des fichiers sauvegardés ≈ 1× l'original après 3 jours sans changement. |
| EX-SAU-02 | MUST | V1 | Règle 3-2-1 : 3 copies, 2 supports, **1 hors site** (le trou majeur, ANALYSE §3) ; prérequis de la mise en production, pas seulement un risque. Destination hors site : un second site à soi, hypothèse retenue `[à confirmer]` : après le déménagement de Rudy, le Raspberry Pi distant (ou le NAS) reçoit les sauvegardes restic via Tailscale (Q7, Q8). D'ici là, solution provisoire à décider avant d'ouvrir à la famille. | Copie hors site présente et lisible. |
| EX-SAU-03 | MUST | V1 | `verify` automatique : restauration dans une base temporaire, comparaison de sommes de contrôle sur un échantillon de fichiers. | CI et planification : échec visible. |
| EX-SAU-04 | MUST | V1 | **Restauration complète sur une machine vierge** réussie et documentée avant d'ouvrir Yugo à la famille (critère de fin V1). | Manuel, journal daté. |
| EX-SAU-05 | MUST | V1 | La famille garde ses solutions actuelles tant que EX-SAU-04 et la V3 ne sont pas validées. | Décision de Rudy consignée. |
| EX-SAU-07 | MUST | V1 | Solution provisoire jusqu'au déménagement (Q7) : copie restic occasionnelle vers merlin (portable de Rudy) via Tailscale, lancée à la main. Yugo alerte l'admin par e-mail si la dernière copie sur merlin a plus de 14 jours. Merlin voyage avec Rudy : il compte comme copie hors site, à condition que la copie soit faite avant son départ du domicile. La copie est chiffrée par restic (perte ou vol du portable sans risque pour les données) ; le disque de merlin doit être assez grand. `[à confirmer]` | Dernière copie datée de 15 jours : e-mail reçu ; restauration d'un échantillon depuis merlin réussie. |
| EX-SAU-06 | MUST | V1 | Sauvegardes chiffrées au repos avec une clé hors du support sauvegardé ; clé elle-même sauvegardée ailleurs. `acme.json` et configuration inclus. | Restauration impossible sans la clé. |

### P10 Export et restitution par utilisateur (D18, D19)

Acteurs : utilisateur, admin. État final : l'utilisateur détient ses données ; ou ses données sont remises dans Yugo sans que l'admin les ait lues.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-EXP-01 | MUST | V1 | L'utilisateur télécharge un export complet de ses données (originaux + manifeste des métadonnées) depuis son compte. | Export restauré = mêmes SHA-256. |
| EX-EXP-02 | MUST | V1 | L'admin peut déclencher la production d'un dump d'**un seul** utilisateur. Le dump n'est téléchargeable que par cet utilisateur, jamais par l'admin (D19) ; l'API admin n'expose ni lien ni contenu. Le lien de téléchargement est à usage unique **par tentative réussie**, envoyé à l'e-mail du compte, valable 7 jours. Un compte `désactivé` ou en cours de suppression reçoit le lien malgré tout (EX-ADM-03 : export d'abord). | Admin demande le téléchargement → 403. Téléchargement interrompu : le lien reste utilisable. |
| EX-EXP-03 | MUST | V1 | Restauration d'un dump dans le compte de l'utilisateur : exécutée par l'admin **sans ouvrir le dump** ; opération atomique, journalisée ; aucune déduplication (D26, EX-DRI-05) : les fichiers sont restaurés dans un dossier dédié « Restauré le <date> », sans comparaison de SHA-256 avec l'existant. | Restauration → fichiers présents, aucune lecture du contenu par l'API admin. |
| EX-EXP-04 | MUST | V1 | Le dump est stocké hors des données des autres comptes et gardé 7 jours (jamais retiré au premier téléchargement) : c'est aussi la source de EX-EXP-03. | Purge à 7 jours vérifiée ; dump encore là après un téléchargement. |
| EX-EXP-05 | SHOULD | V3 | Chiffrement du dump par une clé détenue par l'utilisateur (D19 : piste) `[à trancher avec le modèle de menace]`. | `[à préciser]` |

### P11 Supervision et exploitation

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-SUP-01 | MUST | V0 | Route de santé (`/health`) vérifiant base et stockage ; exigée par `bam`. | 200 si sain, 503 sinon. |
| EX-SUP-02 | MUST | V1 | Limites de mémoire et de processeur par conteneur (Pi 5, 4 Go partagés avec ~17 sites) ; tâches lourdes (miniatures, ffmpeg) bornées à un worker. | Test de charge : les autres sites restent disponibles. |
| EX-SUP-03 | MUST | V1 | File de tâches en base (aperçus, vidéo, purge) avec reprise après redémarrage, tentatives bornées et état visible de l'admin (compte uniquement, sans noms). | Kill en cours de tâche : reprise sans doublon. |
| EX-SUP-04 | MUST | V1 | Alertes e-mail : disque > 85 %, sauvegarde échouée, `verify` échoué. | Alertes simulées. |
| EX-SUP-05 | MUST | V0 | Limitation des requêtes et CrowdSec devant Yugo (middlewares Traefik existants). | Dépassement de débit → 429. |

### P12 Mobile (PWA) et envoi manuel

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-MOB-01 | MUST | V2 | PWA installable (manifeste, service worker, icônes) sur iPhone et Android. | Audit Lighthouse PWA installable. |
| EX-MOB-02 | MUST | V2 | Envoi manuel depuis la photothèque via sélecteur de fichiers, reprenable (EX-DRI-03), avec file visible et reprise après retour au premier plan. | Manuel sur un iPhone et un Android. |
| EX-MOB-03 | MUST | V2 | Aucune suppression sur le téléphone par Yugo ; ne jamais suggérer de supprimer avant copie serveur vérifiée (SHA-256). | Revue d'interface. |
| EX-MOB-04 | SHOULD | V2 | Essai technique précoce de l'envoi en arrière-plan et des originaux iCloud (ANALYSE §5.4) pour éclairer Q5. | Compte rendu daté. |
| EX-MOB-05 | SHOULD | V3 | Sauvegarde automatique (D11) : hors périmètre V1/V2 ; piste d'enveloppe native à étudier (Q5). | `[à préciser]` |

### P13 Migration vers le NAS (D3, D14)

Acteurs : admin. Déclencheur : arrivée du NAS. État final : Yugo sert ses fichiers depuis le NAS, sans perte.

| ID | Niv | V | Exigence | Test |
|---|---|---|---|---|
| EX-MIG-01 | MUST | V1 | Nouveau support déclaré avec un identifiant ; les assets référencent (support, chemin relatif) (EX-TRA-06). | Deux supports de test coexistent. |
| EX-MIG-02 | MUST | V1 | Procédure de déplacement d'un support à un autre : copie, vérification SHA-256, bascule, conservation de l'ancien support jusqu'à validation. | Fichiers identiques après bascule. |
| EX-MIG-03 | SHOULD | V1 | Répétition de la migration sur un jeu de test avant le vrai NAS. | Journal daté. |

## 3. Questions ouvertes et exigences touchées

| Q | Hypothèse du cahier | Touche |
|---|---|---|
| Q1 | Originaux intacts + dérivés | EX-GAL-03 |
| Q2 | SSD USB nécessaire, capacité inconnue | EX-DRI-07, EX-SAU-01 |
| Q3 | Nombre d'utilisateurs, volumes inconnus | EX-DRI-06, EX-SUP-02 |
| Q4 | Pocket ID sur le Pi (mémoire à surveiller) | EX-SUP-02, P3 |
| Q5 | Sauvegarde automatique reportée (D11) | EX-MOB-04, EX-MOB-05 |
| Q6 | Exposition publique derrière Traefik/CrowdSec | EX-SUP-05, EX-CON-05 |
| Q7 | Déménagement de Rudy : le Pi devient un serveur distant, copie hors site sur le second site | EX-SAU-02, EX-MIG-01, EX-SUP-05 |
| Q8 | Date du déménagement et qui héberge le Pi (internet, électricité, SSD) | EX-SAU-02 |
| Menace | Promesse D17 « dans l'application » | tableau §1, EX-EXP-05 |

## 4. Versions

| V | Contenu | Critère de fin |
|---|---|---|
| V0 | Socle : dépôt, CI `bam`, santé, Compose, P1 à P5. | Un admin amorcé invite un compte qui se connecte avec une passkey ; récupération testée ; aucune donnée utilisateur encore. |
| V1 | Drive, galerie, administration, sauvegardes, supervision, migration. | Deux utilisateurs ne se voient pas (EX-TRA-09, testé) **et** restauration sur machine vierge réussie (EX-SAU-04). |
| V2 | Mise en ligne et mobile manuel (P12, EX-SUP-05). | PWA installée et envoi réussi sur iPhone et Android. |
| V3 | Sauvegarde automatique, selon Q5. | À définir. |
| V4 | Albums, partage, recherche (EX-GAL-08). | À définir. |

Exposition par version `[à confirmer]` (Q6) : WebAuthn et les invitations par e-mail exigent un nom de domaine en HTTPS dès la V0. V0 et V1 : accessible à Rudy seul (domaine en HTTPS derrière Traefik, ou Tailscale). Ouverture à la famille : fin V1, après EX-SAU-04. V2 : mise en ligne générale. Les tests « depuis l'extérieur » (EX-TRA-07) s'exécutent là où le service est exposé.

## 5. Difficultés et risques

- iOS : pas de lecture de la photothèque en arrière-plan en PWA ; originaux stockés dans iCloud.
- Pi 5 : 4 Go partagés, carte SD inadaptée aux originaux, pas d'encodeur H.264 matériel (à vérifier dans la documentation officielle).
- Copie hors site absente aujourd'hui (EX-SAU-02) ; Watchtower cassé (chantier séparé, déploiement par `deploy.sh`).
- Modèle de menace : l'admin shell et l'admin Pocket ID restent tout-puissants (tableau §1).
- Pocket ID : à vérifier dans sa documentation officielle (génération de codes de connexion par l'admin, réglages anti force brute).

## 6. Traçabilité

Matrice exigence → version → issue : à générer depuis les colonnes `V` quand les issues existent ; colonne « issue » vide d'ici là. Les identifiants `EX-*` sont la clé commune des issues et des BPMN.
