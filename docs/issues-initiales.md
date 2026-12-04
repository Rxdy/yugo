# Yugo : issues initiales (brouillon à valider)

Texte des 16 issues publiées sur `Rxdy/yugo` après validation de Rudy (étape 3 de la « Reprise de la session », DECISIONS.md).

Convention : le corps d'une issue renvoie au [cahier des charges](cahier-des-charges.md) pour le texte et le test de chaque exigence, et aux schémas de `docs/bpmn/non-implemente/<processus>.svg`. Critère d'acceptation commun : chaque exigence listée a son test automatisé vert en CI (couverture à 100 %, EX-TRA-14), ou, quand le cahier indique un test manuel ou de revue, une preuve manuelle datée jointe à l'issue. Étiquettes : version (`V0`, `V1`, `V2`) et niveau (`MUST` ou `SHOULD`) de chaque exigence.

Ordre : 1 et 2, puis 3 à 6 (V0), puis 14 (file de tâches, requise par 7 à 9, 12), puis 7 à 13 et 15 (V1), puis 16 (V2).

---

## 1. Socle : dépôt, CI `bam`, Compose, santé
- **Étiquettes** : V0, MUST. **Dépend de** : rien.
- **Exigences** : EX-TRA-01 à 08, 13, 14, EX-SUP-01, EX-SUP-05 (EX-TRA-09 à 12 sont portées par les issues 5, 7 et 8). **BPMN** : `livraison`.
- **À faire** : structure du dépôt (API Fastify + TypeScript + drizzle + PostgreSQL, web Vue 3 + Vite PWA, licence AGPL, `.env.example`) ; interface en français, navigation latérale testée en e2e aux deux largeurs (EX-TRA-05) ; Docker Compose ; pipeline `bam` (branches `dev`, `staging`, `main`, promotion par digest, `services.json`, dependabot vers `dev`, ruleset sans push direct) ; CI : tests à 100 %, détection de secrets, refus des images Ankama ; `/health` (base et stockage) ; Traefik avec limitation de débit et CrowdSec ; secrets par fichiers ; thème par variables CSS clair et sombre ; journaux applicatifs et d'accès Traefik sans nom de fichier ni de dossier (EX-TRA-08) ; interface de stockage remplaçable, chemins relatifs à un support (EX-TRA-06).
- **Terminé quand** : une PR de test traverse dev, staging et main par digest, et `/health` répond 200 derrière Traefik.

## 2. Essai Pocket ID
- **Étiquettes** : V0, MUST. **Dépend de** : 1.
- **Exigences** : lève les `[à confirmer]` de EX-CPT-06 et EX-REC-02 ; EX-CON-05 (a). **BPMN** : aucun (essai).
- **À faire** : dans la documentation officielle et sur une instance de test, vérifier : création d'un utilisateur et code d'accès unique par l'admin (API ou manuel), durée du code, réglages anti force brute, mémoire consommée sur le Pi (Q4). Compte rendu daté dans `docs/`, et mise à jour du cahier si une hypothèse tombe.
- **Terminé quand** : le compte rendu tranche chaque point, avec la procédure retenue.

## 3. Amorçage et jeton d'invitation
- **Étiquettes** : V0, MUST. **Dépend de** : 1, 2.
- **Exigences** : EX-AMO-01 à 03, EX-CPT-02 (le test de rejeu d'un jeton consommé est complété en issue 4). **BPMN** : `amorcage`, `invitation`.
- **À faire** : commande `yugo admin:init <email>` (échoue si un admin existe, aucune route web d'amorçage) ; jeton ≥128 bits haché, usage unique, 72 h, un nouveau annule l'ancien ; envoi par e-mail SMTP. La route de création de compte par l'admin (EX-CPT-01, EX-CPT-06) vit dans l'issue 10, qui dépend d'une session admin (issue 5).

## 4. Première connexion et passkey
- **Étiquettes** : V0, MUST (EX-PRE-04 SHOULD V1). **Dépend de** : 3.
- **Exigences** : EX-PRE-01 à 04, EX-CPT-03, EX-CPT-04, EX-CON-05 (b) et (c). **BPMN** : `premiere-connexion`.
- **À faire** : OIDC code + PKCE avec `state` et `nonce` ; liaison par (émetteur, sujet) et jeton consommé en une transaction ; réponse identique pour jeton inconnu, expiré ou utilisé ; 10 essais par minute, verrouillage 15 min, 429, alerte e-mail après 10 échecs ; aucune table ni colonne de mot de passe ; invitation à une 2e passkey.

## 5. Connexion, session, déconnexion
- **Étiquettes** : V0, MUST (EX-CON-07 et EX-ADM-04 en V1). **Dépend de** : 4.
- **Exigences** : EX-CON-01 à 04, 06, 07, EX-CON-05 (c) pour les échecs de connexion, EX-TRA-10, EX-ADM-04. **BPMN** : `connexion`, `session`, `deconnexion`.
- **À faire** : vérification du jeton d'identité ; session serveur, cookie `HttpOnly`/`Secure`/`SameSite=Lax`, 30 jours et 7 jours d'inactivité ; CSRF ; rôle lu en base à chaque requête ; déconnexion et « Déconnecter tous mes appareils » ; compte désactivé : sessions révoquées ; revérification auprès de Pocket ID au plus toutes les 24 h.

## 6. Récupération de compte
- **Étiquettes** : V0, MUST. **Dépend de** : 4, 5.
- **Exigences** : EX-REC-01 à 05. **BPMN** : `recuperation`.
- **À faire** : parcours selon l'essai de l'issue 2 ; même sujet uniquement, aucune route Yugo qui modifie un sujet ou ouvre une session pour autrui ; sessions révoquées et e-mail à l'utilisateur ; procédure documentée si l'admin perd l'accès, répétée une fois avant V1.

## 7. Drive : dossiers, envoi, réception
- **Étiquettes** : V1, MUST (respecte EX-TRA-06, portée par l'issue 1). **Dépend de** : 5, 14 (purge à 24 h, alerte disque plein).
- **Exigences** : EX-DRI-01 à 07, EX-TRA-11, EX-TRA-12. **BPMN** : `drive-dossiers`, `drive-envoi`, `drive-reception`.
- **À faire** : dossiers sans cycle ; noms NFC et fenêtre Remplacer / Garder les deux / Annuler ; envoi reprenable par morceaux (type tus) ; SHA-256 serveur, morceaux incomplets purgés à 24 h ; aucune gestion des doublons ; quota réservé puis libéré ; disque plein distinct du quota ; noms de stockage générés, chemins relatifs à un support.

## 8. Drive : consultation, corbeille, isolation
- **Étiquettes** : V1, MUST (EX-DRI-12 SHOULD ; respecte EX-TRA-08, portée par l'issue 1). **Dépend de** : 7, 9 (miniatures et aperçus du test EX-TRA-09), 14 (purge de la corbeille).
- **Exigences** : EX-DRI-08, 10, 11, 12, EX-TRA-09. **BPMN** : `drive-consultation`, `corbeille`.
- **À faire** : aperçu image, vidéo (Range), PDF, texte, audio ; HTML et SVG jamais rendus dans l'origine, `nosniff` ; téléchargement exact, dossier en archive ; recherche par nom en POST ; corbeille 30 jours, restauration, vidage ; 404 sur tout élément d'autrui (fichier, miniature, aperçu, Range).
- **Terminé quand** : le test à deux utilisateurs de EX-TRA-09 est vert.

## 9. Dérivés et galerie
- **Étiquettes** : V1, MUST (EX-GAL-07 SHOULD). **Dépend de** : 7, 14 (file de tâches).
- **Exigences** : EX-DRI-09, EX-GAL-01 à 07. **BPMN** : `generation-derives`, `galerie`.
- **À faire** : miniatures et aperçus en tâche de fond sous limites strictes ; date EXIF, sinon conteneur, sinon envoi, Europe/Paris sans fuseau ; orientation et HEIC ; originaux jamais modifiés ; GPS jamais exposé ; pagination par curseur pour 10 000 éléments ; transcodage vidéo seulement si nécessaire, un à la fois.

## 10. Administration et suppression de compte
- **Étiquettes** : V1, MUST (EX-CPT-05 et EX-ADM-06 SHOULD). **Dépend de** : 5, 11, 12 (purge des sauvegardes).
- **Exigences** : EX-ADM-01 à 03, 05, 06, EX-CPT-01, EX-CPT-05, EX-CPT-06 (création de compte par l'admin : 401 anonyme, 403 non admin avant toute action ; utilisateur créé dans Pocket ID selon l'essai de l'issue 2). EX-ADM-06 reste bloquée tant que son test n'est pas précisé. **BPMN** : `administration`, `suppression-compte`.
- **À faire** : liste blanche de champs (nom, e-mail, état, quota, usage, dernière connexion) ; aucun endpoint admin ne renvoie noms ni contenu ; création, désactivation, suppression, quota ; suppression avec confirmation, export d'abord, purge des sauvegardes ; journal d'audit sans contenu ; espaces dédiés `[à préciser]`.

## 11. Export et dump par utilisateur
- **Étiquettes** : V1, MUST. **Dépend de** : 7.
- **Exigences** : EX-EXP-01 à 04. Restauration (EX-EXP-03) sans déduplication, dans un dossier « Restauré le <date> », conformément à D26. **BPMN** : `export-utilisateur`, `dump-admin`.
- **À faire** : export complet par l'utilisateur ; dump d'un seul utilisateur téléchargeable par lui seul (403 pour l'admin), lien de 7 jours envoyé par e-mail ; restauration par l'admin sans lire le contenu ; dump gardé 7 jours.

## 12. Sauvegarde quotidienne et restauration
- **Étiquettes** : V1, MUST. **Dépend de** : 7, 14.
- **Exigences** : EX-SAU-01, 03, 04, 05, 06. **BPMN** : `sauvegarde-quotidienne`, `restauration`.
- **À faire** : dump de la base (14 + 8) ; fichiers incrémentaux dédupliqués (restic) ; second support local ; chiffrement avec clé hors support ; `verify` automatique ; restauration complète sur machine vierge, journal daté, avant d'ouvrir à la famille.

## 13. Copie hors site vers merlin
- **Étiquettes** : V1, MUST. **Dépend de** : 12.
- **Exigences** : EX-SAU-02, EX-SAU-07. **BPMN** : `copie-hors-site`.
- **À faire** : copie restic chiffrée vers merlin via Tailscale, lancée à la main ; alerte e-mail après 14 jours sans copie ; restauration d'un échantillon depuis merlin. Cible définitive après le déménagement (Q7, Q8).

## 14. Supervision, alertes, file de tâches
- **Étiquettes** : V1, MUST. **Dépend de** : 1.
- **Exigences** : EX-SUP-02, 03, 04. **BPMN** : `supervision`.
- **À faire** : limites de mémoire et de processeur par conteneur ; file de tâches en base avec reprise et tentatives bornées, état visible sans noms ; alertes e-mail (disque > 85 %, sauvegarde ou `verify` échoué).

## 15. Migration vers le NAS
- **Étiquettes** : V1, MUST (EX-MIG-03 SHOULD). **Dépend de** : 7, 12.
- **Exigences** : EX-MIG-01 à 03. **BPMN** : `migration-nas`.
- **À faire** : déclarer un support avec identifiant ; copier, comparer les SHA-256, basculer en gardant l'ancien jusqu'à validation ; répétition sur un jeu de test.

## 16. Mobile : PWA et envoi manuel
- **Étiquettes** : V2, MUST (EX-MOB-04 SHOULD). **Dépend de** : 7.
- **Exigences** : EX-MOB-01 à 04. **BPMN** : `mobile-envoi`.
- **À faire** : mise en ligne générale (exposition publique ou Tailscale seul, Q6) à décider ici ; PWA installable (manifeste, service worker, icônes) ; envoi par sélecteur de fichiers, reprenable, file visible ; jamais de suppression sur le téléphone ; essai précoce de l'envoi en arrière-plan et des originaux iCloud (Q5).
