# Profil de Neil — 6 ans

Il aime : **le foot** et **les phoques**.
Thèmes voisins bienvenus : animaux polaires et marins (pingouins, morses, ours polaires, orques gentilles, baleines, loutres), tournois et coupes, entraînements, gardien de but, penalty, coup franc, sports de glisse, vélo, sport en général ; en bonus de temps en temps : pirates, dinosaures, chasse au trésor sur la banquise.

## Série
« Une aventure de Pablo le phoque footballeur » : fichiers `histoires/neil/NN-slug.html` (n°01, 02…), `enfant: 'neil', prenom: 'Neil', sous: 'Une aventure de Pablo le phoque footballeur'`.
Planche : `assets/enfants/neil.svg`, déclarée par `assets/enfants/neil.js` (à inclure après `livre.js`). Dans les histoires, la fonction `banquise(moment, derriere)` dessine ciel + icebergs + mer, `glace()` dessine la glace devant (dessiner ce qui nage dans la mer, comme les orques, entre les deux), `terrain()` les lignes du terrain, `score(x, y, a, b)` le tableau des scores. Pour la vignette : `neige: true`.

## Longueur et ton
- 10 à 12 pages, 2 à 4 phrases par page, vocabulaire de 6 ans.
- Quelques mots du foot, toujours expliqués par le contexte : dribble (« faire danser le ballon devant les autres »), passe décisive (« la passe qui fait marquer son copain »), gardien, coup franc, corner, penalty, tête, coup d’envoi, mi-temps, remplaçant…
- Humour (glissades, ratés rigolos, onomatopées : PRRRT, BOING, ZIOUM, FLOUCH, BUUUT !) + **suspense sportif** (on perd, on remonte, la dernière minute).
- Valeurs : esprit d’équipe, fair-play (on serre la nageoire de l’adversaire), persévérance, chacun a son talent. Personne n’est méchant : les adversaires sont des copains.
- Varier : matchs, entraînements, tournoi, match sous la neige, match de nuit sous les aurores boréales, nouveau joueur timide, blessure légère et remplaçant, coupe perdue puis retrouvée, match contre les orques dans l’eau (water-foot), Pablo gardien d’un jour…

## Personnages (planche `neil.svg`)
- **Pablo** (`pablo`, `pablorit`, `pablotriste`, `pablotete` = fait une tête les yeux plissés, `pablonu` / `pablonutriste` = sans maillot) : petit phoque gris tacheté, bandeau rouge, maillot orange n°10 des **Glaçons**. Il n’a pas de pieds, mais une tête incroyable : il jongle avec le ballon sur son nez et glisse à plat ventre comme une fusée. Enthousiaste, parfois découragé, ne lâche jamais.
- **Pim** (`pim`, `pimrit`) : pingouin des Glaçons, n°7, malin, bon tireur de coups francs.
- **Pom** (`pom`, `pomrit`) : pingouin des Glaçons, n°9, bonnet orange à pompon, buteur rigolo.
- **Gustave** (`gustave`) : énorme morse gardien de l’équipe des **Morses** (maillot violet n°1, gants jaunes), grosse moustache, bon perdant, devient copain de Pablo.
- **Pingouin violet** (`pingouinvio`) : joueur des Morses, n°5.
- **Tika** (`tika`, `tikatimide` = cachée derrière sa queue, `tikagardien` / `tikarit` = en maillot vert n°1 avec gants jaunes, `tikasaute` = « plongeon du renard ») : petite renarde polaire blanche, timide au début, devenue la gardienne des Glaçons (histoire n°2).
- **Oumi** (`oumi`, `oumirit`) : petite orque noire et blanche avec un bandeau jaune, toujours dans l’eau (elle ne peut pas marcher sur la glace). Joueuse des **Orques** au water-foot ; d’un grand coup de queue elle fait des vagues géantes. Devenue copine de Pablo (histoire n°3). Dans les scènes de mer, dessiner l’eau devant elle pour cacher le bas de son corps.
- **Lou** (`lou`, `lourit`, `loutriste`, `loucoupe` = tient la coupe, `louhourra` = bras levés) : petite loutre de mer brune, curieuse, adore tout ce qui brille et collectionne les coquillages (`coquillage`, `tresor` = son petit tas de trésors). Elle avait pris la coupe sans savoir à qui elle était ; elle a des yeux de lynx pour repérer ce qui brille et elle est devenue la « gardienne de la coupe » et la supportrice n°1 des Glaçons (histoire n°4).
- **Pablo gardien** (`pablogardien`, `pablogardienrit`, `pablogardientriste`, `pablogardientete`) : Pablo avec le maillot vert n°1 et les gants jaunes de Tika (histoire n°5) ; il arrête les tirs avec son nez.
- **Boubou** (`boubou`, `boubourit` = rit, bras levé) : petit ours polaire des **Morses** (maillot violet n°8), neveu de Nanouk, au tir aussi fort qu’un canon ; gentil et bon joueur, devenu copain de Pablo (histoire n°5). Le 8 reste lisible avec `{flip:true}`.
- **Tika enrhumée** (`tikarhume`) : Tika sous un plaid rose, écharpe bleue, nez rouge.
- **Perle** (`perle`, `perlerit`, `perletriste`) : petite sœur de Pablo, bébé phoque tout blanc et tout rond (un « blanchon »), nœud rose sur la tête, maillot bleu ciel à étoile des **Petits Flocons**. Son talent : glisser sur le ventre et faire un **petit pont** (histoire n°6).
- **Titi et Toto** (`poussin`, `poussinrit`, `poussingonfle` = Toto gonflé en grosse boule de plumes) : jumeaux bébés pingouins gris tout duveteux, écharpe bleu ciel, coéquipiers de Perle chez les Petits Flocons. Titi court partout (tap-tap-tap), Toto est le gardien qui se gonfle. Bébés pingouins des **Petits Morses** : `poussinvio`, `poussinviorit` (écharpe violette). Objet : `medaille`.
- **Pablo sans bandeau** (`pablosans`, `pablosansrit`, `pablosanstriste`, `pablosanstete`) : Pablo tête nue, quand le vent a emporté son bandeau (histoire n°7). Objet : `bandeau` (le bandeau rouge porte-bonheur de Pablo, tout seul, qui s’envole).
- Objet : `flocondor` (le **Flocon d’or**, médaille en forme de flocon doré avec un ruban rouge et bleu, prix des Jeux de la Banquise, histoire n°8).
- **Capitaine Plume** (`plume`, `plumerit`, `plumesaute` = saute très haut, ailes levées ; tournés vers la gauche : `plumegauche`, `plumeritgauche`) : macareux (oiseau au gros bec orange) capitaine des **Macareux Pirates**, chapeau de pirate noir à plume rouge, maillot marinière n°1. Ses pirates sont gentils : ils arrivent en bateau et adorent défier les autres équipes ; très forts de la tête car ils sautent très haut (histoire n°9).
- **Les Macareux Pirates** (`macareux`, `macareuxrit`, `macareuxsaute`, `macareuxritgauche`) : l’équipage de Plume, bandana rouge à pois, maillot marinière n°4. Objets : `bateau` (leur bateau pirate à voile avec un poisson bleu ; à dessiner entre `banquise()` et `glace()`, le pont est à y + 0,52 × largeur), `coffre` / `coffreouvert` (le coffre au trésor : poissons et ballon tout neuf).
- **Nanouk** (`nanouk`) : l’ours polaire arbitre, maillot rayé, sifflet, carton jaune ; sage et gentil, donne de bons conseils.
- Variantes tournées vers la gauche avec le numéro à l’endroit (au lieu de `{flip:true}` qui retourne les chiffres) : `pimgauche`, `pomgauche`, `pingouinviogauche`, `pablogauche`, `gustavegauche`.
- Décor et objets : `ballonfoot`, `cage` (but), `coupe`, `poisson` (le goûter préféré), `orque` (spectatrice gentille dans la mer), `monticule` (petit tas de glace), `aurore` (rubans d’aurore boréale pour le ciel de nuit).

## Histoires déjà racontées
1. Pablo et le grand match de la banquise — Pablo sans pieds devient footballeur grâce à sa tête ; victoire contre les Morses.
2. Pablo et Tika, la gardienne des aurores — Tika la renarde timide devient gardienne, match de nuit, penalty arrêté.
3. Pablo et Oumi : le match de water-foot — match dans la mer contre les Orques, Pablo « torpille ».
4. Pablo et la coupe disparue — chasse au trésor pour retrouver la coupe (prise par Lou la loutre), finale sous la neige, Tika marque sur corner après une passe décisive de la tête de Pablo.
5. Pablo, gardien d’un jour — Tika enrhumée, Pablo remplace la gardienne, entraînement avec Gustave (FLOUCH dans la neige), arrêts avec le nez face au tir canon de Boubou le petit ours polaire, dégagement de la tête, coup franc de Pim par-dessus le mur, victoire 2-1.
6. Pablo et Perle, la petite championne — Pablo entraîneur des Petits Flocons (sa petite sœur Perle et les jumeaux Titi et Toto) au Tournoi des Petits ; Perle trouve son talent (le petit pont), mi-temps, passe décisive à Titi, arrêt « grosse boule » de Toto, but de la tête de Perle, 2-1 contre les Petits Morses de Boubou, médailles pour tous.
7. Pablo et le bandeau porte-bonheur — le vent emporte le bandeau rouge « porte-bonheur » de Pablo avant le Grand Match d’Hiver ; sans lui Pablo rate tout (0-1, tir de Boubou) ; à la mi-temps Perle et Tika lui rappellent que son talent est dans sa tête ; dribble, but de la tête sur corner de Pim, passe décisive de la tête à Pom, 2-1 contre les Morses ; Lou repère le bandeau sur les vagues et Oumi le rapporte : « le vrai porte-bonheur, c’est vous ! ».
8. Pablo et les Jeux de la Banquise — course de glissade : Pablo, en tête, fait demi-tour pour sortir Perle d’un tas de neige ; Gustave gagne, Pablo et Perle arrivent ensemble en riant ; relais du ballon en slalom (zigzag entre les fanions), duel final avec Boubou (tir sur la barre, BONG) et but de la tête de Pablo ; Flocons d’or, et le « Flocon du grand cœur » pour Pablo, qu’il passe au cou de Perle.
9. Pablo et les Macareux Pirates — un bateau pirate de macareux accoste ; le Capitaine Plume défie les Glaçons, le gagnant ouvrira le coffre ; les macareux sautent très haut et marquent de la tête (0-2, Pom tombe sur les fesses) ; à la mi-temps Nanouk demande « où êtes-vous les plus forts ? » → sur la glace : jeu en glissant au ras du sol, dribble de Pablo, passe décisive à Pim, plongeon du renard de Tika, Pom égalise, corner de Pim et but de la tête au ras de la glace de Pablo (3-2) ; dans le coffre, des poissons et un ballon neuf : « le vrai trésor, c’est le goûter partagé » ; les Glaçons apprennent à sauter, les macareux à glisser.
