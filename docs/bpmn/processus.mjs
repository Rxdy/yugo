// Processus de Yugo, tirés de docs/cahier-des-charges.md (chapitre 2). Source des diagrammes BPMN (D24).
//
// Nœud : [id, type, voie, colonne, ligne, libellé, couverture, précision]
// Précision : « Vn · NIVEAU · EX-… — détail ». Le préfixe Vn est la version de l'étape ; une exigence citée avec « voir » garde sa version du cahier.
// Une exigence peut être portée par plusieurs étapes d'un même processus ; entre deux processus, une seule la porte et l'autre la cite « voir ».
// Couverture : tout est « manque » tant que rien n'est codé. Une étape jouée hors code Yugo (Pocket ID, SMTP, geste humain)
// passe à « ok » quand elle est configurée, documentée et testée.
// Les exigences V3 et V4 (EX-MOB-05, EX-EXP-05, EX-GAL-08) ne sont pas dessinées : hors périmètre des versions V0 à V2.

export const NAMESPACE = 'https://github.com/Rxdy/yugo/bpmn'

export const VOIES = {
  admin: 'Administrateur',
  user: 'Utilisateur',
  sys: 'Yugo (automatique)',
  oidc: 'Pocket ID',
  mail: 'Messagerie (SMTP)',
  dev: 'Rudy et l’agent',
  ci: 'Intégration continue (bam)',
}

const M = 'manque'

export const PROCESSUS = [
  // P1
  {
    id: 'amorcage',
    titre: 'Amorcer le premier administrateur',
    resume: 'Du premier démarrage sur base vide au compte administrateur invité (P1).',
    voies: ['admin', 'sys'],
    questions: { v: 'Un admin existe déjà ?' },
    noeuds: [
      ['d', 'debut', 'admin', 0, 0, 'Premier démarrage sur base vide'],
      ['t1', 'saisie', 'admin', 1, 0, 'Lancer la commande d’amorçage avec son e-mail', M, 'V0 · MUST · EX-AMO-01 — aucune route web d’amorçage.'],
      ['v', 'choix', 'sys', 2, 0, ''],
      ['t2', 'auto', 'sys', 3, 0, 'Créer l’admin et un lien d’invitation unique', M, 'V0 · MUST · EX-AMO-01 — rôle admin, état invité, lien affiché.'],
      ['t3', 'auto', 'sys', 3, 1, 'Quitter avec un code d’erreur sans rien changer', M, 'V0 · MUST · EX-AMO-02 — base inchangée.'],
      ['t4', 'manuel', 'admin', 4, 0, 'Prévoir un second admin ou la procédure de reprise', M, 'V0 · MUST · EX-AMO-03 — manuel ; procédure : voir recuperation (EX-REC-05).'],
      ['f1', 'fin', 'admin', 5, 0, 'Admin invité'],
      ['f2', 'fin', 'admin', 4, 1, 'Amorçage refusé'],
    ],
    flux: [['d', 't1'], ['t1', 'v'], ['v', 't2', 'Non'], ['v', 't3', 'Oui'], ['t2', 't4'], ['t4', 'f1'], ['t3', 'f2']],
  },

  // P2
  {
    id: 'invitation',
    titre: 'Créer un compte et inviter',
    resume: 'L’administrateur crée un compte ; la personne reçoit un jeton d’invitation (P2).',
    voies: ['admin', 'sys', 'mail', 'user'],
    questions: { v: 'Appelant administrateur ?' },
    noeuds: [
      ['d', 'debut', 'admin', 0, 0, 'Inviter une personne'],
      ['t1', 'saisie', 'admin', 1, 0, 'Saisir nom, e-mail et quota', M, 'V0 · MUST · EX-CPT-01 — pas d’inscription libre (D16).'],
      ['v', 'choix', 'sys', 2, 0, ''],
      ['t2', 'manuel', 'admin', 3, 0, 'Créer l’utilisateur dans Pocket ID', M, 'V0 · MUST · EX-CPT-06 — [à confirmer] étape manuelle ou API de Pocket ID.'],
      ['t3', 'auto', 'sys', 4, 0, 'Créer le compte invité et un jeton haché de 72 h', M, 'V0 · MUST · EX-CPT-02 — ≥128 bits, usage unique, un nouveau jeton annule l’ancien. Le sujet n’est lié qu’au retour OIDC : voir premiere-connexion (EX-CPT-03).'],
      ['t4', 'auto', 'mail', 5, 0, 'Envoyer l’e-mail d’invitation', M, 'V0 · MUST · EX-CPT-02 — renvoie vers le parcours de première passkey.'],
      ['t5', 'auto', 'sys', 3, 1, 'Refuser la création (401 ou 403)', M, 'V0 · MUST · EX-CPT-01 — anonyme 401, non admin 403, avant toute action.'],
      ['f1', 'fin', 'user', 6, 0, 'Invitation reçue'],
      ['f2', 'fin', 'admin', 4, 1, 'Compte non créé'],
    ],
    flux: [['d', 't1'], ['t1', 'v'], ['v', 't2', 'Oui'], ['v', 't5', 'Non'], ['t2', 't3'], ['t3', 't4'], ['t4', 'f1'], ['t5', 'f2']],
  },

  // P3
  {
    id: 'premiere-connexion',
    titre: 'Première connexion et passkey',
    resume: 'Du clic sur le lien d’invitation au compte actif avec une passkey (P3).',
    voies: ['user', 'sys', 'oidc'],
    questions: { v: 'Jeton valide ?', v2: 'Retour OIDC valide ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Cliquer sur le lien d’invitation'],
      ['v', 'choix', 'sys', 1, 0, ''],
      ['t1', 'auto', 'sys', 2, 0, 'Lancer l’OIDC code + PKCE (state, nonce)', M, 'V0 · MUST · EX-PRE-01 — découverte du fournisseur.'],
      ['t2', 'saisie', 'oidc', 3, 0, 'Enregistrer sa passkey chez Pocket ID', M, 'V0 · MUST · EX-PRE-03 — aucun mot de passe géré par Yugo ; passkeys gérées par Pocket ID.'],
      ['v2', 'choix', 'sys', 4, 0, ''],
      ['t3', 'auto', 'sys', 5, 0, 'Lier (émetteur, sujet), consommer le jeton, activer le compte', M, 'V0 · MUST · EX-PRE-02, EX-CPT-03 — une seule transaction ; liaison par (émetteur, sujet), jamais par e-mail seul.'],
      ['t4', 'saisie', 'user', 6, 0, 'Enregistrer une 2e passkey sur un autre appareil', M, 'V0 · MUST · EX-REC-01 ; V1 · SHOULD · EX-PRE-04 (écran sur la récupération).'],
      ['f1', 'fin', 'user', 7, 0, 'Compte actif, session ouverte'],
      ['t5', 'auto', 'sys', 2, 1, 'Répondre pareil et limiter le débit', M, 'V0 · MUST · EX-CPT-04, EX-CON-05 (b) — même message et durée si jeton inconnu, expiré ou utilisé ; 10 essais par minute, verrouillage 15 min, 429 ; alerte e-mail après 10 échecs en 10 minutes (c).'],
      ['f2', 'fin', 'user', 3, 1, 'Accès refusé'],
      ['t6', 'auto', 'sys', 5, 1, 'Refuser sans consommer le jeton', M, 'V0 · MUST · EX-PRE-01, EX-PRE-02 — state falsifié ou échec OIDC : refus, jeton non consommé.'],
      ['f3', 'fin', 'user', 6, 1, 'Inscription à refaire'],
    ],
    flux: [['d', 'v'], ['v', 't1', 'Oui'], ['v', 't5', 'Non'], ['t1', 't2'], ['t2', 'v2'], ['v2', 't3', 'Oui'], ['v2', 't6', 'Non'], ['t3', 't4'], ['t4', 'f1'], ['t5', 'f2'], ['t6', 'f3']],
  },

  // P4
  {
    id: 'connexion',
    titre: 'Se connecter',
    resume: 'Ouverture de Yugo sans session, jusqu’à la session valide (P4).',
    voies: ['user', 'sys', 'oidc'],
    questions: { v1: 'Jeton d’identité valide ?', v: 'Compte actif ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Ouvrir Yugo sans session'],
      ['t0', 'auto', 'sys', 1, 0, 'Limiter le débit et filtrer les adresses', M, 'V0 · MUST · EX-SUP-05 — Traefik et CrowdSec devant Yugo ; hors code Yugo, « ok » quand configuré et testé.'],
      ['t1', 'auto', 'sys', 2, 0, 'Lancer l’OIDC code + PKCE', M, 'V0 · MUST · EX-CON-01.'],
      ['t2', 'saisie', 'oidc', 3, 0, 'S’authentifier par passkey', M, 'V0 · MUST · EX-CON-05 — (a) essais limités chez Pocket ID, hors code Yugo.'],
      ['t3', 'auto', 'sys', 4, 0, 'Vérifier le jeton d’identité', M, 'V0 · MUST · EX-CON-01 — signature, émetteur, audience, expiration.'],
      ['v1', 'choix', 'sys', 5, 0, ''],
      ['v', 'choix', 'sys', 6, 0, ''],
      ['t4', 'auto', 'sys', 7, 0, 'Créer la session (30 jours, 7 jours d’inactivité)', M, 'V0 · MUST · EX-CON-02, EX-TRA-10 — cookie HttpOnly, Secure, SameSite=Lax ; protection CSRF.'],
      ['t5', 'auto', 'sys', 7, 1, 'Refuser et révoquer les sessions', M, 'V0 · MUST · EX-CON-04 — compte désactivé ou supprimé.'],
      ['t6', 'auto', 'sys', 6, 2, 'Refuser et compter l’échec', M, 'V0 · MUST · EX-CON-01, EX-CON-05 (c) — jeton signé par une autre clé : refus ; alerte e-mail à l’admin après 10 échecs en 10 minutes.'],
      ['f1', 'fin', 'user', 8, 0, 'Session ouverte'],
      ['f2', 'fin', 'user', 8, 1, 'Connexion refusée'],
      ['f3', 'fin', 'user', 7, 2, 'Identité refusée'],
    ],
    flux: [['d', 't0'], ['t0', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'v1'], ['v1', 'v', 'Oui'], ['v1', 't6', 'Non'], ['v', 't4', 'Oui'], ['v', 't5', 'Non'], ['t4', 'f1'], ['t5', 'f2'], ['t6', 'f3']],
  },

  // P4 (suite) : déconnexion
  {
    id: 'deconnexion',
    titre: 'Se déconnecter',
    resume: 'Fermer une session, ou toutes ses sessions (P4).',
    voies: ['user', 'sys'],
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Quitter Yugo'],
      ['t1', 'saisie', 'user', 1, 0, 'Se déconnecter ou déconnecter tous ses appareils', M, 'V0 · MUST · EX-CON-03.'],
      ['t2', 'auto', 'sys', 2, 0, 'Détruire la session ou révoquer toutes les sessions listées', M, 'V0 · MUST · EX-CON-03 — session révoquée : 401 immédiat.'],
      ['f1', 'fin', 'user', 3, 0, 'Session fermée'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 'f1']],
  },

  // P4 (suite) : sessions
  {
    id: 'session',
    titre: 'Vérifier la session à chaque requête',
    resume: 'Rôle lu en base, session révocable, identité revérifiée toutes les 24 h (P4).',
    voies: ['user', 'sys', 'oidc'],
    questions: { v1: 'Session valide et compte actif ?', v2: 'Identité vérifiée il y a plus de 24 h ?', v3: 'Sujet toujours présent ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Envoyer une requête avec sa session'],
      ['t1', 'auto', 'sys', 1, 0, 'Lire la session et le rôle en base', M, 'V0 · MUST · EX-CON-06 — le rôle n’est jamais lu dans un jeton du client.'],
      ['v1', 'choix', 'sys', 2, 0, ''],
      ['v2', 'choix', 'sys', 3, 0, ''],
      ['t2', 'auto', 'sys', 4, 0, 'Traiter la requête', M, 'V0 · MUST · EX-CON-06 — l’accès aux fichiers (404 sur l’élément d’autrui) est vérifié par EX-TRA-09, en V1.'],
      ['f1', 'fin', 'user', 5, 0, 'Requête traitée'],
      ['t3', 'auto', 'oidc', 4, 1, 'Confirmer que le sujet existe', M, 'V1 · MUST · EX-CON-07, EX-ADM-04 — au plus toutes les 24 h ; désynchronisation avec Pocket ID : compte désactivé, jamais de réattribution à un autre sujet.'],
      ['v3', 'choix', 'sys', 5, 1, ''],
      ['t4', 'auto', 'sys', 6, 1, 'Traiter la requête', M, 'V1 · MUST · EX-CON-07.'],
      ['f3', 'fin', 'user', 7, 1, 'Requête traitée'],
      ['t5', 'auto', 'sys', 6, 2, 'Désactiver le compte, révoquer les sessions', M, 'V1 · MUST · EX-CON-07 — voir connexion (EX-CON-04) pour la désactivation et deconnexion (EX-CON-03) pour la révocation.'],
      ['f4', 'fin', 'user', 7, 2, 'Accès refusé'],
      ['t6', 'auto', 'sys', 3, 3, 'Répondre 401', M, 'V0 · MUST · EX-CON-02 — session expirée, révoquée ou compte désactivé.'],
      ['f2', 'fin', 'user', 4, 3, 'Reconnexion demandée'],
    ],
    flux: [
      ['d', 't1'], ['t1', 'v1'], ['v1', 'v2', 'Oui'], ['v1', 't6', 'Non'],
      ['v2', 't2', 'Non'], ['v2', 't3', 'Oui'], ['t2', 'f1'],
      ['t3', 'v3'], ['v3', 't4', 'Oui'], ['v3', 't5', 'Non'], ['t4', 'f3'], ['t5', 'f4'], ['t6', 'f2'],
    ],
  },

  // P5
  {
    id: 'recuperation',
    titre: 'Récupérer un compte',
    resume: 'Perte de toutes les passkeys : nouveau code d’accès, même sujet, sessions révoquées (P5).',
    voies: ['user', 'admin', 'oidc', 'sys'],
    questions: { v: 'Code valide ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Perdre l’accès à toutes ses passkeys'],
      ['t1', 'saisie', 'user', 1, 0, 'Prévenir l’administrateur', M, 'V0 · MUST · EX-REC-02.'],
      ['t2', 'saisie', 'admin', 2, 0, 'Faire générer un code d’accès unique de 24 h', M, 'V0 · MUST · EX-REC-02 — [à confirmer] capacités de Pocket ID ; l’admin ne voit jamais le code. V0 · MUST · EX-REC-05 — si c’est l’admin qui perd son accès : procédure manuelle documentée, répétée une fois avant V1.'],
      ['t3', 'auto', 'oidc', 3, 0, 'Envoyer le code à l’e-mail du compte', M, 'V0 · MUST · EX-REC-02 — hors code Yugo.'],
      ['v', 'choix', 'oidc', 4, 0, ''],
      ['t4', 'saisie', 'user', 5, 0, 'Enregistrer une nouvelle passkey chez Pocket ID', M, 'V0 · MUST · EX-REC-02.'],
      ['t5', 'auto', 'sys', 6, 0, 'Reconnaître le même sujet et révoquer les sessions', M, 'V0 · MUST · EX-REC-03, EX-REC-04 — jamais d’autre sujet, aucune session ouverte au nom de l’utilisateur.'],
      ['t6', 'auto', 'sys', 7, 0, 'Prévenir l’utilisateur par e-mail', M, 'V0 · MUST · EX-REC-03.'],
      ['f1', 'fin', 'user', 8, 0, 'Accès retrouvé'],
      ['t7', 'auto', 'oidc', 5, 1, 'Refuser le code', M, 'V0 · MUST · EX-REC-02 — code utilisé deux fois ou expiré.'],
      ['f2', 'fin', 'user', 6, 1, 'Récupération à refaire'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'v'], ['v', 't4', 'Oui'], ['v', 't7', 'Non'], ['t4', 't5'], ['t5', 't6'], ['t6', 'f1'], ['t7', 'f2']],
  },

  // P6 : envoi
  {
    id: 'drive-envoi',
    titre: 'Envoyer un fichier',
    resume: 'Du choix du fichier à son rangement vérifié, avec quota et reprise (P6).',
    voies: ['user', 'sys'],
    questions: { v1: 'Fichier valide et quota suffisant ?', v2: 'Nom déjà pris ?', v4: 'Envoi annulé ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Envoyer un fichier'],
      ['t1', 'saisie', 'user', 1, 0, 'Choisir un fichier et un dossier', M, 'V1 · MUST · EX-DRI-02 — tout type de fichier.'],
      ['t2', 'auto', 'sys', 2, 0, 'Valider type, taille et nom, puis réserver le quota', M, 'V1 · MUST · EX-DRI-06, EX-TRA-11, EX-TRA-12 — signature réelle, taille maximale configurée, nom généré par le serveur, noms Unicode NFC.'],
      ['v1', 'choix', 'sys', 3, 0, ''],
      ['t3', 'auto', 'sys', 3, 2, 'Refuser et libérer la réservation', M, 'V1 · MUST · EX-DRI-06, EX-TRA-11, EX-TRA-12 — quota dépassé (lecture et suppression seules) ou fichier invalide ; deux envois parallèles : un seul réussit.'],
      ['f2', 'fin', 'sys', 4, 2, 'Envoi refusé'],
      ['v2', 'choix', 'sys', 4, 0, ''],
      ['t4', 'saisie', 'user', 5, 1, 'Choisir Remplacer ou Garder les deux, ou Annuler', M, 'V1 · MUST · EX-DRI-02 — [à confirmer] ; jamais d’écrasement silencieux ; l’ancienne version va à la corbeille.'],
      ['v4', 'choix', 'user', 6, 1, ''],
      ['t5', 'auto', 'sys', 7, 0, 'Lancer l’envoi par morceaux', M, 'V1 · MUST · voir drive-reception (EX-DRI-03).'],
      ['f1', 'fin', 'user', 8, 0, 'Envoi lancé'],
      ['t8', 'auto', 'sys', 7, 1, 'Libérer le quota réservé', M, 'V1 · MUST · EX-DRI-02, EX-DRI-06 — Annuler : rien n’est envoyé.'],
      ['f4', 'fin', 'user', 8, 1, 'Envoi annulé'],
    ],
    flux: [
      ['d', 't1'], ['t1', 't2'], ['t2', 'v1'], ['v1', 'v2', 'Oui'], ['v1', 't3', 'Non'], ['t3', 'f2'],
      ['v2', 't5', 'Non'], ['v2', 't4', 'Oui'], ['t4', 'v4'],
      ['v4', 't5', 'Non'], ['v4', 't8', 'Oui'], ['t5', 'f1'], ['t8', 'f4'],
    ],
  },

  // P6 : réception
  {
    id: 'drive-reception',
    titre: 'Recevoir un fichier et vérifier son intégrité',
    resume: 'Réception par morceaux reprenables, disque plein, SHA-256 (P6).',
    voies: ['sys'],
    questions: { v1: 'Disque plein ?', v2: 'Fichier complet et SHA-256 vérifié ?' },
    noeuds: [
      ['d', 'debut', 'sys', 0, 0, 'Les morceaux arrivent'],
      ['t1', 'auto', 'sys', 1, 0, 'Écrire les morceaux sans charger le fichier en mémoire', M, 'V1 · MUST · EX-DRI-03 — protocole type tus ; coupure à 50 % : reprise sans renvoyer l’acquis ; mobile : voir mobile-envoi (EX-MOB-02).'],
      ['v1', 'choix', 'sys', 2, 0, ''],
      ['v2', 'choix', 'sys', 3, 0, ''],
      ['t3', 'auto', 'sys', 4, 0, 'Enregistrer, confirmer le quota réservé et lancer l’aperçu', M, 'V1 · MUST · EX-DRI-04, EX-DRI-05 — aucune gestion des doublons, chaque envoi crée un fichier distinct, plein poids dans le quota (déjà réservé à l’envoi, jamais compté deux fois).'],
      ['f1', 'fin', 'sys', 5, 0, 'Fichier rangé'],
      ['t4', 'auto', 'sys', 4, 1, 'Garder les morceaux 24 h pour reprendre', M, 'V1 · MUST · EX-DRI-03, EX-DRI-04 — fichier tronqué jamais visible ; morceaux purgés après 24 h, quota réservé libéré à la purge (EX-DRI-06).'],
      ['f3', 'fin', 'sys', 5, 1, 'Envoi à reprendre'],
      ['t2', 'auto', 'sys', 3, 2, 'Purger le partiel, libérer le quota réservé et alerter l’admin', M, 'V1 · MUST · EX-DRI-07, EX-DRI-06 — distinct du quota : message explicite, aucun fichier partiel conservé, réservation libérée.'],
      ['f2', 'fin', 'sys', 4, 2, 'Envoi échoué'],
    ],
    flux: [
      ['d', 't1'], ['t1', 'v1'], ['v1', 'v2', 'Non'], ['v1', 't2', 'Oui'], ['t2', 'f2'],
      ['v2', 't3', 'Oui'], ['v2', 't4', 'Non'], ['t3', 'f1'], ['t4', 'f3'],
    ],
  },

  // P6 : dossiers
  {
    id: 'drive-dossiers',
    titre: 'Organiser ses dossiers',
    resume: 'Créer, renommer, déplacer, sans cycle (P6).',
    voies: ['user', 'sys'],
    questions: { v: 'Le déplacement crée un cycle ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Organiser ses dossiers'],
      ['t1', 'saisie', 'user', 1, 0, 'Créer, renommer ou déplacer un dossier', M, 'V1 · MUST · EX-DRI-01 — dossiers imbriqués librement.'],
      ['v', 'choix', 'sys', 2, 0, ''],
      ['t2', 'auto', 'sys', 3, 0, 'Appliquer le changement', M, 'V1 · MUST · EX-DRI-01.'],
      ['t3', 'auto', 'sys', 3, 1, 'Refuser le déplacement', M, 'V1 · MUST · EX-DRI-01 — dans lui-même ou un descendant.'],
      ['f1', 'fin', 'user', 4, 0, 'Dossiers à jour'],
      ['f2', 'fin', 'user', 4, 1, 'Dossier inchangé'],
    ],
    flux: [['d', 't1'], ['t1', 'v'], ['v', 't2', 'Non'], ['v', 't3', 'Oui'], ['t2', 'f1'], ['t3', 'f2']],
  },

  // P6 : consultation
  {
    id: 'drive-consultation',
    titre: 'Ouvrir, télécharger, chercher un fichier',
    resume: 'Aperçu, lecture partielle, téléchargement exact, recherche par nom (P6).',
    voies: ['user', 'sys'],
    questions: { v: 'Le fichier appartient à l’appelant ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Ouvrir un fichier'],
      ['t1', 'saisie', 'user', 1, 0, 'Choisir un fichier ou chercher un nom', M, 'V1 · SHOULD · EX-DRI-12 — recherche par nom en POST ; V0 · MUST · EX-TRA-08 : jamais de nom dans les journaux ni les URLs.'],
      ['v', 'choix', 'sys', 2, 0, ''],
      ['t2', 'auto', 'sys', 3, 0, 'Servir l’aperçu ou l’original à l’octet près', M, 'V1 · MUST · EX-DRI-08, EX-DRI-11 — Range, nosniff, HTML et SVG jamais rendus dans l’application ; dossier en archive en flux.'],
      ['t3', 'auto', 'sys', 3, 1, 'Répondre 404 sans rien révéler', M, 'V1 · MUST · EX-TRA-09 — fichier, miniature, aperçu et Range d’autrui : 404, jamais 403.'],
      ['f1', 'fin', 'user', 4, 0, 'Fichier lu ou téléchargé'],
      ['f2', 'fin', 'user', 4, 1, 'Rien à voir'],
    ],
    flux: [['d', 't1'], ['t1', 'v'], ['v', 't2', 'Oui'], ['v', 't3', 'Non'], ['t2', 'f1'], ['t3', 'f2']],
  },

  // P6 : corbeille
  {
    id: 'corbeille',
    titre: 'Mettre à la corbeille et restaurer',
    resume: 'Suppression logique, restauration, purge à 30 jours (P6).',
    voies: ['user', 'sys'],
    questions: { v: 'Restauré avant 30 jours ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Supprimer un fichier'],
      ['t1', 'saisie', 'user', 1, 0, 'Mettre un fichier à la corbeille', M, 'V1 · MUST · EX-DRI-10.'],
      ['t2', 'auto', 'sys', 2, 0, 'Marquer supprimé, quota conservé', M, 'V1 · MUST · EX-DRI-10 — le quota compte la corbeille jusqu’à la purge.'],
      ['v', 'choix', 'sys', 3, 0, ''],
      ['t3', 'auto', 'sys', 4, 0, 'Remettre le fichier à sa place', M, 'V1 · MUST · EX-DRI-10.'],
      ['t4', 'auto', 'sys', 4, 1, 'Purger original et dérivés, libérer le quota', M, 'V1 · MUST · EX-DRI-10 — purge à 30 jours ou vidage manuel ; fichiers absents du disque.'],
      ['f1', 'fin', 'user', 5, 0, 'Fichier restauré'],
      ['f2', 'fin', 'user', 5, 1, 'Fichier effacé'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 'v'], ['v', 't3', 'Oui'], ['v', 't4', 'Non'], ['t3', 'f1'], ['t4', 'f2']],
  },

  // P6/P7 : dérivés
  {
    id: 'generation-derives',
    titre: 'Générer miniatures et aperçus',
    resume: 'Tâche de fond bornée : dérivés régénérables, originaux intacts (P6, P7).',
    voies: ['sys'],
    questions: { v: 'Tâche réussie ?' },
    noeuds: [
      ['d', 'debut', 'sys', 0, 0, 'Un fichier est enregistré'],
      ['t1', 'auto', 'sys', 1, 0, 'Mettre la tâche dans la file en base', M, 'V1 · MUST · EX-SUP-03 — reprise après redémarrage, tentatives bornées, un seul worker.'],
      ['t2', 'auto', 'sys', 2, 0, 'Lire date et orientation EXIF sans toucher l’original', M, 'V1 · MUST · EX-GAL-02, EX-GAL-03 — date : EXIF, sinon conteneur vidéo, sinon envoi ; Europe/Paris sans fuseau.'],
      ['t3', 'auto', 'sys', 3, 0, 'Générer miniature et aperçu sous limites strictes', M, 'V1 · MUST · EX-DRI-09 — pixels, durée, mémoire, temps ; V1 · SHOULD · EX-GAL-07 transcodage vidéo seulement si le navigateur ne lit pas le format.'],
      ['v', 'choix', 'sys', 4, 0, ''],
      ['t4', 'auto', 'sys', 5, 0, 'Enregistrer les dérivés, HEIC converti, orientation appliquée', M, 'V1 · MUST · EX-GAL-04 — SHA-256 de l’original inchangé.'],
      ['t5', 'auto', 'sys', 5, 1, 'Marquer « aperçu indisponible », garder le fichier', M, 'V1 · MUST · EX-DRI-09 — image bombe de décompression : tâche tuée, Yugo disponible.'],
      ['f1', 'fin', 'sys', 6, 0, 'Dérivés disponibles'],
      ['f2', 'fin', 'sys', 6, 1, 'Fichier sans aperçu'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'v'], ['v', 't4', 'Oui'], ['v', 't5', 'Non'], ['t4', 'f1'], ['t5', 'f2']],
  },

  // P7
  {
    id: 'galerie',
    titre: 'Parcourir la galerie',
    resume: 'Photos et vidéos de tous les dossiers, par date de prise de vue (P7).',
    voies: ['user', 'sys'],
    questions: { v: 'Le navigateur lit le format vidéo ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Ouvrir la galerie'],
      ['t1', 'auto', 'sys', 1, 0, 'Lister ses photos et vidéos de tous ses dossiers', M, 'V1 · MUST · EX-GAL-01, EX-GAL-06 — pagination par curseur, chargement paresseux, 10 000 éléments fluides.'],
      ['t2', 'auto', 'sys', 2, 0, 'Servir miniatures sans exposer le GPS d’autrui', M, 'V1 · MUST · EX-GAL-05 — l’EXIF d’un autre compte n’est jamais renvoyé ; accès : voir drive-consultation (EX-TRA-09).'],
      ['t3', 'saisie', 'user', 3, 0, 'Faire défiler et ouvrir une vidéo', M, 'V1 · MUST · EX-GAL-01.'],
      ['v', 'choix', 'sys', 4, 0, ''],
      ['t4', 'auto', 'sys', 5, 0, 'Lire l’original directement', M, 'V1 · SHOULD · EX-GAL-07.'],
      ['t5', 'auto', 'sys', 5, 1, 'Transcoder à la demande, un seul à la fois', M, 'V1 · SHOULD · EX-GAL-07 — Pi 5 sans encodeur H.264 matériel (à vérifier).'],
      ['f1', 'fin', 'user', 6, 0, 'Vidéo lue'],
      ['f2', 'fin', 'user', 6, 1, 'Vidéo transcodée lue'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'v'], ['v', 't4', 'Oui'], ['v', 't5', 'Non'], ['t4', 'f1'], ['t5', 'f2']],
  },

  // P8
  {
    id: 'administration',
    titre: 'Gérer les comptes sans voir le contenu',
    resume: 'Liste, quota, désactivation, journal d’audit, sans accès aux fichiers (P8).',
    voies: ['admin', 'sys'],
    questions: { v: 'Appelant administrateur ?' },
    noeuds: [
      ['d', 'debut', 'admin', 0, 0, 'Gérer les comptes'],
      ['v', 'choix', 'sys', 1, 0, ''],
      ['t1', 'saisie', 'admin', 2, 0, 'Consulter la liste des comptes', M, 'V1 · MUST · EX-ADM-01, EX-ADM-02 — nom, e-mail, état, quota, usage, dernière connexion seulement ; aucun endpoint admin ne renvoie noms ni contenu.'],
      ['t2', 'saisie', 'admin', 3, 0, 'Renvoyer l’invitation, désactiver ou changer le quota', M, 'V1 · SHOULD · EX-CPT-05 ; V1 · MUST · EX-ADM-03 (quota à tout moment) ; V1 · SHOULD · EX-ADM-06 espaces dédiés [à préciser].'],
      ['t3', 'auto', 'sys', 4, 0, 'Appliquer l’action, révoquer les sessions si désactivé', M, 'V1 · MUST · EX-ADM-03 — désynchronisation avec Pocket ID : voir session (EX-ADM-04).'],
      ['t4', 'auto', 'sys', 5, 0, 'Écrire la ligne du journal d’audit sans contenu', M, 'V1 · MUST · EX-ADM-05 — qui, quoi, quand ; non modifiable depuis l’interface.'],
      ['t5', 'auto', 'sys', 2, 1, 'Refuser (403) avant toute lecture', M, 'V1 · MUST · EX-ADM-02 — contrôle d’autorisation d’abord ; voir invitation (EX-CPT-01).'],
      ['f1', 'fin', 'admin', 6, 0, 'Compte à jour'],
      ['f2', 'fin', 'admin', 3, 1, 'Action refusée'],
    ],
    flux: [['d', 'v'], ['v', 't1', 'Oui'], ['v', 't5', 'Non'], ['t1', 't2'], ['t2', 't3'], ['t3', 't4'], ['t4', 'f1'], ['t5', 'f2']],
  },

  // P8 : suppression
  {
    id: 'suppression-compte',
    titre: 'Supprimer un compte',
    resume: 'Export proposé d’abord, puis effacement et purge des sauvegardes (P8).',
    voies: ['admin', 'sys'],
    questions: { v: 'Appelant admin et suppression confirmée ?' },
    noeuds: [
      ['d', 'debut', 'admin', 0, 0, 'Supprimer un compte'],
      ['t1', 'saisie', 'admin', 1, 0, 'Demander la suppression et confirmer explicitement', M, 'V1 · MUST · EX-ADM-03 — confirmation explicite.'],
      ['v', 'choix', 'sys', 2, 0, ''],
      ['t6', 'auto', 'sys', 3, 1, 'Refuser (401, 403 ou confirmation absente)', M, 'V1 · MUST · EX-ADM-03, EX-ADM-01 — anonyme 401, non admin 403, avant toute action ; rien n’est supprimé.'],
      ['f2', 'fin', 'admin', 4, 1, 'Compte conservé'],
      ['t2', 'auto', 'sys', 4, 0, 'Produire l’export et envoyer le lien à l’utilisateur', M, 'V1 · MUST · voir dump-admin (EX-EXP-02) ; le lien est envoyé même si le compte est désactivé.'],
      ['t3', 'auto', 'sys', 5, 0, 'Attendre le téléchargement ou l’expiration du lien (7 jours)', M, 'V1 · MUST · EX-ADM-03 — export proposé d’abord ; l’utilisateur télécharge comme dans dump-admin ; sans téléchargement, la suppression suit l’expiration du lien.'],
      ['t4', 'auto', 'sys', 6, 0, 'Révoquer les sessions, effacer les données, délier le sujet', M, 'V1 · MUST · EX-ADM-03 — fichiers absents du disque ; sujet Pocket ID délié.'],
      ['t5', 'auto', 'sys', 7, 0, 'Purger les sauvegardes selon la rétention, afficher le délai', M, 'V1 · MUST · EX-ADM-03.'],
      ['f1', 'fin', 'admin', 8, 0, 'Compte supprimé'],
    ],
    flux: [['d', 't1'], ['t1', 'v'], ['v', 't2', 'Oui'], ['v', 't6', 'Non'], ['t6', 'f2'], ['t2', 't3'], ['t3', 't4'], ['t4', 't5'], ['t5', 'f1']],
  },

  // P9 : sauvegarde quotidienne
  {
    id: 'sauvegarde-quotidienne',
    titre: 'Sauvegarder chaque jour et vérifier',
    resume: 'Base et fichiers, chiffrés, vérifiés par restauration d’échantillon (P9).',
    voies: ['sys', 'admin'],
    questions: { v1: 'Base et fichiers sauvegardés ?', v: 'Vérification réussie ?' },
    noeuds: [
      ['d', 'debut', 'sys', 0, 0, 'Planification quotidienne'],
      ['t1', 'auto', 'sys', 1, 0, 'Dumper la base : 14 quotidiens, 8 hebdomadaires', M, 'V1 · MUST · EX-SAU-01 — modèle abatelier/scripts/backup.'],
      ['t2', 'auto', 'sys', 2, 0, 'Sauvegarder les fichiers en incrémental dédupliqué', M, 'V1 · MUST · EX-SAU-01 — restic [à confirmer] ; volume ≈ 1× l’original après 3 jours sans changement.'],
      ['v1', 'choix', 'sys', 3, 0, ''],
      ['t6', 'auto', 'sys', 5, 0, 'Copier sur un second support local', M, 'V1 · MUST · EX-SAU-02 — 2 supports ; la copie hors site est dans copie-hors-site.'],
      ['t3', 'auto', 'sys', 4, 0, 'Chiffrer avec une clé hors du support sauvegardé', M, 'V1 · MUST · EX-SAU-06 — acme.json et configuration inclus ; clé sauvegardée ailleurs.'],
      ['t4', 'auto', 'sys', 6, 0, 'Restaurer en base temporaire et comparer un échantillon', M, 'V1 · MUST · EX-SAU-03 — verify automatique, échec visible.'],
      ['v', 'choix', 'sys', 7, 0, ''],
      ['f1', 'fin', 'sys', 8, 0, 'Sauvegarde valide'],
      ['t5', 'auto', 'sys', 8, 1, 'Alerter l’admin par e-mail', M, 'V1 · MUST · EX-SUP-04 — dump, restic ou verify échoué.'],
      ['f2', 'fin', 'admin', 9, 1, 'Échec connu de l’admin'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 'v1'], ['v1', 't3', 'Oui'], ['v1', 't5', 'Non'], ['t3', 't6'], ['t6', 't4'], ['t4', 'v'], ['v', 'f1', 'Oui'], ['v', 't5', 'Non'], ['t5', 'f2']],
  },

  // P9 : copie hors site
  {
    id: 'copie-hors-site',
    titre: 'Copier hors site vers merlin',
    resume: 'Copie restic provisoire, alerte après 14 jours (P9, solution provisoire).',
    voies: ['admin', 'sys'],
    questions: { v: 'Dernière copie de plus de 14 jours ?' },
    noeuds: [
      ['d', 'debut', 'admin', 0, 0, 'Quitter le domicile avec merlin'],
      ['t1', 'manuel', 'admin', 1, 0, 'Lancer la copie restic vers merlin via Tailscale', M, 'V1 · MUST · EX-SAU-07 — à la main, avant le départ ; remplacée par le Pi distant après le déménagement (EX-SAU-02, Q7, Q8).'],
      ['t2', 'auto', 'sys', 2, 0, 'Copier chiffré sur merlin', M, 'V1 · MUST · EX-SAU-02 — 3 copies, 2 supports, 1 hors site ; prérequis de la mise en production.'],
      ['t3', 'auto', 'sys', 3, 0, 'Enregistrer la date de dernière copie', M, 'V1 · MUST · EX-SAU-07.'],
      ['f1', 'fin', 'admin', 4, 0, 'Copie hors site à jour'],
      ['d2', 'debut', 'sys', 0, 1, 'Contrôle quotidien'],
      ['v', 'choix', 'sys', 1, 1, ''],
      ['t4', 'auto', 'sys', 2, 1, 'Alerter l’admin par e-mail', M, 'V1 · MUST · EX-SAU-07 — e-mail reçu après 15 jours.'],
      ['f2', 'fin', 'admin', 3, 1, 'Admin prévenu'],
      ['f3', 'fin', 'sys', 2, 2, 'Rien à signaler'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'f1'], ['d2', 'v'], ['v', 't4', 'Oui'], ['v', 'f3', 'Non'], ['t4', 'f2']],
  },

  // P9 : restauration
  {
    id: 'restauration',
    titre: 'Restaurer sur une machine vierge',
    resume: 'Restauration complète prouvée avant d’ouvrir Yugo à la famille (P9).',
    voies: ['admin', 'sys'],
    questions: { v: 'Sommes de contrôle identiques ?' },
    noeuds: [
      ['d', 'debut', 'admin', 0, 0, 'Panne, ou répétition sur machine vierge'],
      ['t1', 'manuel', 'admin', 1, 0, 'Installer Compose et récupérer la clé de chiffrement', M, 'V1 · MUST · EX-SAU-04 — manuel, journal daté ; la famille garde ses solutions actuelles tant que ce n’est pas validé (EX-SAU-05).'],
      ['t2', 'auto', 'sys', 2, 0, 'Restaurer la base puis les fichiers', M, 'V1 · MUST · EX-SAU-04 — restauration impossible sans la clé (voir EX-SAU-06).'],
      ['t3', 'auto', 'sys', 3, 0, 'Comparer les sommes de contrôle d’un échantillon', M, 'V1 · MUST · EX-SAU-04.'],
      ['v', 'choix', 'sys', 4, 0, ''],
      ['t4', 'manuel', 'admin', 5, 0, 'Consigner la restauration datée', M, 'V1 · MUST · EX-SAU-04.'],
      ['t5', 'manuel', 'admin', 5, 1, 'Chercher la cause, ne pas ouvrir à la famille', M, 'V1 · MUST · EX-SAU-05.'],
      ['f1', 'fin', 'admin', 6, 0, 'Restauration prouvée'],
      ['f2', 'fin', 'admin', 6, 1, 'Restauration à refaire'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'v'], ['v', 't4', 'Oui'], ['v', 't5', 'Non'], ['t4', 'f1'], ['t5', 'f2']],
  },

  // P10 : export
  {
    id: 'export-utilisateur',
    titre: 'Exporter ses propres données',
    resume: 'L’utilisateur télécharge un export complet de son compte (P10).',
    voies: ['user', 'sys'],
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Demander l’export de ses données'],
      ['t1', 'saisie', 'user', 1, 0, 'Lancer l’export complet depuis son compte', M, 'V1 · MUST · EX-EXP-01.'],
      ['t2', 'auto', 'sys', 2, 0, 'Assembler originaux et manifeste des métadonnées', M, 'V1 · MUST · EX-EXP-01 — archive en flux ; export restauré = mêmes SHA-256.'],
      ['t3', 'saisie', 'user', 3, 0, 'Télécharger l’archive', M, 'V1 · MUST · EX-EXP-01.'],
      ['f1', 'fin', 'user', 4, 0, 'Données entre ses mains'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'f1']],
  },

  // P10 : dump
  {
    id: 'dump-admin',
    titre: 'Produire et restaurer le dump d’un utilisateur',
    resume: 'L’admin produit et restaure sans jamais lire le contenu (P10, D18, D19).',
    voies: ['admin', 'sys', 'mail', 'user'],
    questions: { v: 'Qui télécharge ?' },
    noeuds: [
      ['d', 'debut', 'admin', 0, 0, 'Rendre ou sauvegarder les données d’une personne'],
      ['t1', 'saisie', 'admin', 1, 0, 'Demander le dump d’un seul utilisateur', M, 'V1 · MUST · EX-EXP-02 — l’API admin n’expose ni lien ni contenu.'],
      ['t2', 'auto', 'sys', 2, 0, 'Produire le dump à part, gardé 7 jours', M, 'V1 · MUST · EX-EXP-04 — jamais retiré au premier téléchargement ; purge à 7 jours.'],
      ['t3', 'auto', 'mail', 3, 0, 'Envoyer à l’e-mail du compte un lien de 7 jours', M, 'V1 · MUST · EX-EXP-02 — usage unique par tentative réussie ; téléchargement interrompu : le lien reste utilisable.'],
      ['v', 'choix', 'sys', 4, 0, ''],
      ['t4', 'saisie', 'user', 5, 0, 'Télécharger le dump', M, 'V1 · MUST · EX-EXP-02.'],
      ['t5', 'auto', 'sys', 5, 1, 'Refuser (403)', M, 'V1 · MUST · EX-EXP-02 — seul l’utilisateur concerné télécharge.'],
      ['f1', 'fin', 'user', 6, 0, 'Dump entre ses mains'],
      ['f2', 'fin', 'admin', 6, 1, 'Accès au dump refusé'],
      ['d2', 'debut', 'admin', 0, 2, 'Restituer les données d’une personne'],
      ['t6', 'saisie', 'admin', 1, 2, 'Restaurer le dump stocké sans l’ouvrir', M, 'V1 · MUST · EX-EXP-03 — atomique, journalisé ; SHA-256 déjà présents ignorés ; source : le dump gardé 7 jours, téléchargé ou non (EX-EXP-04).'],
      ['f3', 'fin', 'admin', 2, 2, 'Données restituées'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'v'], ['v', 't4', 'Utilisateur'], ['v', 't5', 'Admin'], ['t4', 'f1'], ['t5', 'f2'], ['d2', 't6'], ['t6', 'f3']],
  },

  // P11
  {
    id: 'supervision',
    titre: 'Superviser et alerter',
    resume: 'Santé, disque, sauvegardes, reprise des tâches (P11).',
    voies: ['sys', 'admin'],
    questions: { v: 'Disque au-delà de 85 % ou sauvegarde échouée ?' },
    noeuds: [
      ['d', 'debut', 'sys', 0, 0, 'Contrôle périodique'],
      ['t1', 'auto', 'sys', 1, 0, 'Mesurer disque, sauvegardes et file de tâches', M, 'V0 · MUST · EX-SUP-01 (route /health, base et stockage) ; V1 · MUST · EX-SUP-02 (limites de mémoire et de processeur par conteneur).'],
      ['v', 'choix', 'sys', 2, 0, ''],
      ['t2', 'auto', 'sys', 3, 0, 'Alerter l’admin par e-mail', M, 'V1 · MUST · EX-SUP-04 — disque > 85 %, sauvegarde ou verify échoué ; échec de sauvegarde : voir sauvegarde-quotidienne.'],
      ['t3', 'saisie', 'admin', 4, 0, 'Libérer de la place ou relancer', M, 'V1 · MUST · EX-SUP-04.'],
      ['f1', 'fin', 'admin', 5, 0, 'Situation traitée'],
      ['f2', 'fin', 'sys', 3, 1, 'Rien à signaler'],
      ['d2', 'debut', 'sys', 0, 2, 'Redémarrage'],
      ['t4', 'auto', 'sys', 1, 2, 'Reprendre les tâches non terminées sans doublon', M, 'V1 · MUST · EX-SUP-03 — état visible de l’admin (compte seulement, sans noms).'],
      ['f3', 'fin', 'sys', 2, 2, 'File à jour'],
    ],
    flux: [['d', 't1'], ['t1', 'v'], ['v', 't2', 'Oui'], ['v', 'f2', 'Non'], ['t2', 't3'], ['t3', 'f1'], ['d2', 't4'], ['t4', 'f3']],
  },

  // P12
  {
    id: 'mobile-envoi',
    titre: 'Envoyer depuis le téléphone',
    resume: 'PWA installée, envoi manuel reprenable, jamais de suppression (P12).',
    voies: ['user', 'sys'],
    questions: { v: 'Copie serveur vérifiée (SHA-256) ?' },
    noeuds: [
      ['d', 'debut', 'user', 0, 0, 'Installer Yugo sur son téléphone'],
      ['t1', 'saisie', 'user', 1, 0, 'Ajouter la PWA à l’écran d’accueil', M, 'V2 · MUST · EX-MOB-01 — manifeste, service worker, icônes ; iPhone et Android.'],
      ['t2', 'saisie', 'user', 2, 0, 'Choisir des photos dans la photothèque', M, 'V2 · MUST · EX-MOB-02 — sélecteur de fichiers ; V2 · SHOULD · EX-MOB-04 : essai précoce de l’envoi en arrière-plan et des originaux iCloud.'],
      ['t3', 'auto', 'sys', 3, 0, 'Envoyer par morceaux avec file visible', M, 'V2 · MUST · voir drive-reception (EX-DRI-03) ; reprise après retour au premier plan.'],
      ['v', 'choix', 'sys', 4, 0, ''],
      ['t4', 'saisie', 'user', 5, 0, 'Décider soi-même de garder ou supprimer l’original', M, 'V2 · MUST · EX-MOB-03 — Yugo ne supprime jamais sur le téléphone.'],
      ['t5', 'auto', 'sys', 5, 1, 'Reprendre l’envoi sans suggérer de supprimer', M, 'V2 · MUST · EX-MOB-03.'],
      ['f1', 'fin', 'user', 6, 0, 'Photos sauvegardées'],
      ['f2', 'fin', 'user', 6, 1, 'Envoi à terminer'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'v'], ['v', 't4', 'Oui'], ['v', 't5', 'Non'], ['t4', 'f1'], ['t5', 'f2']],
  },

  // P13
  {
    id: 'migration-nas',
    titre: 'Migrer vers le NAS',
    resume: 'Nouveau support, copie vérifiée, bascule sans perte (P13).',
    voies: ['admin', 'sys'],
    questions: { v: 'Tout est identique ?' },
    noeuds: [
      ['d', 'debut', 'admin', 0, 0, 'Le NAS arrive'],
      ['t1', 'saisie', 'admin', 1, 0, 'Déclarer le nouveau support avec son identifiant', M, 'V1 · MUST · EX-MIG-01 — chemins relatifs à un support (EX-TRA-06) ; V1 · SHOULD · EX-MIG-03 : répéter sur un jeu de test.'],
      ['t2', 'auto', 'sys', 2, 0, 'Copier les fichiers vers le nouveau support', M, 'V1 · MUST · EX-MIG-02.'],
      ['t3', 'auto', 'sys', 3, 0, 'Comparer les SHA-256 de chaque fichier', M, 'V1 · MUST · EX-MIG-02.'],
      ['v', 'choix', 'sys', 4, 0, ''],
      ['t4', 'saisie', 'admin', 5, 0, 'Basculer le support, garder l’ancien jusqu’à validation', M, 'V1 · MUST · EX-MIG-02.'],
      ['t5', 'auto', 'sys', 5, 1, 'Refuser la bascule, rien n’a changé', M, 'V1 · MUST · EX-MIG-02 — l’ancien support reste la référence.'],
      ['f1', 'fin', 'admin', 6, 0, 'Yugo sert le NAS'],
      ['f2', 'fin', 'admin', 6, 1, 'Bascule refusée'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 't3'], ['t3', 'v'], ['v', 't4', 'Oui'], ['v', 't5', 'Non'], ['t4', 'f1'], ['t5', 'f2']],
  },

  // Transverse : livraison bam
  {
    id: 'livraison',
    titre: 'Livrer une modification',
    resume: 'Pipeline bam : PR, CI, promotion par digest (contraintes transverses).',
    voies: ['dev', 'ci'],
    questions: { v: 'CI verte ?' },
    noeuds: [
      ['d', 'debut', 'dev', 0, 0, 'Une modification est prête'],
      ['t1', 'saisie', 'dev', 1, 0, 'Ouvrir une PR vers dev, sans push direct', M, 'V0 · MUST · EX-TRA-04 — ruleset actif. Exigences transverses suivies par les issues, sans étape propre : EX-TRA-01, 05, 06, 07, 13.'],
      ['t2', 'auto', 'ci', 2, 0, 'Lancer tests à 100 %, secrets, images, extensions', M, 'V0 · MUST · EX-TRA-14, EX-TRA-02, EX-TRA-03 — seuil de couverture bloquant ; aucun .env, aucune image Ankama.'],
      ['v', 'choix', 'ci', 3, 0, ''],
      ['t3', 'auto', 'ci', 4, 0, 'Construire l’image une fois et la déployer sur dev', M, 'V0 · MUST · EX-TRA-04 — route de santé exigée (EX-SUP-01).'],
      ['t4', 'auto', 'ci', 5, 0, 'Promouvoir par digest vers staging puis main', M, 'V0 · MUST · EX-TRA-04 — version vX.Y.Z sur main.'],
      ['f1', 'fin', 'dev', 6, 0, 'Version publiée'],
      ['f2', 'fin', 'dev', 4, 1, 'PR bloquée'],
    ],
    flux: [['d', 't1'], ['t1', 't2'], ['t2', 'v'], ['v', 't3', 'Oui'], ['v', 'f2', 'Non'], ['t3', 't4'], ['t4', 'f1']],
  },
]
