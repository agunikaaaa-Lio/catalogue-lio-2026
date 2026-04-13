/**
 * Script d'import des œuvres depuis Notion → Sanity
 * Usage: node scripts/import-notion.js
 * Prérequis: SANITY_PROJECT_ID et SANITY_TOKEN dans l'environnement
 */

const {createClient} = require('@sanity/client')

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID || 'vcj9p49g',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_TOKEN,
  useCdn: false,
})

const artworks = [
  {titre: 'Abstract Girl', collection: ['Street Art'], ambiance: ['Urbain', 'Féminin'], couleurs: ['Rose', 'Gris', 'Noir'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 975, statut: 'Disponible', style: ['Figuratif', 'Dripping']},
  {titre: 'Abstraction Phoceene', collection: ['Villes'], ambiance: ['Méditerranéen', 'Lumineux'], couleurs: ['Bleu', 'Blanc', 'Ocre'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, statut: 'Disponible', style: ['Abstrait', 'Texturé']},
  {titre: 'Avo Swing', collection: ['Golf'], ambiance: ['Sport', 'Dynamique'], couleurs: ['Vert', 'Blanc', 'Bleu'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, statut: 'Disponible', style: ['Figuratif', 'Mouvement']},
  {titre: 'Blue Dream', collection: ['Point Rose'], ambiance: ['Onirique', 'Doux'], couleurs: ['Bleu Klein', 'Blanc', 'Rose'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1890, prixPromo: 1450, statut: 'Disponible', style: ['Abstrait', 'Dripping']},
  {titre: 'Cara', collection: ['Street Art'], ambiance: ['Glamour', 'Urbain'], couleurs: ['Multicolore', 'Gris'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 975, statut: 'Disponible', style: ['Portrait', 'Pop Art']},
  {titre: 'Cara Street', collection: ['Street Art'], ambiance: ['Glamour', 'Rebelle'], couleurs: ['Rose', 'Bleu', 'Multicolore'], dimensions: '130x97cm', format: '60F', prixCatalogue: 3450, prixPromo: 1035, statut: 'Disponible', style: ['Portrait', 'Graffiti']},
  {titre: 'Cigar Lion', collection: ['Art Brut'], ambiance: ['Puissant', 'Luxe'], couleurs: ['Rouge', 'Or', 'Blanc'], dimensions: '130x97cm', format: '60F', prixCatalogue: 3450, prixPromo: 1035, statut: 'Disponible', style: ['Animalier', 'Sculptural']},
  {titre: 'Cigar Tiger', collection: ['Art Brut'], ambiance: ['Sauvage', 'Chic'], couleurs: ['Jaune', 'Or', 'Violet'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 975, statut: 'Disponible', style: ['Animalier', 'Expressif']},
  {titre: 'Colorful Beauty', collection: ['Street Art'], ambiance: ['Élégant', 'Mystérieux'], couleurs: ['Noir', 'Argent', 'Rose'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 975, statut: 'Disponible', style: ['Portrait', 'Dripping']},
  {titre: 'CR7 Legend', collection: ['Street Art'], ambiance: ['Sport', 'Puissant'], couleurs: ['Noir', 'Blanc', 'Gris'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2450, prixPromo: 1225, statut: 'Disponible', style: ['Figuratif', 'Mouvement']},
  {titre: 'Crown Goal', collection: ['Golf'], ambiance: ['Sport', 'Luxe'], couleurs: ['Noir', 'Blanc', 'Or'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, statut: 'Disponible', style: ['Figuratif', 'Street Art']},
  {titre: 'Cryptwo The Holder', collection: ['Art Brut'], ambiance: ['Geek', 'Cosmique'], couleurs: ['Multicolore', 'Noir'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2450, prixPromo: 735, statut: 'Disponible', style: ['Pop Art', 'Collage']},
  {titre: 'Dreams in Black', collection: ['Street Art'], ambiance: ['Onirique', 'Sombre'], couleurs: ['Noir', 'Blanc', 'Rose'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2450, statut: 'Disponible', style: ['Abstrait', 'Dripping']},
  {titre: 'Drip Eyes', collection: ['Street Art'], ambiance: ['Hypnotique', 'Féminin'], couleurs: ['Noir', 'Blanc', 'Rose'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2450, prixPromo: 1225, statut: 'Disponible', style: ['Portrait', 'Dripping']},
  {titre: 'Drip Side', collection: ['Street Art'], ambiance: ['Introspectif', 'Brut'], couleurs: ['Rose', 'Gris', 'Noir'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 780, statut: 'Disponible', style: ['Portrait', 'Abstrait']},
  {titre: 'Flower', collection: ['Point Rose'], ambiance: ['Doux', 'Printanier'], couleurs: ['Rose', 'Vert', 'Blanc'], dimensions: '92x73cm', format: '30F', prixCatalogue: 1690, prixPromo: 1250, statut: 'Disponible', style: ['Figuratif', 'Floral']},
  {titre: 'Flying to the Art', collection: ['Art Brut'], ambiance: ['Héroïque', 'Libre'], couleurs: ['Bleu Ciel', 'Multicolore'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2450, prixPromo: 1470, statut: 'Disponible', style: ['Figuratif', 'Pop Art']},
  {titre: 'Focus', collection: ['Street Art'], ambiance: ['Intense', 'Féminin'], couleurs: ['Multicolore', 'Beige', 'Rose'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 780, statut: 'Disponible', style: ['Portrait', 'Mixte']},
  {titre: 'Fusion Citadine', collection: ['Villes'], ambiance: ['Urbain', 'Brut'], couleurs: ['Gris', 'Rose', 'Noir'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, statut: 'Disponible', style: ['Abstrait', 'Texturé']},
  {titre: 'Go', collection: ['Art Brut'], ambiance: ['Décalé', 'Fun'], couleurs: ['Multicolore', 'Bleu', 'Vert'], dimensions: '81x65cm', format: '25F', prixCatalogue: 1250, statut: 'Disponible', style: ['Art Brut', 'Graffiti']},
  {titre: 'Golden Eyes', collection: ['Street Art'], ambiance: ['Envoutant', 'Luxe'], couleurs: ['Or', 'Violet', 'Multicolore'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, statut: 'Disponible', style: ['Portrait', 'Expressif']},
  {titre: 'Golf Girl Street', collection: ['Golf'], ambiance: ['Sport', 'Fun'], couleurs: ['Vert', 'Argent', 'Bleu'], dimensions: '130x97cm', format: '60F', prixCatalogue: 3450, prixPromo: 1035, statut: 'Disponible', style: ['Portrait', 'Figuratif']},
  {titre: 'Golf Magnum', collection: ['Golf'], ambiance: ['Sport', 'Chic'], couleurs: ['Noir', 'Or', 'Vert'], dimensions: '92x73cm', format: '30F', prixCatalogue: 1650, statut: 'Disponible', style: ['Figuratif', 'Pop Art']},
  {titre: 'Golf Or Die 007', collection: ['Golf'], ambiance: ['Sport', 'Luxe'], couleurs: ['Noir', 'Rouge', 'Or'], dimensions: '116x81cm', format: '50F', prixCatalogue: 2450, statut: 'Disponible', style: ['Figuratif', 'Cinéma']},
  {titre: 'Golf Run', collection: ['Golf'], ambiance: ['Sport', 'Dynamique'], couleurs: ['Vert', 'Blanc', 'Bleu'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, statut: 'Disponible', style: ['Figuratif', 'Mouvement']},
  {titre: 'Golf Star', collection: ['Golf'], ambiance: ['Sport', 'Nocturne'], couleurs: ['Bleu', 'Noir', 'Rose'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2450, statut: 'Disponible', style: ['Figuratif', 'Street Art']},
  {titre: 'Gotham City', collection: ['Villes'], ambiance: ['Sombre', 'Cinématique'], couleurs: ['Noir', 'Gris', 'Blanc'], dimensions: '92x73cm', format: '30F', prixCatalogue: 1650, statut: 'Disponible', style: ['Figuratif', 'Urbain']},
  {titre: 'Hippie Chic', collection: ['Street Art'], ambiance: ['Festif', 'Bohème'], couleurs: ['Multicolore', 'Rose', 'Turquoise'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, prixPromo: 975, statut: 'Disponible', style: ['Portrait', 'Pop Art']},
  {titre: 'Japan Drip', collection: ['Street Art'], ambiance: ['Zen', 'Contrasté'], couleurs: ['Rouge', 'Noir', 'Blanc'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, statut: 'Disponible', style: ['Abstrait', 'Dripping']},
  {titre: 'Japan Flower', collection: ['Street Art'], ambiance: ['Zen', 'Féminin'], couleurs: ['Noir', 'Rose', 'Argent'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2450, prixPromo: 980, statut: 'Disponible', style: ['Portrait', 'Floral']},
  {titre: 'Jordan 2x2', collection: ['Street Art'], ambiance: ['Sport', 'Monumental'], couleurs: ['Noir', 'Blanc', 'Gris'], dimensions: '200x160cm', format: '80F (double)', prixCatalogue: 5900, prixPromo: 1365, statut: 'Disponible', style: ['Figuratif', 'Mouvement']},
  {titre: 'Kings Drive', collection: ['Golf'], ambiance: ['Sport', 'Street'], couleurs: ['Noir', 'Blanc', 'Rose'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, statut: 'Disponible', style: ['Figuratif', 'Street Art']},
  {titre: 'Klein Kid', collection: ['Art Brut'], ambiance: ['Enfantin', 'Joyeux'], couleurs: ['Bleu Klein', 'Jaune', 'Rose'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1890, statut: 'Disponible', style: ['Art Brut', 'Pop Art']},
  {titre: 'Klein Time', collection: ['Point Rose'], ambiance: ['Onirique', 'Luxe'], couleurs: ['Bleu Klein', 'Rose', 'Blanc'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1890, prixPromo: 1450, statut: 'Disponible', style: ['Abstrait', 'Pop Art']},
  {titre: 'LA Girl', collection: ['Street Art'], ambiance: ['Californien', 'Glamour'], couleurs: ['Multicolore', 'Rose', 'Bleu'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, statut: 'Disponible', style: ['Portrait', 'Graffiti']},
  {titre: 'Long Drive', collection: ['Golf'], ambiance: ['Sport', 'Nocturne'], couleurs: ['Bleu', 'Noir', 'Rose'], dimensions: '92x98cm', format: 'Carré ~92', prixCatalogue: 2150, statut: 'Disponible', style: ['Figuratif', 'Street Art']},
  {titre: 'Multi Cheary', collection: ['Street Art'], ambiance: ['Joyeux', 'Féminin'], couleurs: ['Rose', 'Noir', 'Jaune'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 585, statut: 'Disponible', style: ['Portrait', 'Pop Art']},
  {titre: 'Never 3 Putt', collection: ['Golf'], ambiance: ['Sport', 'Fun'], couleurs: ['Multicolore', 'Jaune', 'Rouge'], dimensions: '130x97cm', format: '60F', prixCatalogue: 3450, statut: 'Disponible', style: ['Art Brut', 'Graffiti']},
  {titre: 'Nuit en Mouvement', collection: ['Villes'], ambiance: ['Nocturne', 'Fluide'], couleurs: ['Bleu', 'Noir', 'Violet'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, statut: 'Disponible', style: ['Abstrait', 'Texturé']},
  {titre: 'NYC Bridge', collection: ['Villes'], ambiance: ['Urbain', 'Cinématique'], couleurs: ['Gris', 'Bleu', 'Ocre'], dimensions: '280x220cm', format: 'Monumental', prixCatalogue: 8500, statut: 'Disponible', style: ['Figuratif', 'Monumental']},
  {titre: 'Palm Eyes', collection: ['Street Art'], ambiance: ['Tropical', 'Envoutant'], couleurs: ['Multicolore', 'Violet', 'Or'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 780, statut: 'Disponible', style: ['Portrait', 'Expressif']},
  {titre: 'Picsou Art Brut', collection: ['Art Brut'], ambiance: ['Fun', 'Décalé'], couleurs: ['Rose', 'Bleu', 'Multicolore'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, statut: 'Disponible', style: ['Pop Art', 'Graffiti']},
  {titre: 'Picsou SK8', collection: ['Art Brut'], ambiance: ['Fun', 'Street'], couleurs: ['Orange', 'Multicolore', 'Noir'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2450, prixPromo: 735, statut: 'Disponible', style: ['Pop Art', 'Graffiti']},
  {titre: 'Pink Drive', collection: ['Point Rose'], ambiance: ['Sport', 'Féminin'], couleurs: ['Rose', 'Noir', 'Blanc'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1890, prixPromo: 1450, statut: 'Disponible', style: ['Figuratif', 'Dripping']},
  {titre: 'Poker Angel', collection: ['Art Brut'], ambiance: ['Ludique', 'Décalé'], couleurs: ['Multicolore', 'Rose', 'Jaune'], dimensions: '130x97cm', format: '60F', prixCatalogue: 3450, prixPromo: 1035, statut: 'Disponible', style: ['Figuratif', 'Graffiti']},
  {titre: 'RF Legend', collection: ['Street Art'], ambiance: ['Sport', 'Élégant'], couleurs: ['Noir', 'Blanc', 'Gris'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 1365, statut: 'Disponible', style: ['Figuratif', 'Mouvement']},
  {titre: 'Rock Angel', collection: ['Art Brut'], ambiance: ['Rebelle'], couleurs: ['Gris', 'Noir', 'Rose'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2450, prixPromo: 735, statut: 'Disponible', style: ['Figuratif', 'Street Art']},
  {titre: 'Rory Swing 1x1', collection: ['Point Rose'], ambiance: ['Sport', 'Dynamique'], couleurs: ['Noir', 'Blanc', 'Vert'], dimensions: '100x100cm', format: 'Carré 100', prixCatalogue: 2490, prixPromo: 1950, statut: 'Disponible', style: ['Figuratif', 'Mouvement']},
  {titre: 'Rose 40', collection: ['Street Art'], ambiance: ['Féminin', 'Romantique'], couleurs: ['Rose', 'Noir', 'Blanc'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, statut: 'Disponible', style: ['Portrait', 'Floral']},
  {titre: 'Rugby Legend', collection: ['Street Art'], ambiance: ['Sport', 'Puissant'], couleurs: ['Noir', 'Blanc', 'Gris'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 975, statut: 'Disponible', style: ['Figuratif', 'Mouvement']},
  {titre: 'Sillage Urbain', collection: ['Villes'], ambiance: ['Urbain', 'Fluide'], couleurs: ['Gris', 'Bleu', 'Noir'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, statut: 'Disponible', style: ['Abstrait', 'Texturé']},
  {titre: 'Sk8 and the City', collection: ['Street Art'], ambiance: ['Urbain', 'Fun'], couleurs: ['Multicolore', 'Rose', 'Bleu'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, statut: 'Disponible', style: ['Figuratif', 'Graffiti']},
  {titre: 'Smiley', collection: ['Street Art'], ambiance: ['Joyeux', 'Coloré'], couleurs: ['Multicolore', 'Gris'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 975, statut: 'Disponible', style: ['Portrait', 'Pop Art']},
  {titre: 'Street Rose', collection: ['Street Art'], ambiance: ['Féminin', 'Urbain'], couleurs: ['Rose', 'Noir', 'Gris'], dimensions: '116x89cm', format: '50P', prixCatalogue: 2650, statut: 'Disponible', style: ['Portrait', 'Graffiti']},
  {titre: 'Superpeace', collection: ['Art Brut'], ambiance: ['Zen', 'Coloré'], couleurs: ['Vert', 'Orange', 'Bleu Ciel'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 975, statut: 'Disponible', style: ['Figuratif', 'Pop Art']},
  {titre: 'Tyson Legend', collection: ['Street Art'], ambiance: ['Sport', 'Puissant'], couleurs: ['Noir', 'Blanc', 'Gris'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 975, statut: 'Disponible', style: ['Figuratif', 'Mouvement']},
  {titre: 'Vibrations Urbaines', collection: ['Villes'], ambiance: ['Urbain', 'Vivant'], couleurs: ['Multicolore', 'Gris', 'Bleu'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, statut: 'Disponible', style: ['Abstrait', 'Texturé']},
  {titre: 'Wine Lover', collection: ['Art Brut'], ambiance: ['Chic', 'Décalé'], couleurs: ['Rose', 'Violet', 'Multicolore'], dimensions: '130x97cm', format: '60F', prixCatalogue: 3450, prixPromo: 1035, statut: 'Disponible', style: ['Animalier', 'Pop Art']},
  {titre: 'Wonder Woman Meditation', collection: ['Art Brut'], ambiance: ['Zen', 'Héroïque'], couleurs: ['Bleu Ciel', 'Rose', 'Multicolore'], dimensions: '100x81cm', format: '40F', prixCatalogue: 1950, prixPromo: 975, statut: 'Disponible', style: ['Figuratif', 'Pop Art']},
]

async function importArtworks() {
  console.log(`\n🎨 Import de ${artworks.length} œuvres vers Sanity...\n`)

  let success = 0
  let errors = 0

  for (const artwork of artworks) {
    try {
      const doc = {
        _type: 'artwork',
        ...artwork,
        annee: 2026,
        featured: false,
      }
      await client.create(doc)
      console.log(`  ✅ ${artwork.titre}`)
      success++
    } catch (err) {
      console.error(`  ❌ ${artwork.titre}: ${err.message}`)
      errors++
    }
  }

  console.log(`\n─────────────────────────────`)
  console.log(`✅ ${success} œuvres importées`)
  if (errors > 0) console.log(`❌ ${errors} erreurs`)
  console.log(`\nRendez-vous sur votre Sanity Studio pour ajouter les photos !`)
}

importArtworks().catch(console.error)
