# Profil de Bahia — 2 ans et demi

Elle aime : les **animaux** et les **personnages de dessins animés**. On n’utilise JAMAIS de personnage existant (dessin animé, film, marque) : uniquement des personnages **originaux** dans cet esprit (grosses têtes, grands yeux, couleurs vives, un détail distinctif).
Thèmes voisins bienvenus : comptines et refrains, couleurs, formes, compter jusqu’à 3 ou 5, bébés animaux, la ferme (amis de Poupou dans `assets/personnages.svg`), la jungle, la mer, le bain, le dodo et la sieste, les câlins, l’anniversaire, la pluie et les flaques, le goûter, la musique, cache-cache.

## Longueur et ton
- **6 à 8 pages**, **1 à 2 phrases très courtes** par page (mots simples, présent, « Mimi », pas de pronoms ambigus).
- Répétitions et refrains (« Bobo, tu as vu… ? » « Ouaf ! Non ! »), bruits d’animaux, onomatopées douces (hop, plouf, miaou, ron ron).
- Une petite émotion simple (triste, surprise, impatiente) **résolue tendrement**, une pointe d’humour visuel que l’enfant peut repérer (ex. le doudou caché sur la tête). Jamais de peur, jamais de méchant.
- **Un grand personnage bien lisible par page**, peu d’éléments, fond simple. Texte écrit en grand dans la scène seulement pour 1 à 3 mots.
- Finir sur un câlin, un rire ou un dodo.

## Fichiers
- Histoires : `histoires/bahia/NN-slug.html`, `<script src="/assets/enfants/bahia.js">` après `livre.js`, dans `lancerHistoire` : `enfant: 'bahia', prenom: 'Bahia', sous: 'Une histoire de Mimi la petite chatte'`.
- Planche : `assets/enfants/bahia.svg` (ratios dans `assets/enfants/bahia.js`). Astuce : une fonction `mimi(id, x, sol, largeur, {doudou, flip})` pose Mimi sur le sol (voir l’histoire n°1).

## Personnages (planche de Bahia)
- **Mimi** la petite chatte (héroïne) — crème à taches orange, nœud rose sur l’oreille, grands yeux ; curieuse, câline, fait « miaou » et « ron ron ». Symboles : `mimi` (sourit), `mimitriste` (larme), `mimirit` (yeux fermés, bouche ouverte), `mimidort` (endormie), `mimisurprise` (bouche en O). viewBox 200×200.
- **Doudou** — le petit lapin en peluche bleu de Mimi, cœur rose sur le ventre. Symbole `doudou` (100×120).
- **Bobo** le petit chien — beige à oreilles marron tombantes, collier bleu à médaille jaune ; joyeux, fait « ouaf ! ». Symboles : `bobo`, `boborit` (200×180).
- Objets : `couffin` (panier-lit de Mimi, 220×110), `couverture` (couverture jaune à pois roses, 200×90).
- Calques d’hiver (même viewBox que Mimi/Bobo, à superposer) : `mimiecharpe` (écharpe rouge à rayures), `mimineige` (Mimi saupoudrée de neige), `boboneige` (Bobo caché sous un tas de neige, 200×180). Petits objets : `goutte` (goutte d’eau, 60×80), `pattes` (trace de patte dans la neige, 60×40).
- Musique : `tambour` (petit tambour rouge à zigzags jaunes, 120×100), `baguettes` (deux baguettes qui tapent, à poser au-dessus du tambour, 120×60), calque `mimichut` (patte de Mimi devant la bouche : « chut ! », 200×200, à superposer à `mimi`).
- Bain : `baignoire` (baignoire rose à pieds jaunes avec mousse, à poser DEVANT les personnages, 300×170), `canardbain` (petit canard de bain jaune, 100×90), calques `mimiboue` (taches de boue), `mimimousse` (chapeau de mousse), `mimiserviette` (Mimi emmitouflée dans une serviette rose à capuche), 200×200, et `bobomousse` (barbe et chapeau de mousse, 200×180).
- Noël : `sapinpot` (petit sapin dans un pot rouge, sans décoration, 200×300) et ses calques de même viewBox `sapinboule1` (boule rouge), `sapinboule2` (boule bleue), `sapinboule3` (boule jaune), `sapinlaine` (guirlande de laine rose) ; boules seules `boulerouge`, `boulebleue`, `boulejaune` (60×80) ; calque `mimilaine` (Mimi emmêlée dans la laine rose, 200×200).
- Anniversaire : `cadeau` (grande boîte bleue à pois, ruban jaune, 200×200), `cadeauqueue` (la même avec la queue de Mimi qui dépasse), `cadeauouvert` (devant de la boîte ouverte, à poser DEVANT Mimi qui en sort, 200×140), `couverclecadeau` (couvercle avec son nœud, 200×100) ; calques chapeaux de fête `mimichapeau` (200×200) et `bobochapeau` (200×180), `bobocreme` (crème et fraise sur le nez de Bobo, 200×180) ; `bobodort` (Bobo endormi, 200×180).
- **Piou** le petit poussin — tout jaune, houppette sur la tête, bec orange ; fait « piou piou ». Symboles : `piou`, `pioutriste` (larme), `pioudort` (120×120).
- **Maman Cocotte** la poule rousse — maman de Piou, crête rouge ; fait « cot cot cot ». Symboles : `cocotte`, `cocottedort` (200×200).
- Pluie : `grandparapluie` (grand parapluie rouge à pois blancs, manche jaune, 300×350 ; à poser DERRIÈRE Mimi), calque `mimipatte` (patte de Mimi levée qui tient le manche, 200×200, à poser par-dessus Mimi), `pluiegouttes` (gouttes de pluie sur tout le ciel, 800×400), `nuagegris` (nuage de pluie, 200×110). Astuce : voir la fonction `mimi(…, { parapluie: k })` de l’histoire n°8.
- Cuisine et biscuits : `biscuitetoile`, `biscuitcoeur`, `biscuitlune` (pâte crue) et `biscuitetoiledore`, `biscuitcoeurdore`, `biscuitlunedore` (cuits, 80×80), `rouleau` (rouleau à pâtisserie, 240×60), `patebiscuit` (pâte étalée, 260×70), `plaque` (plaque du four, 320×50), `tablebasse` (petite table basse en bois, 340×100), `fourcuisine` (four de cuisine vert d’eau, porte fermée avec biscuits qui dorent, 220×260), `nuagefarine` (nuage de farine « pouf », 220×150) ; calques `bobofarine` (Bobo plein de farine, 200×180), `mimifarine` (farine sur le nez de Mimi, 200×200), `mimiqueueetoile` (étoile de pâte collée au bout de la queue de Mimi, 200×200). Astuce : voir `cuisine()`, `table()` et `plaque()` de l’histoire n°9.
- Amis de la ferme utilisables (planche `personnages.svg`) : Coin-Coin, Marguerite la vache, Caramel le cochon, Flocon le mouton, Pic-Pic le hérisson, Lili l’escargote, lapin, souris…

## Histoires
1. Mimi et le doudou caché — Mimi cherche son doudou partout… il est sur sa tête !
2. Mimi et la neige — le flocon fond dans la patte de Mimi, un tas de neige bouge (c’est Bobo !), bonhomme de neige à 3 boules.
3. Mimi et le petit tambour — boum boum avec Bobo (grelot sur la queue), Coin-Coin et Marguerite, on compte 4 amis ; trop de bruit réveille Pic-Pic le hérisson, « chut », petite berceuse pom pom, tout le monde s’endort.
4. Mimi et le bain qui mousse — Mimi toute sale après la flaque de boue ne veut pas d’eau ; Bobo saute dans le bain (plouf), une bulle sur le nez (pop), on compte 3 bulles, barbe de mousse et canard sur la tête, câlin dans la serviette rose.
5. Mimi et le petit sapin — Marguerite apporte un petit sapin, on compte 3 boules (rouge, bleue, jaune), la pelote roule et Mimi s’emmêle (Bobo rit), la laine devient guirlande ; il manque l’étoile… une grosse étoile brille dans la fenêtre, câlin et dodo.
6. Mimi et le cadeau de Bobo — anniversaire de Bobo dans le jardin : Coin-Coin apporte 3 ballons, Marguerite un gâteau aux fraises ; Mimi n’a pas de cadeau (triste), elle se cache dans une grande boîte (« chut »), sa queue dépasse, « Surprise ! », crème sur le nez de Bobo, dodo tous les deux.
7. Mimi et le petit poussin — Piou le poussin a perdu sa maman ; il monte sur la tête de Mimi, on demande à Bobo (« Ouaf ! Non ! »), Coin-Coin, Marguerite ; « cot cot cot » derrière le buisson : c’est Maman Cocotte, câlin, « Merci, Mimi ! », dodo.
8. Mimi et le grand parapluie — il pleut, Mimi ouvre son grand parapluie rouge ; Bobo tout mouillé vient au sec, puis Piou (sur la tête de Bobo), on compte 3 amis ; Coin-Coin dit « Coin coin ! Non merci ! » (il adore la pluie) ; le soleil revient avec un arc-en-ciel, splash tous dans la flaque, Mimi mouillée dans la serviette rose, câlin, dodo « plic ploc ».
9. Mimi et les petits biscuits — il neige, on fait des biscuits avec Marguerite dans la cuisine : pouf, Bobo tout blanc de farine ; roule la pâte, un cœur, une lune… où est l’étoile ? collée sur la queue de Mimi (Bobo l’a vue) ; 1, 2, 3 sur la plaque, Marguerite met au four (chaud, pas touche), tic tac ; ding, biscuits dorés, un pour chacun, câlin, dodo.
