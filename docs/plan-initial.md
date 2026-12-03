Yugo : plan du projet
1. Ta mission

Tu m'aides à construire Yugo, un cloud photo et vidéo personnel pour moi et ma famille, développé par nous (pas une installation d'Immich). Identité : "un portail vers la maison". Interface en français, simple, sans jargon.

2. Avant de coder

Pose-moi ces questions et attends mes réponses :

Quels langages et frameworks est-ce que je connais ?
Quel système tourne sur le serveur (Diane) ? Est-il chez moi ou chez un hébergeur ?
Quel stockage disponible, et quel volume de photos à prévoir ?
Un reverse proxy est-il déjà en place ?
La famille est-elle sur iPhone, Android ou les deux ?

Puis vérifie les versions actuelles des outils dans leur documentation officielle.

3. Existant
Un nom de domaine, un serveur (Diane), un SMTP.
Un NAS viendra peut-être plus tard.
Autres machines : Escanor (PC fixe), Merlin (portable), Meliodas (Raspberry Pi 5).
4. Stack proposée (à confirmer)
Brique	Choix
API	TypeScript (Node.js)
Base de données	PostgreSQL
Fichiers	Système de fichiers, derrière une couche de stockage remplaçable (futur NAS)
Web	React
Mobile (V3)	Flutter ou React Native, à décider
Connexion	Pocket ID en OIDC, avec passkeys
HTTPS	Caddy
Déploiement	Docker Compose
5. Modèle de données de départ
users : id, identifiant OIDC (émetteur + sujet), email, nom, rôle, quota
assets : id, propriétaire, SHA-256, nom d'origine, type, taille, date de prise de vue, chemin, date d'envoi, date de mise à la corbeille
albums : id, propriétaire, nom
album_assets : album, asset
album_members : album, utilisateur, droit

Unicité sur (propriétaire, SHA-256).

6. Étapes
V0 : socle
[ ] Dépôt Git, structure, Docker Compose de développement, migrations, tests, CI
[ ] Connexion OIDC et comptes sur invitation uniquement
V1 : galerie web
[ ] Envoi de photos et vidéos, vérification du SHA-256
[ ] Miniatures, galerie par date, visionneuse, téléchargement
[ ] Corbeille et export complet
[ ] Sauvegarde et restauration (base et fichiers)

Terminé quand : deux utilisateurs ne peuvent pas voir les fichiers l'un de l'autre (testé), et une restauration complète sur une machine vierge réussit.

V2 : mise en ligne et mobile manuel
[ ] HTTPS, limitation des requêtes, journaux, alertes par mail
[ ] Application mobile : connexion et envoi manuel
V3 : sauvegarde automatique
[ ] Détection des nouvelles photos, file d'attente, reprise après coupure
[ ] Gestion des limites d'arrière-plan iOS et des originaux stockés dans iCloud
[ ] Live Photos et gros fichiers
V4 : confort
[ ] Albums, partage familial, recherche
7. Règles non négociables
Contrôle d'accès vérifié côté serveur sur chaque fichier et miniature.
Aucun système de mot de passe fait maison.
Originaux jamais modifiés, métadonnées conservées.
Aucune suppression sur le téléphone sans copie serveur vérifiée.
Aucun secret dans Git (.env ignoré, .env.example fourni).
Base de données et services internes non exposés sur internet.
Validation du type et de la taille des fichiers, noms de stockage générés par le serveur.
Sauvegardes 3-2-1 : 3 copies, 2 supports, 1 hors site.
La famille garde ses solutions actuelles tant que la V3 et la restauration ne sont pas validées.
8. Méthode de travail
Une étape à la fois. Propose un plan court et attends ma validation avant de coder.
Petits commits, tests pour chaque fonctionnalité.
Explique tes choix simplement.
Demande-moi avant toute action destructive ou tout déploiement sur Diane.
Tiens à jour le README.md et un fichier DECISIONS.md.
9. Première tâche

Pose les questions de la section 2, puis propose l'arborescence du dépôt et le détail de la V0.