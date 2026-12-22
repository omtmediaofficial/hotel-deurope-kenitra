# Hôtel D’Europe · Kénitra

Site de l’hôtel en français, en anglais et en arabe. Chaque langue comporte onze pages avec leurs propres adresses. La page d’accueil française est index.html. Les pages détaillées de chaque chambre, du restaurant, du guide local et des réservations sont accessibles directement. La version arabe utilise une mise en page de droite à gauche.

## Utilisation

La version prête à servir se trouve dans `dist/`. Pour un aperçu local, exécuter `python3 -m http.server 8080 --directory dist` puis ouvrir `http://localhost:8080/`. Les modules JavaScript nécessitent un serveur HTTP. Pour les modifications, utiliser Node.js 20 ou plus récent. Aucune dépendance à installer.

```sh
node build.mjs
node --check dist/main.js
node verify.mjs
```

Le générateur `build.mjs` contient les textes, les coordonnées, les liens de navigation et le modèle HTML commun. Mettre à jour les trois traductions au même endroit puis relancer la génération. Les fichiers `dist/style.css` et `dist/main.js` sont les sources des styles et des interactions. Conserver le dossier `dist/assets/` pour les photographies et les polices locales.

## Direction visuelle et interactions

L’accueil s’ouvre sur quatre photos en plein écran. Le visuel horizontal `avenue-soir.webp` est une adaptation par IA des vues de la façade, élargie et éclairée au crépuscule. Le portrait fourni `facade-diouri.webp` ouvre le diaporama en format vertical et reste disponible dans la galerie. Le cachet de l’hôtel reprend les balcons et les deux étoiles de la façade.

Les flèches, le balayage et les touches gauche et droite permettent de changer de photo. Une intervention manuelle suspend le défilement automatique. Avec la préférence de réduction des animations, le diaporama attend une action du visiteur. La sélection de chambre sur l’accueil affiche sa photo et son lien de détail.

## Hébergement

Sur Vercel, importer ce dépôt depuis sa racine. Le fichier `vercel.json` indique la commande de génération et le dossier de sortie. Sur un hébergement statique, transférer tout le contenu de `dist/` en conservant les sous-dossiers.

## Réservations en mode démo

Les formulaires de séjour (`reservation.html`) et de restaurant (`table.html`) fonctionnent sur le site, sans envoi à un tiers. Le bouton d’exemple permet de tester le parcours avec des coordonnées fictives. Le navigateur ne conserve dans l’onglet que les dates, l’occupation et le dernier récapitulatif anonyme de chaque type de simulation. Les références DEMO sont fictives. Aucune disponibilité n’est bloquée, aucun paiement n’est prélevé et la réception ne reçoit rien.

Dans `dist/stay.mjs`, les montants sont en centimes de dirham. Les tarifs indicatifs de 554 MAD en double et de 609 MAD en twin s’appliquent par chambre et par nuit. La taxe estimée est de 13,20 MAD par adulte et par nuit. Le calendrier utilise le fuseau de Kénitra. Un séjour peut comprendre plusieurs chambres du même type, à raison de deux adultes maximum par chambre. Les horaires du restaurant sont des souhaits à confirmer.

Avant mise en service, valider les tarifs, taxes et horaires avec l’hôtel. Remplacer la simulation de `dist/requests.mjs` par un envoi sécurisé à un service de réception privé. Côté serveur, contrôler les données, recalculer les montants, enregistrer chaque demande une seule fois et transmettre sa référence uniquement après enregistrement. Garder le statut en attente jusqu’à confirmation de l’équipe. Mettre à jour les indications de démonstration, les informations de confidentialité et les tests dans les trois langues.

## Contenu et crédits

Les 29 photos de la galerie proviennent des visuels fournis pour le projet. Le décor de la photo du petit-déjeuner a été recréé à partir de la terrasse de l’hôtel. Les nouvelles photos ont une version de 720 pixels pour les petits écrans. Les réglages de couleur et de luminosité se trouvent dans la feuille de style. Pour modifier le diaporama, la galerie ou le sélecteur de plats, éditer les listes `groups`, `photoOrder` et `moroccan` dans `build.mjs`.

Le logotype transparent a été redessiné à partir de la photographie de l’enseigne. Les polices Cormorant Garamond, DM Sans et Noto sont accompagnées de leurs licences dans `dist/assets/`.

Les durées de trajet dépendent du parcours et du trafic. Le lien de localisation recherche l’établissement par son nom et son avenue.
