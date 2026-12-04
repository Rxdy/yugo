# Aperçu des schémas BPMN

> Généré par le skill `bpmn`. Dans VS Code : aperçu Markdown (Ctrl+Shift+V). Statut et avancement : [avancement.md](avancement.md).

## Non implémenté (25)

### Amorcer le premier administrateur

Du premier démarrage sur base vide au compte administrateur invité (P1).

![Amorcer le premier administrateur](non-implemente/amorcage.svg)

[Fichier BPMN](non-implemente/amorcage.bpmn)

### Créer un compte et inviter

L’administrateur crée un compte ; la personne reçoit un jeton d’invitation (P2).

![Créer un compte et inviter](non-implemente/invitation.svg)

[Fichier BPMN](non-implemente/invitation.bpmn)

### Première connexion et passkey

Du clic sur le lien d’invitation au compte actif avec une passkey (P3).

![Première connexion et passkey](non-implemente/premiere-connexion.svg)

[Fichier BPMN](non-implemente/premiere-connexion.bpmn)

### Se connecter

Ouverture de Yugo sans session, jusqu’à la session valide (P4).

![Se connecter](non-implemente/connexion.svg)

[Fichier BPMN](non-implemente/connexion.bpmn)

### Se déconnecter

Fermer une session, ou toutes ses sessions (P4).

![Se déconnecter](non-implemente/deconnexion.svg)

[Fichier BPMN](non-implemente/deconnexion.bpmn)

### Vérifier la session à chaque requête

Rôle lu en base, session révocable, identité revérifiée toutes les 24 h (P4).

![Vérifier la session à chaque requête](non-implemente/session.svg)

[Fichier BPMN](non-implemente/session.bpmn)

### Récupérer un compte

Perte de toutes les passkeys : nouveau code d’accès, même sujet, sessions révoquées (P5).

![Récupérer un compte](non-implemente/recuperation.svg)

[Fichier BPMN](non-implemente/recuperation.bpmn)

### Envoyer un fichier

Du choix du fichier à son rangement vérifié, avec quota et reprise (P6).

![Envoyer un fichier](non-implemente/drive-envoi.svg)

[Fichier BPMN](non-implemente/drive-envoi.bpmn)

### Recevoir un fichier et vérifier son intégrité

Réception par morceaux reprenables, disque plein, SHA-256 (P6).

![Recevoir un fichier et vérifier son intégrité](non-implemente/drive-reception.svg)

[Fichier BPMN](non-implemente/drive-reception.bpmn)

### Organiser ses dossiers

Créer, renommer, déplacer, sans cycle (P6).

![Organiser ses dossiers](non-implemente/drive-dossiers.svg)

[Fichier BPMN](non-implemente/drive-dossiers.bpmn)

### Ouvrir, télécharger, chercher un fichier

Aperçu, lecture partielle, téléchargement exact, recherche par nom (P6).

![Ouvrir, télécharger, chercher un fichier](non-implemente/drive-consultation.svg)

[Fichier BPMN](non-implemente/drive-consultation.bpmn)

### Mettre à la corbeille et restaurer

Suppression logique, restauration, purge à 30 jours (P6).

![Mettre à la corbeille et restaurer](non-implemente/corbeille.svg)

[Fichier BPMN](non-implemente/corbeille.bpmn)

### Générer miniatures et aperçus

Tâche de fond bornée : dérivés régénérables, originaux intacts (P6, P7).

![Générer miniatures et aperçus](non-implemente/generation-derives.svg)

[Fichier BPMN](non-implemente/generation-derives.bpmn)

### Parcourir la galerie

Photos et vidéos de tous les dossiers, par date de prise de vue (P7).

![Parcourir la galerie](non-implemente/galerie.svg)

[Fichier BPMN](non-implemente/galerie.bpmn)

### Gérer les comptes sans voir le contenu

Liste, quota, désactivation, journal d’audit, sans accès aux fichiers (P8).

![Gérer les comptes sans voir le contenu](non-implemente/administration.svg)

[Fichier BPMN](non-implemente/administration.bpmn)

### Supprimer un compte

Export proposé d’abord, puis effacement et purge des sauvegardes (P8).

![Supprimer un compte](non-implemente/suppression-compte.svg)

[Fichier BPMN](non-implemente/suppression-compte.bpmn)

### Sauvegarder chaque jour et vérifier

Base et fichiers, chiffrés, vérifiés par restauration d’échantillon (P9).

![Sauvegarder chaque jour et vérifier](non-implemente/sauvegarde-quotidienne.svg)

[Fichier BPMN](non-implemente/sauvegarde-quotidienne.bpmn)

### Copier hors site vers merlin

Copie restic provisoire, alerte après 14 jours (P9, solution provisoire).

![Copier hors site vers merlin](non-implemente/copie-hors-site.svg)

[Fichier BPMN](non-implemente/copie-hors-site.bpmn)

### Restaurer sur une machine vierge

Restauration complète prouvée avant d’ouvrir Yugo à la famille (P9).

![Restaurer sur une machine vierge](non-implemente/restauration.svg)

[Fichier BPMN](non-implemente/restauration.bpmn)

### Exporter ses propres données

L’utilisateur télécharge un export complet de son compte (P10).

![Exporter ses propres données](non-implemente/export-utilisateur.svg)

[Fichier BPMN](non-implemente/export-utilisateur.bpmn)

### Produire et restaurer le dump d’un utilisateur

L’admin produit et restaure sans jamais lire le contenu (P10, D18, D19).

![Produire et restaurer le dump d’un utilisateur](non-implemente/dump-admin.svg)

[Fichier BPMN](non-implemente/dump-admin.bpmn)

### Superviser et alerter

Santé, disque, sauvegardes, reprise des tâches (P11).

![Superviser et alerter](non-implemente/supervision.svg)

[Fichier BPMN](non-implemente/supervision.bpmn)

### Envoyer depuis le téléphone

PWA installée, envoi manuel reprenable, jamais de suppression (P12).

![Envoyer depuis le téléphone](non-implemente/mobile-envoi.svg)

[Fichier BPMN](non-implemente/mobile-envoi.bpmn)

### Migrer vers le NAS

Nouveau support, copie vérifiée, bascule sans perte (P13).

![Migrer vers le NAS](non-implemente/migration-nas.svg)

[Fichier BPMN](non-implemente/migration-nas.bpmn)

### Livrer une modification

Pipeline bam : PR, CI, promotion par digest (contraintes transverses).

![Livrer une modification](non-implemente/livraison.svg)

[Fichier BPMN](non-implemente/livraison.bpmn)
