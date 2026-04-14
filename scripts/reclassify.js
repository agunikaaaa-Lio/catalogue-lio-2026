/**
 * Reclassifie les 59 œuvres sur deux axes :
 *   collection = sujet/thème
 *   style      = technique picturale
 *
 * Usage: SANITY_TOKEN=skXXX node scripts/reclassify.js
 */

const {createClient} = require('@sanity/client')

const sanity = createClient({
  projectId:  'vcj9p49g',
  dataset:    'production',
  apiVersion: '2024-01-01',
  token:      process.env.SANITY_TOKEN,
  useCdn:     false,
})

// ─── CLASSIFICATION ────────────────────────────────────────────────────────
// collection : ['Golf & Sport' | 'Féminin' | 'Villes & Urbain' | 'Icônes' | 'Nature & Floral']
// style      : ['Dripping' | 'Peinture au couteau' | 'Street Art / Graffiti' | 'Pop Art' | 'Figuratif']

const CLASSIFICATION = {

  'Abstract Girl':         { collection: ['Féminin'],                        style: ['Street Art / Graffiti', 'Figuratif'] },
  'Abstraction Phoceene':  { collection: ['Villes & Urbain'],                 style: ['Figuratif'] },
  'Avo Swing':             { collection: ['Golf & Sport'],                    style: ['Figuratif'] },
  'Blue Dream':            { collection: ['Golf & Sport'],                    style: ['Dripping'] },
  'CR7 Legend':            { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Figuratif'] },
  'Cara':                  { collection: ['Féminin'],                         style: ['Dripping', 'Figuratif'] },
  'Cara Street':           { collection: ['Féminin'],                         style: ['Street Art / Graffiti', 'Figuratif'] },
  'Cigar Lion':            { collection: ['Icônes'],                          style: ['Figuratif', 'Pop Art'] },
  'Cigar Tiger':           { collection: ['Icônes'],                          style: ['Figuratif', 'Pop Art'] },
  'Colorful Beauty':       { collection: ['Féminin'],                         style: ['Peinture au couteau', 'Figuratif'] },
  'Crown Goal':            { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Pop Art'] },
  'Cryptwo The Holder':    { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Pop Art'] },
  'Dreams in Black':       { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Pop Art'] },
  'Drip Eyes':             { collection: ['Féminin'],                         style: ['Dripping'] },
  'Drip Side':             { collection: ['Féminin'],                         style: ['Dripping'] },
  'Flower':                { collection: ['Nature & Floral', 'Golf & Sport'], style: ['Peinture au couteau'] },
  'Flying to the Art':     { collection: ['Icônes'],                          style: ['Figuratif', 'Pop Art'] },
  'Focus':                 { collection: ['Féminin'],                         style: ['Street Art / Graffiti', 'Figuratif'] },
  'Fusion Citadine':       { collection: ['Villes & Urbain'],                 style: ['Figuratif'] },
  'Go':                    { collection: ['Icônes', 'Golf & Sport'],          style: ['Street Art / Graffiti', 'Pop Art'] },
  'Golden Eyes':           { collection: ['Féminin'],                         style: ['Dripping'] },
  'Golf Girl Street':      { collection: ['Golf & Sport', 'Féminin'],         style: ['Street Art / Graffiti', 'Figuratif'] },
  'Golf Magnum':           { collection: ['Golf & Sport'],                    style: ['Street Art / Graffiti', 'Figuratif'] },
  'Golf Or Die 007':       { collection: ['Golf & Sport', 'Icônes'],          style: ['Figuratif', 'Pop Art'] },
  'Golf Run':              { collection: ['Golf & Sport', 'Villes & Urbain'], style: ['Figuratif'] },
  'Golf Star':             { collection: ['Golf & Sport'],                    style: ['Street Art / Graffiti'] },
  'Gotham City':           { collection: ['Villes & Urbain', 'Icônes'],       style: ['Figuratif', 'Pop Art'] },
  'Hippie Chic':           { collection: ['Féminin'],                         style: ['Dripping'] },
  'Japan Drip':            { collection: ['Féminin'],                         style: ['Dripping'] },
  'Japan Flower':          { collection: ['Nature & Floral'],                 style: ['Peinture au couteau', 'Street Art / Graffiti'] },
  'Jordan 2x2':            { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Figuratif'] },
  'Kings Drive':           { collection: ['Golf & Sport'],                    style: ['Street Art / Graffiti'] },
  'Klein Kid':             { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Pop Art'] },
  'Klein Time':            { collection: ['Icônes'],                          style: ['Street Art / Graffiti'] },
  'LA Girl':               { collection: ['Féminin', 'Villes & Urbain'],      style: ['Figuratif', 'Pop Art'] },
  'Long Drive':            { collection: ['Golf & Sport'],                    style: ['Street Art / Graffiti', 'Peinture au couteau'] },
  'Multi Cheary':          { collection: ['Féminin'],                         style: ['Figuratif'] },
  'NYC Bridge':            { collection: ['Villes & Urbain'],                 style: ['Peinture au couteau', 'Figuratif'] },
  'Never 3 Putt':          { collection: ['Golf & Sport', 'Icônes'],          style: ['Street Art / Graffiti', 'Pop Art'] },
  'Nuit en Mouvement':     { collection: ['Villes & Urbain'],                 style: ['Figuratif'] },
  'Palm Eyes':             { collection: ['Féminin'],                         style: ['Street Art / Graffiti', 'Figuratif'] },
  'Picsou Art Brut':       { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Pop Art'] },
  'Picsou SK8':            { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Pop Art'] },
  'Pink Drive':            { collection: ['Golf & Sport'],                    style: ['Peinture au couteau'] },
  'Poker Angel':           { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Pop Art'] },
  'RF Legend':             { collection: ['Golf & Sport', 'Icônes'],          style: ['Street Art / Graffiti', 'Figuratif'] },
  'Rock Angel':            { collection: ['Icônes'],                          style: ['Figuratif', 'Pop Art'] },
  'Rory Swing 1x1':        { collection: ['Golf & Sport'],                    style: ['Figuratif'] },
  'Rose 40':               { collection: ['Nature & Floral'],                 style: ['Peinture au couteau'] },
  'Rugby Legend':          { collection: ['Icônes', 'Golf & Sport'],          style: ['Figuratif'] },
  'Sillage Urbain':        { collection: ['Villes & Urbain'],                 style: ['Figuratif'] },
  'Sk8 and the City':      { collection: ['Villes & Urbain'],                 style: ['Figuratif', 'Street Art / Graffiti'] },
  'Smiley':                { collection: ['Féminin'],                         style: ['Dripping', 'Figuratif'] },
  'Street Rose':           { collection: ['Nature & Floral'],                 style: ['Street Art / Graffiti'] },
  'Superpeace':            { collection: ['Icônes'],                          style: ['Figuratif', 'Pop Art'] },
  'Tyson Legend':          { collection: ['Icônes'],                          style: ['Street Art / Graffiti', 'Figuratif'] },
  'Vibrations Urbaines':   { collection: ['Villes & Urbain'],                 style: ['Peinture au couteau', 'Figuratif'] },
  'Wine Lover':            { collection: ['Icônes'],                          style: ['Figuratif', 'Pop Art'] },
  'Wonder Woman Meditation': { collection: ['Icônes'],                        style: ['Figuratif', 'Pop Art'] },
}

// ─── MAIN ──────────────────────────────────────────────────────────────────
async function main() {
  if (!process.env.SANITY_TOKEN) { console.error('❌ SANITY_TOKEN manquant'); process.exit(1) }

  const artworks = await sanity.fetch(`*[_type == "artwork"] | order(titre asc) {_id, titre}`)
  console.log(`\n🎨 Reclassification — ${artworks.length} œuvres\n` + '─'.repeat(55))

  let ok = 0, missing = 0

  for (const art of artworks) {
    const data = CLASSIFICATION[art.titre]
    if (!data) {
      console.log(`  ⚠️  Pas de classification pour : "${art.titre}"`)
      missing++
      continue
    }
    await sanity.patch(art._id).set({
      collection: data.collection,
      style:      data.style,
    }).commit()
    console.log(`  ✅ ${art.titre.padEnd(30)} col: ${data.collection.join(', ')} · style: ${data.style.join(', ')}`)
    ok++
  }

  console.log('\n' + '─'.repeat(55))
  console.log(`✅ ${ok} œuvres reclassifiées`)
  if (missing) console.log(`⚠️  ${missing} sans correspondance`)
  console.log('\n🎉 Terminé !')
}

main().catch(err => { console.error('\n❌', err.message); process.exit(1) })
