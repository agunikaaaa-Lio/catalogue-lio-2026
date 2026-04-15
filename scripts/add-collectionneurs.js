/**
 * Ajoute les collectionneurs dans Sanity (cercles hero uniquement).
 * Ces entrées servent à alimenter les petits ronds + compteur dans le hero.
 *
 * Usage: SANITY_TOKEN=skXXX node scripts/add-collectionneurs.js
 *        Ajouter --dry-run pour simuler sans créer
 */

const {createClient} = require('@sanity/client')

const DRY_RUN = process.argv.includes('--dry-run')

const sanity = createClient({
  projectId:  'vcj9p49g',
  dataset:    'production',
  apiVersion: '2024-01-01',
  token:      process.env.SANITY_TOKEN,
  useCdn:     false,
})

// Liste des collectionneurs — ajoutez vos vrais acheteurs ici.
// Les 7 premiers correspondent aux mêmes personnes que les témoignages.
// Vous pouvez en ajouter autant que vous voulez : seuls les 5 premiers
// avec une photo apparaissent en cercles, mais tous comptent dans le total.
const COLLECTIONNEURS = [
  { nom: 'Thomas R.',          ville: 'Lyon',            oeuvre: 'Cigar Lion' },
  { nom: 'Sophie M.',          ville: 'Paris 16e',       oeuvre: 'Cara Street' },
  { nom: 'Frédéric B.',        ville: 'Bordeaux',        oeuvre: 'Golf Or Die 007' },
  { nom: 'Isabelle & Marc D.', ville: 'Aix-en-Provence', oeuvre: 'Jordan 2x2' },
  { nom: 'Camille V.',         ville: 'Marseille',       oeuvre: 'Abstraction Phoceene' },
  { nom: 'Alexandre N.',       ville: 'Genève',          oeuvre: 'Superpeace' },
  { nom: 'Nathalie F.',        ville: 'Biarritz',        oeuvre: 'Rose 40' },
]

async function main() {
  if (!process.env.SANITY_TOKEN) { console.error('❌ SANITY_TOKEN manquant'); process.exit(1) }
  if (DRY_RUN) console.log('🔍 Mode simulation\n')

  console.log(`\n🖼️  Ajout de ${COLLECTIONNEURS.length} collectionneurs\n` + '─'.repeat(50))

  for (const c of COLLECTIONNEURS) {
    if (!DRY_RUN) {
      await sanity.create({
        _type:  'collectionneur',
        nom:    c.nom,
        ville:  c.ville,
        oeuvre: c.oeuvre,
      })
    }
    console.log(`  ✅ ${c.nom} — ${c.oeuvre}`)
  }

  console.log('\n' + '─'.repeat(50))
  console.log(`✅ ${COLLECTIONNEURS.length} collectionneurs ${DRY_RUN ? 'simulés' : 'créés'}`)
  console.log('💡 Va dans Sanity Studio → Collectionneurs pour ajouter les photos portrait')
  console.log('\n🎉 Terminé !')
}

main().catch(err => { console.error('\n❌', err.message); process.exit(1) })
