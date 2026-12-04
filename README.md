# Les histoires du soir

Site statique (Vercel, projet `poupou-la-poule`, équipe `bcherradi-4474s-projects`), republié à chaque push sur `main`.
**Une bande dessinée illustrée par jour et par enfant**, en français, adaptée à l'âge et aux goûts de chacun.

| Enfant | Âge | Héros / univers | Profil (règles détaillées) |
|---|---|---|---|
| Chadia | 5 ans | Poupou la poule (bêtises drôles), licornes, sirènes, princesses | `profils/chadia.md` |
| Bahia | 2 ans et demi | Mimi la petite chatte et ses amis les animaux, personnages « dessin animé » originaux | `profils/bahia.md` |
| Axel | 2 ans | Loulou le petit loup, voitures, requin, baleine — début triste, fin heureuse, un peu de darija | `profils/axel.md` |
| Neil | 6 ans | Pablo le phoque footballeur, foot, banquise | `profils/neil.md` |
| Lina | 9 ans | Mila la lapine dessinatrice, crayons magiques, lapins | `profils/lina.md` |
| Yazan | 1 an et demi | Nono le petit ourson, toutes petites histoires | `profils/yazan.md` |

**Avant d'écrire une histoire, lire ce README ET le profil de l'enfant** (le profil a la priorité pour l'âge, la longueur, les personnages et les thèmes).
On ne se limite pas aux thèmes cités : on peut ajouter des thèmes voisins qui plairont à l'enfant (voir le profil).

## Fichiers
- `index.html` — l'accueil : un coin par enfant (`/?enfant=axel` = la bibliothèque d'Axel). Lit `enfants.json` et `histoires.json` ; ne pas le modifier pour ajouter une histoire.
- `enfants.json` — les enfants : `id, prenom, age, titre, description, couleur, accent, heros (id du dessin), planche (fichier SVG du héros)`.
- `histoires.json` — toutes les histoires. Champs : `enfant (id), numero (numérotation propre à chaque enfant), titre, resume, date (AAAA-MM-JJ), fichier, couleur (fond de vignette), objet (id d'un dessin sur la vignette), planche (fichier SVG de l'enfant, optionnel), planche_objet (si l'objet vient d'une autre planche), nuit / neige / mer (true pour le sol de la vignette, optionnel)`.
- Fichiers des histoires : Chadia → `histoires/NN-slug.html` (suite de la série Poupou, n°39, 40…) ; autres enfants → `histoires/<enfant>/NN-slug.html` (NN sur 2 chiffres, numérotation propre à l'enfant).
- Planches de dessins : `assets/personnages.svg` (la ferme de Poupou : utilisable par TOUS les enfants) et une planche par enfant `assets/enfants/<enfant>.svg` déclarée par `assets/enfants/<enfant>.js`.
  On peut AJOUTER des symboles à une planche (et leur ratio hauteur/largeur dans le `.js` de l'enfant, ou dans `RATIO` de `assets/livre.js` pour `personnages.svg`), jamais modifier ni retirer ceux qui existent.
- `assets/livre.js` — moteur du livre (ne pas casser l'API ci-dessous). `assets/style.css`, `assets/favicon.svg`.

## Style des dessins (commun à tous)
Dessins vectoriels SVG faits main, mignons, style livre d'enfant : contours bruns arrondis (`stroke-linejoin="round"`, `stroke-linecap="round"`), couleurs douces et vives, joues roses, grands yeux ronds avec un reflet blanc. Tous les personnages regardent vers la droite (`{flip:true}` les retourne). Chaque symbole a son propre `viewBox`, sans débordement (un symbole est rogné à son viewBox). Pour une expression (triste, surpris, rit…) ou un accessoire, créer une variante ou un calque superposable de même viewBox.
**Jamais de personnage existant de dessin animé, de film ou de marque** (droits d'auteur) : uniquement des personnages originaux, « dans l'esprit » de ce que l'enfant aime.

## API de dessin (scène 800×560, sol vers y≈380)
- `decor(moment, derriere)` — moment : `'jour' | 'coucher' | 'nuit' | 'pluie'` ; `derriere` = SVG dessiné derrière les collines (soleil couchant, lune basse).
- `u(id, x, y, largeur, {flip, rot, op})` — place un dessin (hauteur calculée automatiquement, voir RATIO dans livre.js ; tout nouveau symbole doit y être ajouté).
- `vent(x, y, echelle)`, `confettis(n)`, `bulle(x, y, 'Texte', largeur)` ; on peut aussi concaténer du SVG brut.
- `lancerHistoire({numero, titre, morale, couverture: () => svg, fin: () => svg (optionnel, sinon coucher de soleil), pages: [{scene: () => svg, texte: "..."}]})`.

- `ajouterPlanche('/assets/enfants/axel.svg', {loulou: 1.1, voiture: 0.6})` — déclare les dessins d'une planche d'enfant ; à appeler (via le script `assets/enfants/<enfant>.js`) avant de dessiner. `u()` sait alors où trouver chaque dessin.
- Dans `lancerHistoire`, ajouter pour les nouveaux enfants : `enfant: 'axel', prenom: 'Axel', sous: 'Une histoire de Loulou le petit loup'` (le bouton maison et la fin renvoient vers la bibliothèque de l'enfant).

## Structure d'une page d'histoire
Copier la structure de la dernière histoire **du même enfant** (sinon `histoires/38-le-pot-de-colle.html`) : `<script src="/assets/livre.js">`, puis pour un enfant autre que Chadia `<script src="/assets/enfants/<enfant>.js">`, puis le script de l'histoire (petites fonctions utilitaires `titre`, `bulle`… puis `lancerHistoire({…})`), une couverture, une scène dessinée par page, une fin.

## Règles communes
- Toujours bienveillant : personne n'est méchant ni puni durement, jamais de vraie peur ni de violence ; rien de dangereux à imiter (feu, électricité, médicaments, se cacher d'un adulte, grimper très haut, aller seul près de l'eau, traverser la route seul…).
- Français simple et correct, apostrophes typographiques (’), dialogues entre « », mots importants en `<b>`.
- Ne pas répéter une intrigue déjà racontée pour le même enfant (lire `histoires.json` et les deux dernières histoires de l'enfant).
- Les dessins montrent ce que dit le texte, avec des expressions claires. Vérifier le rendu de chaque page (capture Playwright) : personnages qui ne se chevauchent pas mal, ne sortent pas du cadre, ne flottent pas dans le ciel ; aucune erreur console.
