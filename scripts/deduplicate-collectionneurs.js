/**
 * Supprime les collectionneurs en double dans Sanity.
 * Garde un seul exemplaire par nom, supprime les autres.
 *
 * Usage: SANITY_TOKEN=skXXX node scripts/deduplicate-collectionneurs.js
 *        Ajouter --dry-run pour simuler sans supprimer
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

async function main() {
  if (!process.env.SANITY_TOKEN) { console.error('❌ SANITY_TOKEN manquant'); process.exit(1) }
  if (DRY_RUN) console.log('🔍 Mode simulation\n')

  const items = await sanity.fetch(
    `*[_type == "collectionneur"] { _id, nom } | order(_createdAt asc)`
  )
  console.log(`📦 ${items.length} collectionneurs trouvés\n`)

  const byNom = {}
  for (const c of items) {
    const key = (c.nom || '').trim().toLowerCase()
    ;(byNom[key] = byNom[key] || []).push(c)
  }

  let deleted = 0
  for (const [, docs] of Object.entries(byNom)) {
    if (docs.length <= 1) continue
    const keep   = docs[0]
    const remove = docs.slice(1)
    console.log(`  📌 "${docs[0].nom}" — garde ${keep._id}, supprime ${remove.length}`)
    for (const doc of remove) {
      if (!DRY_RUN) await sanity.delete(doc._id)
      deleted++
    }
  }

  console.log(`\n✅ ${deleted} doublon(s) ${DRY_RUN ? 'détectés (simulation)' : 'supprimés'}`)
  console.log('🎉 Terminé !')
}

main().catch(err => { console.error('\n❌', err.message); process.exit(1) })
