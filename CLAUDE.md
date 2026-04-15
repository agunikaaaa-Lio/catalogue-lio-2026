# Mémoire Claude — Catalogue Lio Settini 2026

## Projet
Site catalogue de vente des œuvres de **Lio Settini** (peintre contemporain, Le Tholonet 13100).
- **Site live** : Netlify (déploiement auto depuis GitHub)
- **Studio Sanity** : https://catalogue-lio.sanity.studio/
- **GitHub** : https://github.com/agunikaaaa-Lio/catalogue-lio-2026
- **Sanity** : projectId `vcj9p49g`, dataset `production`

## ⚠️ RÈGLE DE DÉPLOIEMENT — CRITIQUE
```
Modification index.html  →  git add + git commit + git push  →  Netlify déploie auto
Modification schéma      →  cd studio && npm run deploy      →  OBLIGATOIRE en plus du push
```
**Si on oublie `npm run deploy` après un changement de schéma, le studio en ligne reste sur l'ancienne version.**

## Stack
- Frontend : `index.html` — HTML statique + Tailwind CSS (CDN) + JS vanilla
- CMS : Sanity v3
- Schémas : `studio/schemas/` — artwork, artiste, temoignage, collectionneur

## Schémas Sanity
| Schema | Rôle |
|--------|------|
| `artwork` | 59 œuvres du catalogue |
| `artiste` | Singleton : bio, heroImages (upload direct), nbCollectionneurs |
| `temoignage` | 12 vrais acheteurs avec texte + photo |
| `collectionneur` | Acheteurs pour cercles hero (photo seule) |

## Collections (ordre à respecter partout)
Féminin · Villes & Urbain · Golf & Sport · Icônes · Nature & Floral
(nouvelles collections ajoutées après, ordre alphabétique)

## Styles picturaux
Dripping · Peinture au couteau · Street Art / Graffiti · Pop Art · Figuratif

## Données Sanity — état au 15/04/2026
- ✅ 59/59 œuvres ont leur description (ne pas relancer `add-descriptions.js`)
- ✅ 12 témoignages = vrais acheteurs (ne pas relancer `add-temoignages.js` ni `add-temoignages-2.js` — ils sont fictifs)

### Vrais témoignages en place
David B. (Cat Perignon) · Erin M. (Fallin in) · Jean Sebastien G. (I got you) · Bruno & Sophie L. (Street Ste Victoire) · Mike C. (Rose 40) · Geraldine G. (Abstreet #1) · Vince F. ($$$ dive) · Maddy C. (Beauty Chérie) · Rodolph L. (Air Picsou) · Matthieu D.B. (King Chef) · Jeewon D. (Avo Golf) · Fanny F. (Sky Turtle)

## Bugs connus et solutions

### Bug 1 — `asset->url` null pour nouvelles images
```javascript
// ❌ Peut retourner null :
"photoUrl": photo.asset->url

// ✅ Toujours ajouter aussi :
"photoRef": photo.asset._ref

// ✅ Construire l'URL avec refToUrl() (défini dans index.html) :
function refToUrl(ref, w = 200, h = 200) {
  if (!ref || !ref.startsWith('image-')) return null
  const body = ref.slice(6)
  const lastDash = body.lastIndexOf('-')
  const filename = body.slice(0, lastDash) + '.' + body.slice(lastDash + 1)
  return `https://cdn.sanity.io/images/vcj9p49g/production/${filename}?w=${w}&h=${h}&fm=jpg&fit=crop`
}
```

### Bug 2 — Photos HEIC (iPhone)
Toujours ajouter `?fm=jpg` aux URLs Sanity CDN.

### Bug 3 — `layout: 'tags'` Sanity v3
En Sanity v3, `layout: 'tags'` = champ texte libre (Enter pour confirmer), même avec `options.list`.
→ Pour cases à cocher fiables : utiliser `options.list` **sans** `layout: 'tags'`.

### Bug 4 — scrollIntoView sur élément sticky
```javascript
// ❌ Ne scroll pas si déjà visible :
el.scrollIntoView({ behavior: 'smooth' })

// ✅ Utiliser offsetTop (position dans le flux du document) :
window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' })
// 80px = hauteur du nav fixe (h-20)
```

## Architecture index.html — fonctions clés
| Fonction | Rôle |
|----------|------|
| `sanityFetch(query)` | Wrapper fetch API Sanity |
| `refToUrl(ref, w, h)` | Construit URL CDN depuis `asset._ref` |
| `buildFilters()` | Génère boutons filtres dynamiquement depuis `allArtworks` |
| `initHero()` | Slideshow depuis `artisteData.heroRaw` |
| `loadTemoignages()` | Charge collectionneurs + temoignages + cfg en parallèle |
| `renderArtworks(artworks, grouped)` | Affiche la grille d'œuvres |
| `setFilter(col)` / `setStyle(s)` | Filtre + scroll vers `#catalog` |
| `window._dynamicCollections` | Collections extraites, partagées entre buildFilters et renderArtworks |

## Pour ajouter une nouvelle collection à la liste des cases à cocher
1. Modifier `const COLLECTIONS = [...]` dans `studio/schemas/artwork.ts`
2. `cd studio && npm run deploy`
3. `git add studio/schemas/artwork.ts && git push` (pour sauvegarder sur GitHub)
