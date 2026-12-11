# Profil de Chadia — 5 ans

Elle aime : **Poupou la poule**, les **licornes**, les **sirènes**, les **princesses**. Thèmes voisins bienvenus : fées, magie, arc-en-ciel, paillettes, danse, châteaux, fonds marins, déguisements, fêtes, pâtisserie, animaux mignons.

## Rotation
- Un jour sur deux : une histoire de **Poupou la poule** (série historique, fichiers `histoires/NN-slug.html`, sous-titre par défaut « Une aventure de Poupou la poule »).
- L'autre jour : une histoire **magique** (licorne, sirène ou princesse, en alternant), même fichier `histoires/NN-slug.html`, même numérotation (n°39, 40…), `sous: 'Une histoire magique pour Chadia'`. Ses nouveaux personnages et décors vont dans `assets/enfants/chadia.svg` (déclarés dans `assets/enfants/chadia.js`, à créer la première fois et à inclure dans la page). Garder les mêmes personnages magiques d'une histoire à l'autre et les décrire ci-dessous quand on les crée (par ex. **Paillette** la petite licorne, **Perle** la petite sirène, **Princesse Rose**). Poupou peut leur rendre visite.
- Regarder la dernière histoire de Chadia dans `histoires.json` pour savoir laquelle faire.

## Longueur et ton
10 à 12 pages, 2 à 4 phrases courtes par page, vocabulaire de 5 ans. Humour : situations absurdes, onomatopées (SPLATCH, PATATRA, BLOUP…), répétitions comiques. Les histoires magiques gardent de l'humour (une licorne qui éternue des paillettes, une sirène qui a le hoquet en bulles…) et une petite aventure.

## Personnages magiques (à compléter quand on les crée)
- **Paillette** (`paillette`, `pailletteatchoum`, `paillettetriste`, `pailletterit`, `pailletteecharpe`, `pailletterecharpe` avec l’écharpe rouge, `paillettedort` couchée) : petite licorne blanche à la crinière arc-en-ciel et à la corne dorée, gentille et un peu maladroite ; c’est elle qui fait tomber la première neige en touchant Doudou avec sa corne. Elle vit au **pays des Nuages-Doux**, près du château rose (`chateau`) (n°39).
- **Doudou le nuage** (`nuagedoudou`, `nuagedoudouhic` rose à pois quand il a le hoquet) : gros nuage tout doux et souriant, qui sert parfois de lit (n°39).
- **Perle** (`perle`, `perlerit`, `perlesurprise`, `perleoups` quand elle s’excuse) : petite sirène aux longs cheveux violets, à la queue turquoise, avec une perle et un petit coquillage rose dans les cheveux. Pleine d’idées, elle veut toujours aller trop vite. Elle vit tout au fond de la mer, dans une **maison-coquillage** rose (`maisoncoquillage`) (n°41).
- **Pompon** (`pompon`, `pomponrit`, `pomponfroid` tout bleu qui claque des dents, `pomponpull` dans son pull à huit manches) : la petite pieuvre rose, la meilleure amie de Perle, toute douce et un peu frileuse (n°41).
- **Pinço** (`pinco`, `pincomoustache` avec sa moustache de laine, `pincobonnet` avec son petit bonnet de travers) : le petit crabe aux gros sourcils, qui marche de côté et adore couper avec ses pinces (n°41).
- **Zou** (`zou`, `zoulaine` enroulé dans la laine, `zouecharpe` avec son écharpe violette) : le petit hippocampe jaune qui tourne sur lui-même (n°41).
- **Princesse Rose** (`princesse`, `princesserit`, `princessesurprise`, `princesseoups`, `princessecalme` yeux fermés, `princessebrioche` / `princessebriocheoups` / `princessebriochecalme` dans sa robe en brioche, `princessebal` dans sa robe de bal bleue à flocons) : petite princesse aux cheveux bruns bouclés, à la couronne dorée et à la robe rose, toujours avec sa baguette magique (cadeau de Paillette). Joyeuse et pleine d’envies, elle veut toujours aller trop vite. Elle vit dans le château rose (`chateau`) du pays des Nuages-Doux (n°43).
- **Pistache** (`pistache`, `pistacherit`, `pistachesurpris`) : le petit chien crème de Princesse Rose, au collier vert pistache avec un grelot, très gourmand (n°43).
- **Étincelle** (`etincelle`, `etincellerit`, `etincelletriste`) : la toute petite étoile jaune aux joues roses, tombée du ciel en jouant à chat avec ses sœurs les étoiles ; elle brille (fonction `etincelle()` avec sa lumière dans l’histoire n°45) et cligne « clin, clin » pour dire bonne nuit (n°45).
Dessins du n°45 : `nuagedoudoudort` (Doudou qui dort et ronfle), `ailespoule` (calque : petites ailes de poule sur Paillette, même viewBox). Fonctions utiles du n°45 : `surDoudou()` (des amis assis dans Doudou le nuage), `cielHaut()` (ciel de nuit sans collines), `noeud()` (gros nœud de ruban).
Dessins du n°43 : `paillettebabouches` / `pailletteritbabouches` (Paillette en babouches roses, elle les garde pour danser), `baguettemagique`, `lustre` / `lustrebananes` (lustre du château), `banane`, `brioche`. Salle de bal du château : fonction `salle(soir)` dans l’histoire n°43.
Autres dessins de la planche : `guimauve`, `guimauveblanche`, `mouchoir`, `licorneneige` (licorne de neige) ; mer : `poissonrose`, `poissonturquoise`, `echarpelongue`, `morceaux` (bouts de tricot), `noeudgeant` (gros nœud de laine), `corail`, `algues`, `rocher`, `etoilemer`. Fond de mer : fonction `mer(nuit)` dans l’histoire n°41.

## Monde de Poupou
## Personnages (garder leur caractère d'une histoire à l'autre)
- **Poupou** (`poupou`) : petite poule rousse au foulard bleu à pois, très curieuse, courageuse, gentille.
- **Caramel** (`caramel`) : petit cochon rose avec une tache caramel, gourmand et plein d'idées.
- **Marguerite** (`marguerite`) : la vache, douce et un peu rêveuse, une marguerite sur la tête. Dit « Meuh ».
- **Coin-Coin** (`coincoin`) : le caneton jaune, petit, rigolo, bon nageur.
- **Papi Hamid** (`hamid`) : le fermier, moustache grise, salopette bleue, très gentil. Son chapeau : `chapeau`.
Décor disponible : `grange, soleil, nuage, arbre, fleur, mare, barriere, graines, coeur, etoile, lune, luciole, lanterne, buisson, citrouille, citrouillesourire, feuille, feuillerouge, tasfeuilles, arbreautomne, brouette, soupe, cabane, bottefoin, pomme, parapluie, salade, arcenciel, flaque, panier, pelote, touffe, flocon, betterave, bassine, tricot, gateau, part, oeuf, seau, sacfarine, saladier, four, guirlande, vieilarbre, branche, note, gland, tasglands, carte, pousse, mangeoire, arbrenu (arbre d’hiver givré), planches, bonhommenu / bonhommedeux / bonhommevisage / bonhommeneige (bonhomme de neige, étape par étape), bouleneige, carotte, cailloux, brindilles, chocolat, sapin, sapindecore (sapin de Noël décoré), boitedeco (boîte des décorations de Noël), trognon, calques farine (poupoufarine, caramelfarine, coincoinfarine, sapinfarine), appareilphoto (appareil photo instantané sur trépied), flash, calques déguisements caramelroi (cape à carreaux + couronne) / margueriteboules (guirlande dorée + boules sur les cornes), hamidpullsurpris (beau pull violet sur hamidsurpris, comme hamidpullneuf sur hamid), aimant (gros aimant rouge en fer à cheval), boiteoutils (boîte à outils bleue), cuillere, fourchette, gamelle / gamellevide, calques caramelsoupe (soupe sur la tête de Caramel) / margueritecloche (cloche au cou de Marguerite), cle (clé dorée), coffre / coffreouvert (coffre à biscuits), biscuit (biscuit de Noël en étoile), boitegrelots (boîte de grelots dorés), couronnenoel (couronne de Noël à grelots, pour la porte de la grange)`.
Amis récurrents : **Lumi** (`luciole`), la petite luciole (histoire n°2) ; **Pic-Pic** (`herisson`, `herissondort`), le petit hérisson (n°4) ; **Lili** (`escargot`), la petite escargote à la coquille rose (n°5) ; **Flocon** (`mouton`), le petit mouton timide et tout bouclé (n°6) ; **Noisette** (`souris`), la petite souris maligne au foulard vert (n°7) ; **Plume** (`hibou`, `hibouchante`, `hiboutriste`), le petit hibou tout rond qui fait « pouêt » (n°8) ; **Pirouette** (`ecureuil`, `ecureuiltriste`), le petit écureuil tête en l’air au nœud jaune (n°9) ; **Pépin** (`rougegorge`, `rougegorgefroid`, `rougegorgechante`), le petit rouge-gorge, et ses amies les mésanges (`mesange`) (n°11).
Tous les animaux regardent vers la droite ; `{flip:true}` les retourne.


## Règles d'écriture (demande du papa, à partir de l'histoire n°14)
- **Poupou fait des bêtises et c'est drôle.** Chaque histoire part d'une bêtise de Poupou (curiosité, gourmandise, idée farfelue, envie d'aider qui tourne mal) qui entraîne une suite de catastrophes rigolotes en cascade, chaque page un peu plus folle que la précédente.
- Humour pour 5 ans : situations absurdes, onomatopées (SPLATCH, PATATRA, BLOUP…), répétitions comiques (« Oh oh… »), objets à l'envers, déguisements ratés, animaux tout surpris, Papi Hamid qui découvre le désordre avec de grands yeux. Les dessins montrent la bêtise (taches, plumes partout, objets renversés) et les expressions surprises.
- Les bêtises restent gentilles et sans danger réel : pas de bêtise imitable dangereuse (feu, prises électriques, médicaments, se cacher d'un adulte, grimper très haut, s'approcher de l'eau seule). Personne n'est méchant ni puni durement.
- À la fin, Poupou reconnaît sa bêtise, dit pardon et aide à réparer ; tout le monde rit ensemble. Morale douce et légère.
- **Un peu plus long** : 10 à 12 pages, 2 à 4 phrases courtes par page, vocabulaire de 5 ans, dialogues entre « ».
- Varier les bêtises d'une histoire à l'autre (ne pas répéter une intrigue de histoires.json) ; saisons, météo et amis de la planche (Caramel, Marguerite, Coin-Coin, Lumi, Papi Hamid…).
- Mots importants en `<b>`. Apostrophes typographiques (’).
- Vérifier le rendu de chaque page avant de publier.
