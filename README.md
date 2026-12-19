# Hôtel d’Europe · Kénitra

Site vitrine de l’hôtel en français, en anglais et en arabe. Chaque langue comporte dix pages avec leurs propres adresses. La page d’accueil française est index.html. Les pages détaillées de chaque chambre, du restaurant, du guide local et des réservations sont accessibles directement. La version arabe utilise une mise en page de droite à gauche.

## Utilisation

La version prête à servir se trouve dans `dist/`. Pour un aperçu hors ligne, ouvrir `dist/index.html` dans un navigateur récent. Pour les modifications, utiliser Node.js 20 ou plus récent. Aucune dépendance à installer.

```sh
node build.mjs
node --check dist/main.js
node verify.mjs
```

Le générateur `build.mjs` contient les textes, les coordonnées, les liens de navigation et le modèle HTML commun. Mettre à jour les trois traductions au même endroit puis relancer la génération. Les fichiers `dist/style.css` et `dist/main.js` sont les sources des styles et des interactions. Conserver le dossier `dist/assets/` pour les photographies et les polices locales.

## Hébergement

Sur Vercel, importer ce dépôt depuis sa racine. Le fichier `vercel.json` indique la commande de génération et le dossier de sortie. Sur un hébergement statique, transférer tout le contenu de `dist/` en conservant les sous-dossiers.

## Réservations

Les choix de dates et d’occupation sont conservés dans la session de l’onglet quand ce stockage est disponible. Le calendrier utilise la date locale de Kénitra. Le sélecteur vérifie les dates et prévoit un maximum de deux adultes par chambre. Les dates et le nombre d’adultes et de chambres sont transmis à la fiche de l’hôtel lors de l’ouverture de Booking.com. Cette plateforme affiche les disponibilités, les types de chambres et les conditions finales. La réception prend les demandes par téléphone, y compris pour les tables. Le site ne collecte aucune donnée de paiement.

## Contenu et crédits

Les photos de l’établissement et des plats sont les visuels fournis pour le projet. Le logotype transparent a été redessiné à partir de la photographie de l’enseigne. Les polices Cormorant Garamond, DM Sans et Noto sont accompagnées de leurs licences dans `dist/assets/`.

La fourchette de prix est indicative. Les durées de trajet dépendent du parcours et du trafic. Le lien de localisation recherche l’établissement par son nom et son avenue.
