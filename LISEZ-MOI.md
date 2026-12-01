# Youness Immobilier : mise en ligne et administration

## Contenu du dossier

- `index.html`, `app.js` : le site (français et arabe).
- `data/biens.json` : les biens affichés (appartements, villas, terrains).
- `data/projets.json` : les projets et résidences de Tamesna.
- `data/site.json` : téléphones, WhatsApp, Facebook, Instagram, bandeau défilant, prix.
- `media/` : photos et vidéos.
- `admin/` : le panneau d'administration (Decap CMS).

## 1. Mettre le site en ligne (gratuit)

1. Créer un compte sur https://github.com au nom de l'agence.
2. Créer un dépôt (repository) nommé `youness-immobilier` avec la branche `main`.
3. Envoyer tout le contenu de ce dossier dans le dépôt (bouton « Add file » → « Upload files »).
4. Créer un compte sur https://www.netlify.com avec ce même compte GitHub.
5. « Add new site » → « Import an existing project » → GitHub → choisir `youness-immobilier` → « Deploy ».
   Le site est en ligne sur une adresse du type `xxxx.netlify.app`.

## 2. Activer le panneau d'administration

Dans Netlify, sur le site :

1. Project configuration → Identity → « Enable Identity ».
2. Registration → « Invite only » (pour que personne d'autre ne puisse s'inscrire).
3. Services → Git Gateway → « Enable Git Gateway ».
4. Identity → « Invite users » → mettre l'e-mail du propriétaire.
5. Le propriétaire reçoit un e-mail, clique sur le lien et choisit son mot de passe.

Ensuite l'administration se trouve à l'adresse : `https://votre-site/admin/`

## 3. Ajouter un nouveau bien (pour le propriétaire)

1. Aller sur `https://votre-site/admin/` et se connecter.
2. Cliquer sur « Biens » → « Liste des biens » → « Ajouter bien ».
3. Remplir : référence, type, transaction, projet, titre, lieu, prix, détails.
4. Ajouter la photo principale, puis les autres photos et/ou la vidéo.
5. Cliquer sur « Publier ». Le site se met à jour tout seul en une ou deux minutes.

Pour cacher un bien vendu sans le supprimer : décocher « Afficher sur le site ».

Conseil vidéo : envoyer des vidéos courtes (moins de 20 Mo). Une vidéo trop lourde ralentit le site.

## 4. Nom de domaine

1. Acheter le nom (par exemple `younessimmobilier.ma` ou `.com`) chez un registraire.
2. Dans Netlify : Domain management → « Add a domain » → suivre les instructions (changer les DNS chez le registraire).
3. Le certificat HTTPS est activé automatiquement par Netlify.
