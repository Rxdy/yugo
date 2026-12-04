# Avancement des schémas BPMN

> Généré par le skill `bpmn` (`generer.mjs`). Ne pas modifier à la main : changer le fichier de processus puis régénérer.

Au 2026-12-04 : 25 processus, 120 étapes. **0 % du périmètre est fait**, 0 % partiel.

## Étapes

| Couverture | Étapes | Part |
|---|---|---|
| Fait | 0 | 0 % |
| Partiel | 0 | 0 % |
| Non implémenté | 120 | 100 % |
| Hors périmètre | 0 | 0 % |
| **Total** | **120** | |

## Schémas par section

| Section | Schémas | Part |
|---|---|---|
| Terminé | 0 | 0 % |
| Partiel | 0 | 0 % |
| Non implémenté | 25 | 100 % |

## Par processus

| Processus | Section | Étapes | Fait | Partiel | Non implémenté | Avancement |
|---|---|---|---|---|---|---|
| [Amorcer le premier administrateur](non-implemente/amorcage.svg) | Non implémenté | 4 | 0 | 0 | 4 | 0 % |
| [Créer un compte et inviter](non-implemente/invitation.svg) | Non implémenté | 5 | 0 | 0 | 5 | 0 % |
| [Première connexion et passkey](non-implemente/premiere-connexion.svg) | Non implémenté | 6 | 0 | 0 | 6 | 0 % |
| [Se connecter](non-implemente/connexion.svg) | Non implémenté | 7 | 0 | 0 | 7 | 0 % |
| [Se déconnecter](non-implemente/deconnexion.svg) | Non implémenté | 2 | 0 | 0 | 2 | 0 % |
| [Vérifier la session à chaque requête](non-implemente/session.svg) | Non implémenté | 6 | 0 | 0 | 6 | 0 % |
| [Récupérer un compte](non-implemente/recuperation.svg) | Non implémenté | 7 | 0 | 0 | 7 | 0 % |
| [Envoyer un fichier](non-implemente/drive-envoi.svg) | Non implémenté | 6 | 0 | 0 | 6 | 0 % |
| [Recevoir un fichier et vérifier son intégrité](non-implemente/drive-reception.svg) | Non implémenté | 4 | 0 | 0 | 4 | 0 % |
| [Organiser ses dossiers](non-implemente/drive-dossiers.svg) | Non implémenté | 3 | 0 | 0 | 3 | 0 % |
| [Ouvrir, télécharger, chercher un fichier](non-implemente/drive-consultation.svg) | Non implémenté | 3 | 0 | 0 | 3 | 0 % |
| [Mettre à la corbeille et restaurer](non-implemente/corbeille.svg) | Non implémenté | 4 | 0 | 0 | 4 | 0 % |
| [Générer miniatures et aperçus](non-implemente/generation-derives.svg) | Non implémenté | 5 | 0 | 0 | 5 | 0 % |
| [Parcourir la galerie](non-implemente/galerie.svg) | Non implémenté | 5 | 0 | 0 | 5 | 0 % |
| [Gérer les comptes sans voir le contenu](non-implemente/administration.svg) | Non implémenté | 5 | 0 | 0 | 5 | 0 % |
| [Supprimer un compte](non-implemente/suppression-compte.svg) | Non implémenté | 6 | 0 | 0 | 6 | 0 % |
| [Sauvegarder chaque jour et vérifier](non-implemente/sauvegarde-quotidienne.svg) | Non implémenté | 6 | 0 | 0 | 6 | 0 % |
| [Copier hors site vers merlin](non-implemente/copie-hors-site.svg) | Non implémenté | 4 | 0 | 0 | 4 | 0 % |
| [Restaurer sur une machine vierge](non-implemente/restauration.svg) | Non implémenté | 5 | 0 | 0 | 5 | 0 % |
| [Exporter ses propres données](non-implemente/export-utilisateur.svg) | Non implémenté | 3 | 0 | 0 | 3 | 0 % |
| [Produire et restaurer le dump d’un utilisateur](non-implemente/dump-admin.svg) | Non implémenté | 6 | 0 | 0 | 6 | 0 % |
| [Superviser et alerter](non-implemente/supervision.svg) | Non implémenté | 4 | 0 | 0 | 4 | 0 % |
| [Envoyer depuis le téléphone](non-implemente/mobile-envoi.svg) | Non implémenté | 5 | 0 | 0 | 5 | 0 % |
| [Migrer vers le NAS](non-implemente/migration-nas.svg) | Non implémenté | 5 | 0 | 0 | 5 | 0 % |
| [Livrer une modification](non-implemente/livraison.svg) | Non implémenté | 4 | 0 | 0 | 4 | 0 % |

## Reste à faire

- **Amorcer le premier administrateur** : Lancer la commande d’amorçage avec son e-mail (non implémenté) : V0 · MUST · EX-AMO-01 — aucune route web d’amorçage.
- **Amorcer le premier administrateur** : Créer l’admin et un lien d’invitation unique (non implémenté) : V0 · MUST · EX-AMO-01 — rôle admin, état invité, lien affiché.
- **Amorcer le premier administrateur** : Quitter avec un code d’erreur sans rien changer (non implémenté) : V0 · MUST · EX-AMO-02 — base inchangée.
- **Amorcer le premier administrateur** : Prévoir un second admin ou la procédure de reprise (non implémenté) : V0 · MUST · EX-AMO-03 — manuel ; procédure : voir recuperation (EX-REC-05).
- **Créer un compte et inviter** : Saisir nom, e-mail et quota (non implémenté) : V0 · MUST · EX-CPT-01 — pas d’inscription libre (D16).
- **Créer un compte et inviter** : Créer l’utilisateur dans Pocket ID (non implémenté) : V0 · MUST · EX-CPT-06 — [à confirmer] étape manuelle ou API de Pocket ID.
- **Créer un compte et inviter** : Créer le compte invité et un jeton haché de 72 h (non implémenté) : V0 · MUST · EX-CPT-02 — ≥128 bits, usage unique, un nouveau jeton annule l’ancien. Le sujet n’est lié qu’au retour OIDC : voir premiere-connexion (EX-CPT-03).
- **Créer un compte et inviter** : Envoyer l’e-mail d’invitation (non implémenté) : V0 · MUST · EX-CPT-02 — renvoie vers le parcours de première passkey.
- **Créer un compte et inviter** : Refuser la création (401 ou 403) (non implémenté) : V0 · MUST · EX-CPT-01 — anonyme 401, non admin 403, avant toute action.
- **Première connexion et passkey** : Lancer l’OIDC code + PKCE (state, nonce) (non implémenté) : V0 · MUST · EX-PRE-01 — découverte du fournisseur.
- **Première connexion et passkey** : Enregistrer sa passkey chez Pocket ID (non implémenté) : V0 · MUST · EX-PRE-03 — aucun mot de passe géré par Yugo ; passkeys gérées par Pocket ID.
- **Première connexion et passkey** : Lier (émetteur, sujet), consommer le jeton, activer le compte (non implémenté) : V0 · MUST · EX-PRE-02, EX-CPT-03 — une seule transaction ; liaison par (émetteur, sujet), jamais par e-mail seul.
- **Première connexion et passkey** : Enregistrer une 2e passkey sur un autre appareil (non implémenté) : V0 · MUST · EX-REC-01 ; V1 · SHOULD · EX-PRE-04 (écran sur la récupération).
- **Première connexion et passkey** : Répondre pareil et limiter le débit (non implémenté) : V0 · MUST · EX-CPT-04, EX-CON-05 (b) — même message et durée si jeton inconnu, expiré ou utilisé ; 10 essais par minute, verrouillage 15 min, 429 ; alerte e-mail après 10 échecs en 10 minutes (c).
- **Première connexion et passkey** : Refuser sans consommer le jeton (non implémenté) : V0 · MUST · EX-PRE-01, EX-PRE-02 — state falsifié ou échec OIDC : refus, jeton non consommé.
- **Se connecter** : Limiter le débit et filtrer les adresses (non implémenté) : V0 · MUST · EX-SUP-05 — Traefik et CrowdSec devant Yugo ; hors code Yugo, « ok » quand configuré et testé.
- **Se connecter** : Lancer l’OIDC code + PKCE (non implémenté) : V0 · MUST · EX-CON-01.
- **Se connecter** : S’authentifier par passkey (non implémenté) : V0 · MUST · EX-CON-05 — (a) essais limités chez Pocket ID, hors code Yugo.
- **Se connecter** : Vérifier le jeton d’identité (non implémenté) : V0 · MUST · EX-CON-01 — signature, émetteur, audience, expiration.
- **Se connecter** : Créer la session (30 jours, 7 jours d’inactivité) (non implémenté) : V0 · MUST · EX-CON-02, EX-TRA-10 — cookie HttpOnly, Secure, SameSite=Lax ; protection CSRF.
- **Se connecter** : Refuser et révoquer les sessions (non implémenté) : V0 · MUST · EX-CON-04 — compte désactivé ou supprimé.
- **Se connecter** : Refuser et compter l’échec (non implémenté) : V0 · MUST · EX-CON-01, EX-CON-05 (c) — jeton signé par une autre clé : refus ; alerte e-mail à l’admin après 10 échecs en 10 minutes.
- **Se déconnecter** : Se déconnecter ou déconnecter tous ses appareils (non implémenté) : V0 · MUST · EX-CON-03.
- **Se déconnecter** : Détruire la session ou révoquer toutes les sessions listées (non implémenté) : V0 · MUST · EX-CON-03 — session révoquée : 401 immédiat.
- **Vérifier la session à chaque requête** : Lire la session et le rôle en base (non implémenté) : V0 · MUST · EX-CON-06 — le rôle n’est jamais lu dans un jeton du client.
- **Vérifier la session à chaque requête** : Traiter la requête (non implémenté) : V0 · MUST · EX-CON-06 — l’accès aux fichiers (404 sur l’élément d’autrui) est vérifié par EX-TRA-09, en V1.
- **Vérifier la session à chaque requête** : Confirmer que le sujet existe (non implémenté) : V1 · MUST · EX-CON-07, EX-ADM-04 — au plus toutes les 24 h ; désynchronisation avec Pocket ID : compte désactivé, jamais de réattribution à un autre sujet.
- **Vérifier la session à chaque requête** : Traiter la requête (non implémenté) : V1 · MUST · EX-CON-07.
- **Vérifier la session à chaque requête** : Désactiver le compte, révoquer les sessions (non implémenté) : V1 · MUST · EX-CON-07 — voir connexion (EX-CON-04) pour la désactivation et deconnexion (EX-CON-03) pour la révocation.
- **Vérifier la session à chaque requête** : Répondre 401 (non implémenté) : V0 · MUST · EX-CON-02 — session expirée, révoquée ou compte désactivé.
- **Récupérer un compte** : Prévenir l’administrateur (non implémenté) : V0 · MUST · EX-REC-02.
- **Récupérer un compte** : Faire générer un code d’accès unique de 24 h (non implémenté) : V0 · MUST · EX-REC-02 — [à confirmer] capacités de Pocket ID ; l’admin ne voit jamais le code. V0 · MUST · EX-REC-05 — si c’est l’admin qui perd son accès : procédure manuelle documentée, répétée une fois avant V1.
- **Récupérer un compte** : Envoyer le code à l’e-mail du compte (non implémenté) : V0 · MUST · EX-REC-02 — hors code Yugo.
- **Récupérer un compte** : Enregistrer une nouvelle passkey chez Pocket ID (non implémenté) : V0 · MUST · EX-REC-02.
- **Récupérer un compte** : Reconnaître le même sujet et révoquer les sessions (non implémenté) : V0 · MUST · EX-REC-03, EX-REC-04 — jamais d’autre sujet, aucune session ouverte au nom de l’utilisateur.
- **Récupérer un compte** : Prévenir l’utilisateur par e-mail (non implémenté) : V0 · MUST · EX-REC-03.
- **Récupérer un compte** : Refuser le code (non implémenté) : V0 · MUST · EX-REC-02 — code utilisé deux fois ou expiré.
- **Envoyer un fichier** : Choisir un fichier et un dossier (non implémenté) : V1 · MUST · EX-DRI-02 — tout type de fichier.
- **Envoyer un fichier** : Valider type, taille et nom, puis réserver le quota (non implémenté) : V1 · MUST · EX-DRI-06, EX-TRA-11, EX-TRA-12 — signature réelle, taille maximale configurée, nom généré par le serveur, noms Unicode NFC.
- **Envoyer un fichier** : Refuser et libérer la réservation (non implémenté) : V1 · MUST · EX-DRI-06, EX-TRA-11, EX-TRA-12 — quota dépassé (lecture et suppression seules) ou fichier invalide ; deux envois parallèles : un seul réussit.
- **Envoyer un fichier** : Choisir Remplacer ou Garder les deux, ou Annuler (non implémenté) : V1 · MUST · EX-DRI-02 — [à confirmer] ; jamais d’écrasement silencieux ; l’ancienne version va à la corbeille.
- **Envoyer un fichier** : Lancer l’envoi par morceaux (non implémenté) : V1 · MUST · voir drive-reception (EX-DRI-03).
- **Envoyer un fichier** : Libérer le quota réservé (non implémenté) : V1 · MUST · EX-DRI-02, EX-DRI-06 — Annuler : rien n’est envoyé.
- **Recevoir un fichier et vérifier son intégrité** : Écrire les morceaux sans charger le fichier en mémoire (non implémenté) : V1 · MUST · EX-DRI-03 — protocole type tus ; coupure à 50 % : reprise sans renvoyer l’acquis ; mobile : voir mobile-envoi (EX-MOB-02).
- **Recevoir un fichier et vérifier son intégrité** : Enregistrer, confirmer le quota réservé et lancer l’aperçu (non implémenté) : V1 · MUST · EX-DRI-04, EX-DRI-05 — aucune gestion des doublons, chaque envoi crée un fichier distinct, plein poids dans le quota (déjà réservé à l’envoi, jamais compté deux fois).
- **Recevoir un fichier et vérifier son intégrité** : Garder les morceaux 24 h pour reprendre (non implémenté) : V1 · MUST · EX-DRI-03, EX-DRI-04 — fichier tronqué jamais visible ; morceaux purgés après 24 h, quota réservé libéré à la purge (EX-DRI-06).
- **Recevoir un fichier et vérifier son intégrité** : Purger le partiel, libérer le quota réservé et alerter l’admin (non implémenté) : V1 · MUST · EX-DRI-07, EX-DRI-06 — distinct du quota : message explicite, aucun fichier partiel conservé, réservation libérée.
- **Organiser ses dossiers** : Créer, renommer ou déplacer un dossier (non implémenté) : V1 · MUST · EX-DRI-01 — dossiers imbriqués librement.
- **Organiser ses dossiers** : Appliquer le changement (non implémenté) : V1 · MUST · EX-DRI-01.
- **Organiser ses dossiers** : Refuser le déplacement (non implémenté) : V1 · MUST · EX-DRI-01 — dans lui-même ou un descendant.
- **Ouvrir, télécharger, chercher un fichier** : Choisir un fichier ou chercher un nom (non implémenté) : V1 · SHOULD · EX-DRI-12 — recherche par nom en POST ; V0 · MUST · EX-TRA-08 : jamais de nom dans les journaux ni les URLs.
- **Ouvrir, télécharger, chercher un fichier** : Servir l’aperçu ou l’original à l’octet près (non implémenté) : V1 · MUST · EX-DRI-08, EX-DRI-11 — Range, nosniff, HTML et SVG jamais rendus dans l’application ; dossier en archive en flux.
- **Ouvrir, télécharger, chercher un fichier** : Répondre 404 sans rien révéler (non implémenté) : V1 · MUST · EX-TRA-09 — fichier, miniature, aperçu et Range d’autrui : 404, jamais 403.
- **Mettre à la corbeille et restaurer** : Mettre un fichier à la corbeille (non implémenté) : V1 · MUST · EX-DRI-10.
- **Mettre à la corbeille et restaurer** : Marquer supprimé, quota conservé (non implémenté) : V1 · MUST · EX-DRI-10 — le quota compte la corbeille jusqu’à la purge.
- **Mettre à la corbeille et restaurer** : Remettre le fichier à sa place (non implémenté) : V1 · MUST · EX-DRI-10.
- **Mettre à la corbeille et restaurer** : Purger original et dérivés, libérer le quota (non implémenté) : V1 · MUST · EX-DRI-10 — purge à 30 jours ou vidage manuel ; fichiers absents du disque.
- **Générer miniatures et aperçus** : Mettre la tâche dans la file en base (non implémenté) : V1 · MUST · EX-SUP-03 — reprise après redémarrage, tentatives bornées, un seul worker.
- **Générer miniatures et aperçus** : Lire date et orientation EXIF sans toucher l’original (non implémenté) : V1 · MUST · EX-GAL-02, EX-GAL-03 — date : EXIF, sinon conteneur vidéo, sinon envoi ; Europe/Paris sans fuseau.
- **Générer miniatures et aperçus** : Générer miniature et aperçu sous limites strictes (non implémenté) : V1 · MUST · EX-DRI-09 — pixels, durée, mémoire, temps ; V1 · SHOULD · EX-GAL-07 transcodage vidéo seulement si le navigateur ne lit pas le format.
- **Générer miniatures et aperçus** : Enregistrer les dérivés, HEIC converti, orientation appliquée (non implémenté) : V1 · MUST · EX-GAL-04 — SHA-256 de l’original inchangé.
- **Générer miniatures et aperçus** : Marquer « aperçu indisponible », garder le fichier (non implémenté) : V1 · MUST · EX-DRI-09 — image bombe de décompression : tâche tuée, Yugo disponible.
- **Parcourir la galerie** : Lister ses photos et vidéos de tous ses dossiers (non implémenté) : V1 · MUST · EX-GAL-01, EX-GAL-06 — pagination par curseur, chargement paresseux, 10 000 éléments fluides.
- **Parcourir la galerie** : Servir miniatures sans exposer le GPS d’autrui (non implémenté) : V1 · MUST · EX-GAL-05 — l’EXIF d’un autre compte n’est jamais renvoyé ; accès : voir drive-consultation (EX-TRA-09).
- **Parcourir la galerie** : Faire défiler et ouvrir une vidéo (non implémenté) : V1 · MUST · EX-GAL-01.
- **Parcourir la galerie** : Lire l’original directement (non implémenté) : V1 · SHOULD · EX-GAL-07.
- **Parcourir la galerie** : Transcoder à la demande, un seul à la fois (non implémenté) : V1 · SHOULD · EX-GAL-07 — Pi 5 sans encodeur H.264 matériel (à vérifier).
- **Gérer les comptes sans voir le contenu** : Consulter la liste des comptes (non implémenté) : V1 · MUST · EX-ADM-01, EX-ADM-02 — nom, e-mail, état, quota, usage, dernière connexion seulement ; aucun endpoint admin ne renvoie noms ni contenu.
- **Gérer les comptes sans voir le contenu** : Renvoyer l’invitation, désactiver ou changer le quota (non implémenté) : V1 · SHOULD · EX-CPT-05 ; V1 · MUST · EX-ADM-03 (quota à tout moment) ; V1 · SHOULD · EX-ADM-06 espaces dédiés [à préciser].
- **Gérer les comptes sans voir le contenu** : Appliquer l’action, révoquer les sessions si désactivé (non implémenté) : V1 · MUST · EX-ADM-03 — désynchronisation avec Pocket ID : voir session (EX-ADM-04).
- **Gérer les comptes sans voir le contenu** : Écrire la ligne du journal d’audit sans contenu (non implémenté) : V1 · MUST · EX-ADM-05 — qui, quoi, quand ; non modifiable depuis l’interface.
- **Gérer les comptes sans voir le contenu** : Refuser (403) avant toute lecture (non implémenté) : V1 · MUST · EX-ADM-02 — contrôle d’autorisation d’abord ; voir invitation (EX-CPT-01).
- **Supprimer un compte** : Demander la suppression et confirmer explicitement (non implémenté) : V1 · MUST · EX-ADM-03 — confirmation explicite.
- **Supprimer un compte** : Refuser (401, 403 ou confirmation absente) (non implémenté) : V1 · MUST · EX-ADM-03, EX-ADM-01 — anonyme 401, non admin 403, avant toute action ; rien n’est supprimé.
- **Supprimer un compte** : Produire l’export et envoyer le lien à l’utilisateur (non implémenté) : V1 · MUST · voir dump-admin (EX-EXP-02) ; le lien est envoyé même si le compte est désactivé.
- **Supprimer un compte** : Attendre le téléchargement ou l’expiration du lien (7 jours) (non implémenté) : V1 · MUST · EX-ADM-03 — export proposé d’abord ; l’utilisateur télécharge comme dans dump-admin ; sans téléchargement, la suppression suit l’expiration du lien.
- **Supprimer un compte** : Révoquer les sessions, effacer les données, délier le sujet (non implémenté) : V1 · MUST · EX-ADM-03 — fichiers absents du disque ; sujet Pocket ID délié.
- **Supprimer un compte** : Purger les sauvegardes selon la rétention, afficher le délai (non implémenté) : V1 · MUST · EX-ADM-03.
- **Sauvegarder chaque jour et vérifier** : Dumper la base : 14 quotidiens, 8 hebdomadaires (non implémenté) : V1 · MUST · EX-SAU-01 — modèle abatelier/scripts/backup.
- **Sauvegarder chaque jour et vérifier** : Sauvegarder les fichiers en incrémental dédupliqué (non implémenté) : V1 · MUST · EX-SAU-01 — restic [à confirmer] ; volume ≈ 1× l’original après 3 jours sans changement.
- **Sauvegarder chaque jour et vérifier** : Copier sur un second support local (non implémenté) : V1 · MUST · EX-SAU-02 — 2 supports ; la copie hors site est dans copie-hors-site.
- **Sauvegarder chaque jour et vérifier** : Chiffrer avec une clé hors du support sauvegardé (non implémenté) : V1 · MUST · EX-SAU-06 — acme.json et configuration inclus ; clé sauvegardée ailleurs.
- **Sauvegarder chaque jour et vérifier** : Restaurer en base temporaire et comparer un échantillon (non implémenté) : V1 · MUST · EX-SAU-03 — verify automatique, échec visible.
- **Sauvegarder chaque jour et vérifier** : Alerter l’admin par e-mail (non implémenté) : V1 · MUST · EX-SUP-04 — dump, restic ou verify échoué.
- **Copier hors site vers merlin** : Lancer la copie restic vers merlin via Tailscale (non implémenté) : V1 · MUST · EX-SAU-07 — à la main, avant le départ ; remplacée par le Pi distant après le déménagement (EX-SAU-02, Q7, Q8).
- **Copier hors site vers merlin** : Copier chiffré sur merlin (non implémenté) : V1 · MUST · EX-SAU-02 — 3 copies, 2 supports, 1 hors site ; prérequis de la mise en production.
- **Copier hors site vers merlin** : Enregistrer la date de dernière copie (non implémenté) : V1 · MUST · EX-SAU-07.
- **Copier hors site vers merlin** : Alerter l’admin par e-mail (non implémenté) : V1 · MUST · EX-SAU-07 — e-mail reçu après 15 jours.
- **Restaurer sur une machine vierge** : Installer Compose et récupérer la clé de chiffrement (non implémenté) : V1 · MUST · EX-SAU-04 — manuel, journal daté ; la famille garde ses solutions actuelles tant que ce n’est pas validé (EX-SAU-05).
- **Restaurer sur une machine vierge** : Restaurer la base puis les fichiers (non implémenté) : V1 · MUST · EX-SAU-04 — restauration impossible sans la clé (voir EX-SAU-06).
- **Restaurer sur une machine vierge** : Comparer les sommes de contrôle d’un échantillon (non implémenté) : V1 · MUST · EX-SAU-04.
- **Restaurer sur une machine vierge** : Consigner la restauration datée (non implémenté) : V1 · MUST · EX-SAU-04.
- **Restaurer sur une machine vierge** : Chercher la cause, ne pas ouvrir à la famille (non implémenté) : V1 · MUST · EX-SAU-05.
- **Exporter ses propres données** : Lancer l’export complet depuis son compte (non implémenté) : V1 · MUST · EX-EXP-01.
- **Exporter ses propres données** : Assembler originaux et manifeste des métadonnées (non implémenté) : V1 · MUST · EX-EXP-01 — archive en flux ; export restauré = mêmes SHA-256.
- **Exporter ses propres données** : Télécharger l’archive (non implémenté) : V1 · MUST · EX-EXP-01.
- **Produire et restaurer le dump d’un utilisateur** : Demander le dump d’un seul utilisateur (non implémenté) : V1 · MUST · EX-EXP-02 — l’API admin n’expose ni lien ni contenu.
- **Produire et restaurer le dump d’un utilisateur** : Produire le dump à part, gardé 7 jours (non implémenté) : V1 · MUST · EX-EXP-04 — jamais retiré au premier téléchargement ; purge à 7 jours.
- **Produire et restaurer le dump d’un utilisateur** : Envoyer à l’e-mail du compte un lien de 7 jours (non implémenté) : V1 · MUST · EX-EXP-02 — usage unique par tentative réussie ; téléchargement interrompu : le lien reste utilisable.
- **Produire et restaurer le dump d’un utilisateur** : Télécharger le dump (non implémenté) : V1 · MUST · EX-EXP-02.
- **Produire et restaurer le dump d’un utilisateur** : Refuser (403) (non implémenté) : V1 · MUST · EX-EXP-02 — seul l’utilisateur concerné télécharge.
- **Produire et restaurer le dump d’un utilisateur** : Restaurer le dump stocké sans l’ouvrir (non implémenté) : V1 · MUST · EX-EXP-03 — atomique, journalisé ; SHA-256 déjà présents ignorés ; source : le dump gardé 7 jours, téléchargé ou non (EX-EXP-04).
- **Superviser et alerter** : Mesurer disque, sauvegardes et file de tâches (non implémenté) : V0 · MUST · EX-SUP-01 (route /health, base et stockage) ; V1 · MUST · EX-SUP-02 (limites de mémoire et de processeur par conteneur).
- **Superviser et alerter** : Alerter l’admin par e-mail (non implémenté) : V1 · MUST · EX-SUP-04 — disque > 85 %, sauvegarde ou verify échoué ; échec de sauvegarde : voir sauvegarde-quotidienne.
- **Superviser et alerter** : Libérer de la place ou relancer (non implémenté) : V1 · MUST · EX-SUP-04.
- **Superviser et alerter** : Reprendre les tâches non terminées sans doublon (non implémenté) : V1 · MUST · EX-SUP-03 — état visible de l’admin (compte seulement, sans noms).
- **Envoyer depuis le téléphone** : Ajouter la PWA à l’écran d’accueil (non implémenté) : V2 · MUST · EX-MOB-01 — manifeste, service worker, icônes ; iPhone et Android.
- **Envoyer depuis le téléphone** : Choisir des photos dans la photothèque (non implémenté) : V2 · MUST · EX-MOB-02 — sélecteur de fichiers ; V2 · SHOULD · EX-MOB-04 : essai précoce de l’envoi en arrière-plan et des originaux iCloud.
- **Envoyer depuis le téléphone** : Envoyer par morceaux avec file visible (non implémenté) : V2 · MUST · voir drive-reception (EX-DRI-03) ; reprise après retour au premier plan.
- **Envoyer depuis le téléphone** : Décider soi-même de garder ou supprimer l’original (non implémenté) : V2 · MUST · EX-MOB-03 — Yugo ne supprime jamais sur le téléphone.
- **Envoyer depuis le téléphone** : Reprendre l’envoi sans suggérer de supprimer (non implémenté) : V2 · MUST · EX-MOB-03.
- **Migrer vers le NAS** : Déclarer le nouveau support avec son identifiant (non implémenté) : V1 · MUST · EX-MIG-01 — chemins relatifs à un support (EX-TRA-06) ; V1 · SHOULD · EX-MIG-03 : répéter sur un jeu de test.
- **Migrer vers le NAS** : Copier les fichiers vers le nouveau support (non implémenté) : V1 · MUST · EX-MIG-02.
- **Migrer vers le NAS** : Comparer les SHA-256 de chaque fichier (non implémenté) : V1 · MUST · EX-MIG-02.
- **Migrer vers le NAS** : Basculer le support, garder l’ancien jusqu’à validation (non implémenté) : V1 · MUST · EX-MIG-02.
- **Migrer vers le NAS** : Refuser la bascule, rien n’a changé (non implémenté) : V1 · MUST · EX-MIG-02 — l’ancien support reste la référence.
- **Livrer une modification** : Ouvrir une PR vers dev, sans push direct (non implémenté) : V0 · MUST · EX-TRA-04 — ruleset actif. Exigences transverses suivies par les issues, sans étape propre : EX-TRA-01, 05, 06, 07, 13.
- **Livrer une modification** : Lancer tests à 100 %, secrets, images, extensions (non implémenté) : V0 · MUST · EX-TRA-14, EX-TRA-02, EX-TRA-03 — seuil de couverture bloquant ; aucun .env, aucune image Ankama.
- **Livrer une modification** : Construire l’image une fois et la déployer sur dev (non implémenté) : V0 · MUST · EX-TRA-04 — route de santé exigée (EX-SUP-01).
- **Livrer une modification** : Promouvoir par digest vers staging puis main (non implémenté) : V0 · MUST · EX-TRA-04 — version vX.Y.Z sur main.
