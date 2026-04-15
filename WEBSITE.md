# Catalogue Lio Settini 2026 — Documentation complète

> Ce fichier est la mémoire vivante du site. Il permet de le recréer à l'identique, de comprendre chaque choix de design et de retrouver toutes les informations sur les œuvres et l'artiste.

---

## 1. Architecture technique

### Stack
| Composant | Technologie |
|-----------|-------------|
| Frontend  | HTML statique + Tailwind CSS (CDN) + Vanilla JS |
| CMS       | Sanity v3 (headless) |
| Hébergement | Netlify (déploiement auto sur push GitHub) |
| Fonts     | Cormorant Garamond (titres) + Manrope (textes) |
| Icônes    | Phosphor Icons (CDN) |
| Images    | Sanity CDN (`asset->url` + paramètres `?w=&auto=format`) |

### Fichiers clés
```
/
├── index.html              ← tout le frontend (HTML + CSS + JS)
├── logo.png                ← logo signature en noir
├── favicon.ico / favicon.png
├── studio/                 ← Sanity Studio (interface admin)
│   ├── sanity.config.ts    ← navigation du studio
│   └── schemas/
│       ├── artwork.ts      ← schéma œuvre
│       ├── artiste.ts      ← schéma bio artiste
│       └── index.ts
└── scripts/
    ├── reclassify.js       ← applique collections + styles sur 59 œuvres
    ├── add-descriptions.js ← applique les descriptions sur 59 œuvres
    ├── deduplicate.js      ← supprime les doublons Sanity
    └── apply-discount.js   ← applique des remises en masse
```

### Sanity
- **Project ID** : `vcj9p49g`
- **Dataset** : `production`
- **API version** : `2024-01-01`
- **Studio URL** : `manage.sanity.io` → déployer avec `npx sanity deploy`
- **Token** : dans `manage.sanity.io` → API → Tokens (écriture)

### Commandes utiles
```bash
# Lancer le studio en local
cd studio && npx sanity dev

# Déployer le studio en ligne
cd studio && npx sanity deploy

# Appliquer collections + styles sur toutes les œuvres
SANITY_TOKEN=sk... node scripts/reclassify.js

# Appliquer les descriptions
SANITY_TOKEN=sk... node scripts/add-descriptions.js

# Supprimer les doublons Sanity
SANITY_TOKEN=sk... node scripts/deduplicate.js --dry-run   # simulation
SANITY_TOKEN=sk... node scripts/deduplicate.js             # suppression réelle

# Déployer le site
git add . && git commit -m "message" && git push
# → Netlify déploie automatiquement en 1-2 minutes
```

---

## 2. Design

### Identité visuelle
| Élément | Valeur |
|---------|--------|
| Fond général | `#FFFFFF` blanc pur |
| Fond passepartout | `#F7F5F0` ivoire chaud |
| Couleur principale | `#111111` noir profond |
| Or accent | `#C5A86D` |
| Gris texte secondaire | `#767676` |
| Gris bordure | `#EAEAEC` |

### Typographie
- **Titres / noms d'œuvres** : `Cormorant Garamond` — serif élégant, poids 300-600
- **Corps / UI** : `Manrope` — sans-serif épuré, poids 200-500
- **Labels / catégories** : `text-[9px] uppercase tracking-[.28em]` — très espacé

### Structure de la page (de haut en bas)
1. **Header fixe** — logo centré, menu hamburger gauche, contact droite, compteur d'œuvres
2. **Menu overlay** — plein écran blanc, collections en grand serif, techniques en plus petit
3. **Hero** — plein écran (`90vh`), image aléatoire parmi les œuvres `featured`, gradient bas, titre typographique
4. **Barre de filtres** (2 lignes) :
   - Ligne 1 : Collections (Tout / Golf & Sport / Féminin / Villes & Urbain / Icônes / Nature & Floral)
   - Ligne 2 : Techniques (Toutes / Dripping / Couteau / Graffiti / Pop Art / Figuratif)
   - Droite : filtres couleur (pastilles) + tri A→Z
5. **Grille catalogue** — 2 colonnes, rythme 2 petites → 1 hero → bio → suite
6. **Section bio artiste** — injectée après les 3 premières œuvres (en mode groupé)
7. **Footer** — collections, contact, téléphone

### Grille et rythme éditorial
```
[petite]  [petite]
    [hero — pleine largeur]
    [bio artiste — pleine largeur]
[petite]  [petite]
    [hero — pleine largeur]
[petite]  [petite]
    [hero — pleine largeur]
...
```
- Mode **groupé** (vue par défaut sans filtre) : sections par collection + rythme éditorial + bio
- Mode **filtré** : grille 2 colonnes simple, même rythme, sans headers ni bio

### Passepartout galerie
Chaque image est encadrée d'un fond ivoire `#F7F5F0` avec `padding: 8%` — comme un vrai passepartout de galerie. L'image est centrée avec `object-fit: contain` et une ombre portée subtile.

### Hero
- Image tirée **aléatoirement** parmi les œuvres avec `featured: true` et `format !== '50P'`
- Pas de rotation automatique — une nouvelle image à chaque rechargement
- Configurable dans Sanity : cocher "⭐ Afficher dans le Hero" sur les œuvres **paysage uniquement**

### Modal œuvre
- Plein écran avec image gauche + détails droite
- Navigation flèches ← → (clavier ou boutons)
- Informations : collection, titre, style, dimensions, format, prix (barré si promo), statut, couleurs, description, bouton contact email

---

## 3. Schéma de données — Œuvre

### Champs Sanity (`artwork`)
| Champ | Type | Description |
|-------|------|-------------|
| `titre` | string (requis) | Nom de l'œuvre |
| `photo` | image | Photo principale (hotspot activé) |
| `photosSupplementaires` | image[] | Photos secondaires |
| `collection` | string[] | Sujets : Golf & Sport / Féminin / Villes & Urbain / Icônes / Nature & Floral |
| `style` | string[] | Techniques : Dripping / Peinture au couteau / Street Art / Graffiti / Pop Art / Figuratif |
| `ambiance` | string[] | Mots-clés d'ambiance (Urbain, Glamour, Rebelle…) |
| `couleurs` | string[] | Couleurs dominantes |
| `dimensions` | string | Ex : `100×81cm` |
| `format` | string | Code format : 25F, 40F, 60F, Carré 100, Monumental… |
| `prixCatalogue` | number | Prix affiché (€) |
| `prixPromo` | number | Prix promo — affiché barré si < prixCatalogue |
| `statut` | string | Disponible / Vendu / Réservé |
| `description` | text | Description poétique (3-4 phrases) |
| `annee` | number | Année de création (défaut 2026) |
| `featured` | boolean | Affiche dans le hero (formats paysage uniquement) |

### Formats disponibles
| Code | Dimensions |
|------|-----------|
| 25F | 81×65cm |
| 30F | 92×73cm |
| 40F | 100×81cm |
| 50F | 116×81cm |
| 50P | 116×89cm *(portrait — exclure du hero)* |
| 60F | 130×97cm |
| Carré 100 | 100×100cm |
| Carré ~92 | 92×98cm |
| 80F (double) | 200×160cm |
| Monumental | 280×220cm |

---

## 4. Schéma de données — Artiste

### Champs Sanity (`artiste`)
| Champ | Type | Description |
|-------|------|-------------|
| `photo` | image | Photo principale |
| `photos` | image[] | Séquence de 2-3 photos (animation fondu dans la bio) |
| `bio` | text | Biographie (chaque paragraphe = une ligne) |
| `telephone` | string | Numéro affiché dans bio + footer |
| `email` | string | Défaut : `iwant@liosettini.com` |
| `instagram` | url | Lien Instagram |

---

## 5. L'artiste — Lio Settini

### Biographie
> Lio Settini peint comme il respire — avec urgence et couleur. Ses toiles mêlent le geste brut du dripping, la matière dense du couteau et les codes du street art : trois langages qui coexistent sur la même surface, sans compromis.
>
> Ses sujets sont ceux qui l'obsèdent : les femmes comme force tranquille, les champions comme mythologie moderne, les icônes de la culture populaire élevées au rang de figures sacrées. Il ne reproduit pas — il absorbe, déforme, et rend le monde tel qu'il le ressent.
>
> Chaque œuvre est une conversation entre la rue et la galerie, entre l'émotion brute et la maîtrise technique. Lio Settini ne cherche pas à plaire. Il cherche à marquer.

### Contact
- **Email** : iwant@liosettini.com
- **Instagram** : à renseigner dans Sanity

---

## 6. Les 59 œuvres — Catalogue complet

### Collections & Styles
| Titre | Collection(s) | Style(s) |
|-------|--------------|---------|
| Abstract Girl | Féminin | Street Art / Graffiti, Figuratif |
| Abstraction Phoceene | Villes & Urbain | Figuratif |
| Avo Swing | Golf & Sport | Figuratif |
| Blue Dream | Golf & Sport | Dripping |
| CR7 Legend | Icônes | Street Art / Graffiti, Figuratif |
| Cara | Féminin | Dripping, Figuratif |
| Cara Street | Féminin | Street Art / Graffiti, Figuratif |
| Cigar Lion | Icônes | Figuratif, Pop Art |
| Cigar Tiger | Icônes | Figuratif, Pop Art |
| Colorful Beauty | Féminin | Peinture au couteau, Figuratif |
| Crown Goal | Icônes | Street Art / Graffiti, Pop Art |
| Cryptwo The Holder | Icônes | Street Art / Graffiti, Pop Art |
| Dreams in Black | Icônes | Street Art / Graffiti, Pop Art |
| Drip Eyes | Féminin | Dripping |
| Drip Side | Féminin | Dripping |
| Flower | Nature & Floral, Golf & Sport | Peinture au couteau |
| Flying to the Art | Icônes | Figuratif, Pop Art |
| Focus | Féminin | Street Art / Graffiti, Figuratif |
| Fusion Citadine | Villes & Urbain | Figuratif |
| Go | Icônes, Golf & Sport | Street Art / Graffiti, Pop Art |
| Golden Eyes | Féminin | Dripping |
| Golf Girl Street | Golf & Sport, Féminin | Street Art / Graffiti, Figuratif |
| Golf Magnum | Golf & Sport | Street Art / Graffiti, Figuratif |
| Golf Or Die 007 | Golf & Sport, Icônes | Figuratif, Pop Art |
| Golf Run | Golf & Sport, Villes & Urbain | Figuratif |
| Golf Star | Golf & Sport | Street Art / Graffiti |
| Gotham City | Villes & Urbain, Icônes | Figuratif, Pop Art |
| Hippie Chic | Féminin | Dripping |
| Japan Drip | Féminin | Dripping |
| Japan Flower | Nature & Floral | Peinture au couteau, Street Art / Graffiti |
| Jordan 2x2 | Icônes | Street Art / Graffiti, Figuratif |
| Kings Drive | Golf & Sport | Street Art / Graffiti |
| Klein Kid | Icônes | Street Art / Graffiti, Pop Art |
| Klein Time | Icônes | Street Art / Graffiti |
| LA Girl | Féminin, Villes & Urbain | Figuratif, Pop Art |
| Long Drive | Golf & Sport | Street Art / Graffiti, Peinture au couteau |
| Multi Cheary | Féminin | Figuratif |
| NYC Bridge | Villes & Urbain | Peinture au couteau, Figuratif |
| Never 3 Putt | Golf & Sport, Icônes | Street Art / Graffiti, Pop Art |
| Nuit en Mouvement | Villes & Urbain | Figuratif |
| Palm Eyes | Féminin | Street Art / Graffiti, Figuratif |
| Picsou Art Brut | Icônes | Street Art / Graffiti, Pop Art |
| Picsou SK8 | Icônes | Street Art / Graffiti, Pop Art |
| Pink Drive | Golf & Sport | Peinture au couteau |
| Poker Angel | Icônes | Street Art / Graffiti, Pop Art |
| RF Legend | Golf & Sport, Icônes | Street Art / Graffiti, Figuratif |
| Rock Angel | Icônes | Figuratif, Pop Art |
| Rory Swing 1x1 | Golf & Sport | Figuratif |
| Rose 40 | Nature & Floral | Peinture au couteau |
| Rugby Legend | Icônes, Golf & Sport | Figuratif |
| Sillage Urbain | Villes & Urbain | Figuratif |
| Sk8 and the City | Villes & Urbain | Figuratif, Street Art / Graffiti |
| Smiley | Féminin | Dripping, Figuratif |
| Street Rose | Nature & Floral | Street Art / Graffiti |
| Superpeace | Icônes | Figuratif, Pop Art |
| Tyson Legend | Icônes | Street Art / Graffiti, Figuratif |
| Vibrations Urbaines | Villes & Urbain | Peinture au couteau, Figuratif |
| Wine Lover | Icônes | Figuratif, Pop Art |
| Wonder Woman Meditation | Icônes | Figuratif, Pop Art |

---

### Descriptions complètes

**Abstract Girl**
Un visage qui refuse d'être effacé. La matière, épaisse et charnelle, dit quelque chose que les mots ne peuvent pas — que la femme existe, même quand la ville essaie de l'écrire par-dessus. Le fond est un mur, les empâtements sont une réponse. Elle gagne.

**Abstraction Phoceene**
Marseille la nuit, et ce sentiment que la ville vit plus vite que vous. Le bitume brille, les fenêtres explosent en couleurs — et au centre, cette machine noire qui ne s'excuse pas. Une déclaration sur la vitesse, le statut, et l'énergie brute d'une ville qui ne dort jamais.

**Avo Swing**
Un geste décomposé en quatre temps — comme si on avait voulu attraper la perfection au ralenti. La montagne ne bouge pas, le joueur se démultiplie, et quelque part entre les deux, il y a la grâce. Ce n'est pas un tableau de sport. C'est un tableau sur ce que ça fait de chercher le geste parfait.

**Blue Dream**
Le golf comme on l'imagine depuis l'enfance — quelque chose de grand, de bleu, de presque irréel. Des hommes minuscules dérivent dans un ciel de peinture, perdus dans des volutes qui n'appartiennent qu'au rêve. L'échelle est fausse, et c'est pour ça que c'est juste. Le jeu a toujours été une façon d'être ailleurs.

**CR7 Legend**
Trois silhouettes, un seul homme — le même corps décomposé en plusieurs instants qui refusent de se choisir. C'est ainsi que naissent les légendes : elles occupent l'espace autrement, elles laissent une trace dans l'air longtemps après que le geste est fini. Le fond noir absorbe tout, sauf lui. Certains corps sont faits pour réécrire les règles.

**Cara**
Elle retient tout, comme si la retenue était une forme d'élégance. Et puis, au dernier moment, la couleur éclate depuis les épaules — rose, jaune, vert — comme si contenir la joie n'était finalement pas possible. Le visage reste calme. C'est le reste qui parle.

**Cara Street**
La ville a tout recouvert, tout taggé, tout revendiqué. Les graffitis ont envahi les contours, redessiné les joues, colonisé le fond. Sauf ce regard vert — précis, froid, souverain. Certaines choses résistent à tout. C'est ça, la présence.

**Cigar Lion**
Il regarde et il ne voit pas — ou peut-être qu'il a tout vu, justement, et qu'il a décidé que ça ne valait plus la peine de bouger. Le cigare, le fond rouge sang, la crinière sculptée comme de la pierre : une déclaration d'empire. Ce lion ne chasse plus. Il règne.

**Cigar Tiger**
Lunettes vissées sur le museau, cigare aux lèvres, regard oblique et nonchalant — le tigre a décidé de ne plus vous impressionner autrement qu'en étant parfaitement lui-même. Il y a dans cette posture quelque chose d'absolument dévastateur. Le prédateur le plus dangereux est toujours celui qui n'a plus rien à prouver.

**Colorful Beauty**
La peau comme une palette — jaune, teal, violet, rose — étalée à la spatule avec une générosité qui déborde. Et au milieu de tout ça, ces yeux gris-bleu d'un réalisme presque indécent, précis, fixes, inatteignables. La matière recouvre tout sauf le regard. On n'oublie pas ce regard.

**Crown Goal**
Il sourit et porte une couronne — pas pour se vanter, mais pour rappeler que tout commence par décider qu'on en est digne. Le trait est brut, les couleurs éclaboussent, le fond ne demande pas pardon. C'est une déclaration d'intention peinte à la hâte, comme toutes les déclarations qui comptent vraiment.

**Cryptwo The Holder**
Les héros d'hier et la religion d'aujourd'hui se percutent dans un espace cosmique en décomposition. Iron Man, Superman, un astronaute — et au-dessus de tout ça, le symbole Bitcoin comme une nouvelle étoile polaire. L'espace s'effondre sur lui-même, le chaos est total. Et quelque part dans tout ça, quelqu'un tient encore bon.

**Dreams in Black**
Une génération entière dans un seul tableau — Bugs Bunny, Jordan, les Schtroumpfs, des palmiers, des cœurs. Tout ce qu'on a aimé sans savoir que c'était déjà de la nostalgie, empilé, superposé, accumulé comme une mémoire qui déborde. Le fond est noir parce que certains souvenirs sont plus beaux dans l'obscurité.

**Drip Eyes**
Elle est faite de lignes, comme si on pouvait dessiner quelqu'un à force de le regarder. Le visage se construit et se défait en même temps, dans un entrelacs de blanc sur noir qui ressemble à une vibration. Seuls les yeux bleus et les lèvres roses refusent de disparaître — deux certitudes au cœur du tremblement.

**Drip Side**
Elle s'est détournée, juste un peu — assez pour qu'on comprenne que sa présence est un choix, et que son absence aussi. Les lignes blanches la cherchent encore, les inscriptions grises murmurent dans le fond. Il y a dans ce léger écart quelque chose de plus puissant que n'importe quel face à face.

**Flower**
Vue d'en haut, une fleur ou un green — la frontière est mince, et c'est exactement le propos. Des silhouettes minuscules jouent là-dedans, indifférentes à l'immensité rose qui les entoure. Soudain le monde entier ressemble à un jardin, et le golf à une façon d'y habiter doucement.

**Flying to the Art**
Superman s'élance vers nous, bras tendus, regard droit — mais quelque chose a changé dans le costume. La peinture a tout brisé, tout morcelé en touches expressionnistes qui explosent sous le cap. Ce n'est plus un héros qui vole pour sauver le monde. C'est un artiste qui nous rappelle que voler a toujours été une métaphore.

**Focus**
Elle regarde droit devant, entre le ciel clair et la rue sombre — comme si elle avait appris à habiter les deux à la fois. La ville l'a tatouée, taggée sur le décolleté, gravée dans la chevelure. Elle porte ça sans s'en plaindre. Elle porte ça comme une médaille.

**Fusion Citadine**
La ville sous la pluie est plus vraie que la ville au soleil — les reflets argentés disent ce que les façades cachent. Deux silhouettes rouges avancent au fond, minuscules, têtes baissées. C'est assez pour que tout le reste existe. C'est assez pour que tout recommence.

**Go**
LONG LIVE THE KING — même quand le roi est un crâne. Surtout quand le roi est un crâne. Autour de lui, les hot-dogs, les drapeaux de golf, les petits crânes, les slogans griffonnés : une fête funèbre et joyeuse, un hommage qui refuse d'être triste.

**Golden Eyes**
Le dessin la cherche, ligne après ligne, à travers les éclaboussures et les motifs floraux, comme on cherche quelqu'un dans une foule sans savoir exactement ce qu'on cherche. La précision du visage contraste avec la liberté presque calligraphique de tout ce qui l'entoure. Et puis les lèvres roses — et on sait qu'on a trouvé.

**Golf Girl Street**
Elle sort du tableau comme d'un autre monde — lumineuse, précise, absolument sûre d'elle sur un fond de chaos graphique en noir et blanc. Ce contraste entre sa clarté et l'agitation derrière elle n'est pas un accident. C'est une déclaration : certaines personnes ont cette façon d'exister qui rend tout le reste flou. Le golf n'a jamais eu autant de style.

**Golf Magnum**
Ce geste — un doigt sur les lèvres, comme s'il savait quelque chose que vous ne savez pas encore et qu'il n'avait pas décidé de partager. Le blanc éclatant du polo sur le fond noir saturé d'inscriptions crée une tension entre la maîtrise et le mystère. On ne sait pas ce qu'il pense. C'est pour ça qu'on ne peut pas s'en détacher.

**Golf Or Die 007**
Bond. Golf Bond. Sur un bleu Klein qui ne s'excuse pas, une silhouette porte son club comme une arme et l'élégance comme une seconde nature. Le costume explose en couleurs vives là où la peinture a décidé de s'affranchir du personnage — comme si l'art débordait du héros pour envahir la toile. Une déclaration sur ce que signifie être impeccable.

**Golf Run**
Il court, costard sur le dos, sac de golf à l'épaule, mallette dans l'autre main — et des sneakers aux pieds parce que l'urgence n'attend pas. La ville expressionniste s'enfonce derrière lui dans un tunnel de gratte-ciels fragmentés. Parce que le jeu n'attend pas. Parce que certains ont décidé de ne jamais choisir entre la réussite et le plaisir.

**Golf Star**
Les montres, les silhouettes, les angelots, les coupures de presse — tout ce qu'on désire sans toujours oser l'avouer, réuni dans un seul tableau qui ressemble à un rêve qu'on fait les yeux ouverts. Le rose fluo et le jaune trouent le noir par endroits, comme des éclairs de désir dans la nuit. Un manifeste sur l'art de vivre comme une œuvre d'art.

**Gotham City**
La nuit appartient à ceux qui ne dorment pas. Les façades brûlent de couleurs, l'asphalte réfléchit tout, et quelque part entre les immeubles, une cape rouge fend l'obscurité. Soudain même la ville la plus dure ressemble à quelque chose qu'on pourrait aimer. C'est le pouvoir des villes la nuit — elles nous donnent envie d'être des héros.

**Hippie Chic**
Le jaune éclate derrière elle comme un soleil qu'on n'attendait plus — brutal, immédiat, sans prévenir. Les lignes à l'encre envahissent la chevelure, débordent sur les joues, comme si le dessin n'avait pas pu s'arrêter. Et ces lèvres roses en ponctuation finale, au bout d'une phrase qu'on n'a pas fini de lire.

**Japan Drip**
L'Orient et l'Occident se sont rencontrés sur cette toile — et au lieu de se heurter, ils ont coulé ensemble. La geisha se construit en dripping, le rose phosphorescent enveloppe tout comme une aura, les lèvres carmin sont la seule certitude. Ce n'est pas une fusion — c'est une évidence. Certaines beautés n'appartiennent à aucune frontière.

**Japan Flower**
Le cerisier a poussé sur le béton, entre les tags et les inscriptions aérosol. Ce n'est pas un miracle — c'est une déclaration : la beauté trouve toujours son chemin, même dans les endroits où personne ne l'attendait. Les pétales roses en impasto contre la grisaille urbaine. La nature reconquiert la ville, un coup de spatule à la fois.

**Jordan 2x2**
Le 23 surgit du noir dans une explosion de traits blancs et de rouge vif — comme si la vitesse elle-même avait laissé une trace sur la toile. La décomposition du geste, l'élan suspendu, les éclaboussures qui structurent le mouvement : il suffit de le voir bouger une fois pour comprendre que certains naissent pour ça. Le reste, c'est du bruit.

**Kings Drive**
Même les rois finissent par n'être que des os — mais ce crâne tient son club avec une élégance telle qu'on se demande si ce n'est pas lui qui a raison. L'or projette des éclats sur le blanc comme une dernière signature. Quelque part entre Basquiat et le memento mori, une vérité simple : le style survit à tout.

**Klein Kid**
Un enfant au visage expressif, un bleu qui ne se discute pas, et une couronne tendue comme un cadeau qu'on offre à quelqu'un qu'on reconnaît. La matière est dense, les contours épais, le geste revendiqué — brut, direct, sans détour. C'est une déclaration sur la transmission entre deux univers artistiques, portée par la figure la plus innocente qui soit.

**Klein Time**
L'heure n'existe plus — absorbée, dissoute dans un bleu outremer qui tourbillonne et engloutit tout. Les montres de luxe sont là, les silhouettes aussi, mais le temps s'est enfui depuis longtemps. Ce qui reste, ce sont des traces, des griffures blanches, des désirs à moitié effacés. Quel soulagement de laisser le temps derrière soi.

**LA Girl**
Los Angeles en noir et blanc, et elle — toute en rose, toute en lumière, traversant la métropole comme une apparition. Certaines personnes n'ont pas besoin de couleur pour traverser une ville : elles en sont la couleur. Elle ne regarde pas la ville. La ville la regarde, elle.

**Long Drive**
Le fairway, les montres, le fuchsia, les collages de journaux — tout ce qu'on aime étalé sans complexe sur une toile qui déborde d'énergie. Le geste pictural est généreux, presque excessif, comme une journée où tout se passe bien en même temps. Un tableau qui ressemble à une vie qu'on aurait choisie.

**Multi Cheary**
Trois visages, une seule question — laquelle est-elle vraiment ? Les mots manuscrits recouvrent tout, comme un journal intime renversé sur un portrait, transformant l'identité en surface scripturale. Et au bout de tout ça, ce rose sur les lèvres qui se répète trois fois — la seule réponse qu'elle accepte de donner.

**NYC Bridge**
New York sans couleurs, sans gens, sans bruit. Juste la ville qui respire sous une lumière de plomb, ses façades sculptées à la spatule comme si la peinture avait voulu en saisir le poids réel. Cette absence totale de figures humaines ne vide pas le tableau — elle le charge d'une présence minérale et intemporelle. Les plus grandes déclarations se font dans le silence.

**Never 3 Putt**
La mort joue au golf — et elle est bonne. Une couronne peinte à la hâte, un putter brandit avec autorité, et ce sourire qu'on ne peut pas lui ôter. Sur fond de grandes couleurs primaires à la Basquiat, la vanité sportive devient une méditation désinvolte : tout le monde finit par rater un putt, même les rois.

**Nuit en Mouvement**
Une voiture noire dans la nuit, ses feux arrière rouges comme une blessure lumineuse sur la carrosserie sombre. Derrière elle, les fenêtres illuminées des immeubles haussmanniens palpitent comme autant de vies qu'on ne connaîtra jamais. C'est beau et un peu triste — exactement comme il faut. C'est Paris, et la nuit, et quelque chose qui part.

**Palm Eyes**
Un œil, un palmier, un cœur — la géographie du bonheur réduite à l'essentiel. Le maquillage déborde en empâtements expressifs, le cœur flotte dans l'espace supérieur, les palmiers ancrent tout dans un ailleurs ensoleillé. Pas besoin d'en dire plus. Parfois une œuvre ressemble exactement à ce qu'on ressent.

**Picsou Art Brut**
Picsou ne collectionne pas l'or — il le revendique, sur fond rouge sang, entre graffiti et couronne, avec l'assurance de quelqu'un qui a toujours su que le désir n'était pas une honte. Le trait est brut, l'énergie est celle d'un manifeste. Il nous regarde. Et il a raison.

**Picsou SK8**
Top de forme, planche sous les pieds, fond orange qui brûle — Picsou s'est mis au skate et ça n'étonne personne. Les silhouettes photographiées en noir et blanc qui l'entourent ancrent la scène dans la réalité de la rue. Cette conviction qu'il n'est jamais trop tard pour prendre de l'élan — c'est le message, et il passe très bien.

**Pink Drive**
Un espace rose, doux comme une mémoire d'enfance, et là-dedans un homme qui joue, minuscule et concentré. La disproportion entre le geste pictural et la figurine dit quelque chose de juste sur le golf — ce jeu qui se pratique dans un monde beaucoup plus grand que soi. Certains bonheurs n'ont pas besoin d'être grands pour être réels.

**Poker Angel**
Les anges jouent au poker maintenant, réunis autour d'une table avec le sérieux de ceux qui ont beaucoup à perdre. L'un d'eux porte des lunettes noires — et avec ça, vous n'avez aucune chance de lire son jeu. Le graffiti multicolore derrière eux propulse la statuaire classique dans l'ère urbaine avec une énergie irrésistible.

**RF Legend**
Le geste de Federer décomposé en plusieurs instants superposés — comme si la toile avait voulu capturer non pas le coup droit, mais tout ce qu'il contient : l'élan, la torsion, le relâchement, la certitude. Ce n'est pas un portrait sportif. C'est un poème sur ce que ça fait de voir quelqu'un faire quelque chose parfaitement. On s'en souvient, même si on ne l'a jamais vécu.

**Rock Angel**
L'auréole est rose fluo, les lunettes sont noires rectangulaires — et ce chérubin baroque a décidé une bonne fois pour toutes que la sainteté et le rock ne s'excluaient pas. Les éclaboussures blanches tourbillonnent autour de lui comme une gloire improvisée. Il a raison. Les anges qui n'ont pas peur du bruit sont les plus crédibles.

**Rory Swing 1x1**
Cinq positions superposées sur un fond noir strié de courbes de niveau — le swing de Rory décomposé jusqu'à l'os, comme une partition qu'on pourrait lire. Chaque phase du geste est là, visible, superposée aux autres, et dans cette répétition émerge quelque chose qui ressemble à de la perfection — ou du moins, à la quête obstinée de perfection. C'est la même chose, au fond.

**Rose 40**
Une pivoine qui n'a pas demandé la permission d'exister. Elle occupe tout l'espace, elle déborde, les coups de couteau à palette projettent des éclaboussures cramoisies comme si la fleur explosait de l'intérieur. La tige sobre, les feuilles précises — et cette explosion au centre qui dit l'essentiel : certaines beautés ne savent pas être discrètes.

**Rugby Legend**
Cinq corps qui avancent ensemble, décomposés dans leur élan collectif comme une chronophotographie du courage. Le gris les efface un peu, les fond dans la toile, et paradoxalement les rend éternels. C'est le paradoxe de tout ce qui dure : ça n'a pas besoin de couleur pour occuper l'espace. Le mouvement parle à leur place.

**Sillage Urbain**
Une voiture blanche tracée au trait sur la nuit bleue de Paris — présence légère, presque fantomatique, dans un camaïeu cobalt et outremer d'une intensité rare. Au fond, un dôme irradie comme un astre. Quelque chose passe, laisse un sillage dans la nuit parisienne — et longtemps après, on se demande encore où elle allait.

**Sk8 and the City**
Dos à nous, face à la ville — et cette décision silencieuse de continuer quand même. La veste bleue, le sac jaune, les tours qui écrasent tout autour : le skateur ne lutte pas contre la ville. Il la traverse, à sa propre vitesse, selon ses propres règles. C'est une déclaration d'indépendance qui n'a besoin d'aucun mot.

**Smiley**
Elle sourit, franchement, sans retenue — et sa chevelure explose en dripping multicolore comme si la joie, quand elle est vraiment contenue, finissait toujours par déborder quelque part. Le visage est précis, presque académique, la chevelure est de l'abandon pur. Ce contraste dit tout sur ce que ça fait d'être vraiment heureux.

**Street Rose**
Une rose aussi grande que la vérité, dessinée au trait nerveux sur des couches de rose, de turquoise et de blanc cassé. Le trait tremble, les coulures descendent, les griffures restent visibles — et pourtant la fleur tient, belle et insolente, comme si la fragilité et la force n'avaient jamais été opposées. C'est une déclaration botanique et urbaine à la fois.

**Superpeace**
Superman s'est assis. Il a fermé les yeux, posé les mains sur les genoux, laissé le costume se décomposer en touches gestuelles d'orange et de vert. Et c'est là, dans ce silence improbable, qu'il est devenu vraiment fort. Un manifeste silencieux sur la nature véritable de la puissance — celle qu'on trouve en arrêtant de combattre.

**Tyson Legend**
Cinq Tyson en rotation sur fond sombre — le même corps décomposé en cinq instants d'une garde qui tourne, qui cherche, qui anticipe. On sent le déplacement d'air, la tension musculaire, le silence avant la frappe. Il n'a pas besoin de couleur pour occuper tout l'espace. Il l'a toujours su. Certains corps sont des déclarations à eux seuls.

**Vibrations Urbaines**
La ville vibre sous la pluie et les néons, ses façades fragmentées en touches de jaune électrique, de rouge et de bleu sur fond d'anthracite. La perspective centrale aspire le regard vers un horizon presque apaisé, comme si au bout du tunnel il y avait quelque chose qui valait la peine. On n'y habite pas dans ces villes-là — on y palpite. C'est différent.

**Wine Lover**
Un gorille en costume cravate, un verre de rouge tenu avec une familiarité souveraine, et ce regard jaune d'ambre fixé sur vous avec une intensité presque humaine — ou peut-être plus qu'humaine. Le fond explose en graffitis multicolores, le visage est rendu avec un réalisme minutieux qui accentue l'ironie aristocratique de la scène. Il en sait plus long que vous sur la vie. Difficile de lui donner tort.

**Wonder Woman Meditation**
Wonder Woman a posé les armes. Elle s'est assise en lotus, les yeux fermés, les mains en mudra, et quelque chose dans l'air a changé — comme si la vraie force avait toujours été là, dans ce silence, et qu'on l'avait cherchée ailleurs par erreur. Une œuvre qui fait pendant à Superpeace, et qui dit la même chose : les plus puissants sont ceux qui savent s'arrêter.

---

## 7. Checklist pour recréer le site

- [ ] Créer un projet Sanity sur `manage.sanity.io`
- [ ] Copier `studio/` avec les schémas `artwork.ts` + `artiste.ts`
- [ ] Mettre à jour `projectId` et `dataset` dans `sanity.config.ts` et `index.html`
- [ ] Uploader les 59 photos dans Sanity (script `upload-photos-replace.js`)
- [ ] Lancer `reclassify.js` pour appliquer collections + styles
- [ ] Lancer `add-descriptions.js` pour appliquer les descriptions
- [ ] Remplir la fiche "À propos — Artiste" (bio, photos, téléphone, Instagram)
- [ ] Cocher `featured` sur 3-5 œuvres paysage pour le hero
- [ ] Connecter GitHub → Netlify (déploiement auto)
- [ ] Vérifier que le compteur affiche 59 (pas de doublons)

---

*Dernière mise à jour : avril 2026*
