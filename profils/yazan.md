# Profil de Yazan — 1 an et demi

Toutes petites histoires, à regarder et à « dire » avec un adulte. Fichiers : `histoires/yazan/NN-slug.html`, planche `assets/enfants/yazan.svg` (déclarée par `assets/enfants/yazan.js`, à inclure après `livre.js`). Dans `lancerHistoire` : `enfant: 'yazan', prenom: 'Yazan', sous: 'Une petite histoire de Nono'`.

## Thèmes
Le quotidien (bain, repas, dodo, bisou, chaussures, habillage, se cacher / coucou, la balle, le doudou), les cris des animaux, les couleurs, les véhicules (voiture, camion, train, avion : vroum, tchou tchou), les parties du corps (le nez, les pieds…), les formes et les petits nombres (1, 2, 3). Thèmes voisins bienvenus : la pluie et les flaques, la promenade, le parc, la musique (tam-tam), les bulles.

## Règles d'âge
- **5 à 6 pages**, **UNE phrase très courte (3 à 6 mots)** par page.
- Beaucoup de **répétitions** d'une page à l'autre (« Coucou ! », « Où est… ? », « Encore ! ») et des **bruits à imiter** (Meuh, Vroum, Plouf, Miam).
- **Un seul grand personnage ou objet** au centre de chaque page (Nono peut être là en plus), fond simple, couleurs vives, gros mots écrits dans l'image (`titre(...)` en grand, 60 à 80 px).
- Jamais de peur, jamais de méchant, pas de vrai problème : juste une petite découverte joyeuse. La fin est douce (câlin, bisou, dodo).
- Sur la couverture et la fin : Nono bien visible.

## Personnages (planche `assets/enfants/yazan.svg`)
- **Nono** (`nono`, `nonorit` bras en l'air et rire, `nonocache` cache ses yeux pour jouer à coucou, `nonodort` assis qui dort) : le petit ourson brun clair, tout rond, curieux et câlin. ViewBox 200×200, ratio 1.
- Décor : `lit` (lit en bois, couette bleue à pois) + `nonolit` (tête de Nono endormi à superposer exactement sur `lit`, même position et même largeur), `grosbuisson` (buisson fleuri pour jouer à coucou).
- Le bain : `baignoire` (baignoire blanche à pieds jaunes) + `nonobain` (Nono dans la mousse, à superposer exactement sur `baignoire`, même position et même largeur ; ratio 240/300) + `moussetete` (mousse sur la tête, calque de même viewBox), `canardbain` (petit canard de bain jaune), `nonoserviette` (Nono tout propre dans sa serviette bleue, ratio 1).
- Le repas : `chaisehaute` (chaise haute en bois, ratio 320/240) + `nonochaise` (Nono assis avec son bavoir, bouche ouverte « Aaah », pattes sur la tablette jaune ; à superposer exactement sur `chaisehaute`, même position et même largeur) ou `nonomiam` (même chose, yeux plissés de plaisir, il mâche), `banane` (ratio 110/160), `yaourt` (bol bleu à pois et sa cuillère, ratio 130/160). Sur `personnages.svg` : `pomme`, `fraise`, `mandarine`, `table` (petite table à nappe vichy).
- Les véhicules : `voiture` (petite voiture rouge, ratio 150/240), `camion` (camion bleu et jaune, ratio 190/300), `train` (locomotive rouge et verte + wagon orange plein de balles, ratio 210/340), `avion` (avion blanc à queue rouge, ratio 150/280). Tous tournés vers la droite, roues posées en bas du viewBox.
- La musique : `coffre` (coffre à jouets vert ouvert, ratio 200/240), `tambour` (tambour rouge et ses baguettes, ratio 170/200), `maracas` (deux maracas, orange et verte, ratio 1), `trompette` (trompette jouet jaune à boutons, ratio 140/240), `xylophone` (xylophone arc-en-ciel et son maillet, ratio 170/260). Sur `personnages.svg` : `note` (note de musique).
- La pluie : `nuagepluie` (petit nuage blanc souriant avec ses gouttes, ratio 200/260), `bottes` (paire de bottes de pluie jaunes à pois, ratio 170/220), `bottesnono` (bottes jaunes aux pieds de Nono : calque à superposer exactement sur `nono` ou `nonorit`, même position et même largeur, ratio 1). Sur `personnages.svg` : `parapluie`, `flaque`, `eclabousse`, `escargot`, `arcenciel`, `nuage`, `soleil`.
- L’hiver : `bonnet` (bonnet rouge à pompon, ratio 160/200), `echarpe` (écharpe rayée rouge et crème, ratio 160/240), `moufles` (paire de moufles rouges à cœur, ratio 170/220) ; calques à superposer exactement sur Nono (même position et même largeur, ratio 1) : `bonnetnono` et `echarpenono` (sur `nono` ou `nonorit`), `mouflesnono` (sur `nono`), `mouflesrit` (sur `nonorit`). Sur `personnages.svg` : `bonhommeneige`, `flocon`.
- Les balles : `ballerouge` (rouge à bande crème), `ballebleue` (bleue à bande jaune), `ballejaune` (jaune à bande orange), ratio 1, sans ombre (ajouter une petite ellipse d’ombre sur l’herbe) ; `panierballes` (panier en osier plein de balles, ratio 200/260).
- Le papillon et les parties du corps : `nonooh` (Nono, sourcils levés, bouche en « oh », regarde vers le bas à droite : son nez ou son pied ; ratio 1), `nonobisou` (Nono, yeux fermés, fait un bisou, une patte devant la bouche et l’autre qui fait au revoir ; ratio 1), `papillondort` (le papillon rose et jaune, yeux fermés, ratio 100/120). Sur `personnages.svg` : `papillon` (rose et jaune), `papillonbleu`, `fleur`, `coeur`.
- Le doudou : `doudoulapin` (petit lapin en peluche bleu ciel, ventre crème avec un cœur, une oreille tombante, ratio 180/140), `nonocalin` (Nono, yeux plissés de bonheur, qui serre doudou dans ses bras, ratio 1). Sur `personnages.svg` : `oreiller` (pour cacher doudou derrière, seules ses oreilles dépassent), `table`.
- Les cubes : `cubecoeur` (rouge à cœur), `cubeetoile` (bleu à étoile), `cuberond` (vert à rond orange), ratio 1, cubes tout doux en tissu qui s’empilent (décalage de 92/130 de la largeur vers le haut, du bas vers le haut ; voir `tour()` dans l’histoire n°11), `toitcube` (toit jaune en triangle, ratio 110/130, à poser sur la tour… ou sur la tête de Nono) ; `nonotend` (Nono, les deux pattes tendues vers la droite, ratio 1), `nonohaut` (Nono, une patte levée, regarde en haut, bouche en « oh », ratio 1).
- Amis de la ferme (planche `personnages.svg`, utilisables tels quels) : la vache `marguerite`, le cochon `caramel`, le canard `coincoin`, la poule `poupou`, le mouton `mouton`…

## Histoires déjà racontées
- n°1 « Coucou Nono ! » : Nono joue à coucou ; la vache, le cochon, le canard et la poule sortent du buisson.
- n°2 « Plouf ! Le bain de Nono » : le bain, plouf, les bulles, le petit canard de bain, frotte frotte, tout propre dans la serviette.
- n°3 « Miam miam, Nono ! » : Nono a faim dans sa chaise haute ; une pomme (croc croc), une banane, une fraise (miam miam), le yaourt (slurp), tout plein et un gros bisou.
- n°4 « Vroum vroum, Nono ! » : derrière la barrière du jardin, Nono voit passer une voiture (vroum), un camion (pouet), un petit train (tchou tchou), un avion (vrrr) ; au revoir, coucou ! puis bonne nuit avec sa petite voiture.
- n°5 « Boum boum, Nono ! » : Nono ouvre sa boîte à jouets ; le tambour (boum boum), les maracas (tchik tchik), la trompette (tut tut), le xylophone (ding ding) ; Nono danse, encore ! puis bonne nuit avec son tambour.
- n°6 « Ploc ploc, Nono ! » : il pleut (ploc ploc, le petit nuage souriant) ; les bottes (hop hop), le parapluie (pouf), la flaque (splash), coucou l’escargot, oh ! l’arc-en-ciel ; puis bonne nuit, les bottes au pied du lit.
- n°7 « Brrr, Nono ! » : oh, la neige ! brrr… Nono s’habille : le bonnet (hop), l’écharpe (hop), les moufles (hop) ; pouf dans la neige, coucou le bonhomme de neige ; puis bonne nuit, le bonnet et les moufles au pied du lit.
- n°8 « Boing, Nono ! » : au jardin, Nono trouve une balle rouge (boing boing), une balle bleue (roule roule), une balle jaune (hop) ; un, deux, trois balles, encore ! puis bonne nuit, le panier de balles au pied du lit.
- n°9 « Où est doudou, Nono ? » : Nono cherche son doudou lapin dans sa chambre ; dans le coffre ? non ! dans le panier ? non ! sous la table ? non ! oh, deux oreilles derrière l’oreiller… coucou doudou, câlin ! puis bonne nuit, doudou sur le lit.
- n°10 « Coucou, papillon ! » : au jardin, un papillon se pose sur Nono : hop, sur le nez ! sur l’oreille ! sur le ventre (guili guili) ! sur le pied ! au revoir, papillon, bisou ! puis bonne nuit, le papillon dort sur sa fleur.
- n°11 « Patatras, Nono ! » : dans sa chambre, Nono empile ses cubes tout doux : un, deux (hop), trois (hop), la grande tour avec son toit (oooh) ; patatras, le toit tombe sur sa tête comme un chapeau, ha ha ha ! encore ! puis bonne nuit, la tour au pied du lit.
