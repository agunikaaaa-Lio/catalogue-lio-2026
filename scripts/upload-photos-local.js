/**
 * Upload des photos locales → Sanity
 * Usage: SANITY_TOKEN=skXXX node scripts/upload-photos-local.js
 */

const {createClient} = require('@sanity/client')
const fs   = require('fs')
const path = require('path')

const PHOTOS_DIR   = path.join(__dirname, '../photos')
const SANITY_TOKEN = process.env.SANITY_TOKEN

const sanity = createClient({
  projectId: 'vcj9p49g',
  dataset:   'production',
  apiVersion: '2024-01-01',
  token:     SANITY_TOKEN,
  useCdn:    false,
})

function normalize(str) {
  return str
    .toLowerCase()
    .replace(/\.(jpeg|jpg|png|webp)$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
}

async function main() {
  if (!SANITY_TOKEN) { console.error('❌ SANITY_TOKEN manquant'); process.exit(1) }

  console.log('🎨 Upload des photos locales → Sanity\n')
  console.log('─'.repeat(50))

  // Récupère les œuvres Sanity
  const artworks = await sanity.fetch(
    `*[_type == "artwork"] | order(titre asc) {_id, titre, "hasPhoto": defined(photo)}`
  )
  console.log(`📋 ${artworks.length} œuvres dans Sanity`)

  // Lit les fichiers du dossier photos/
  const files = fs.readdirSync(PHOTOS_DIR)
    .filter(f => /\.(jpeg|jpg|png|webp)$/i.test(f))

  console.log(`📂 ${files.length} photos trouvées dans /photos\n`)
  console.log('─'.repeat(50))

  let success = 0, skipped = 0, errors = 0

  for (const filename of files) {
    const artwork = artworks.find(a => normalize(a.titre) === normalize(filename))

    if (!artwork) {
      console.log(`  ⚠️  Pas de correspondance : "${filename}"`)
      skipped++
      continue
    }

    if (artwork.hasPhoto) {
      console.log(`  ⏭️  Déjà présente : ${artwork.titre}`)
      skipped++
      continue
    }

    try {
      process.stdout.write(`  ⬆️  ${artwork.titre} ... `)

      const filePath = path.join(PHOTOS_DIR, filename)
      const buffer   = fs.readFileSync(filePath)

      // Upload l'image dans Sanity
      const asset = await sanity.assets.upload('image', buffer, {
        filename,
        contentType: 'image/jpeg',
      })

      // Associe la photo à l'œuvre
      await sanity.patch(artwork._id).set({
        photo: {
          _type: 'image',
          asset: { _type: 'reference', _ref: asset._id },
          alt: artwork.titre,
        }
      }).commit()

      console.log('✅ OK')
      success++

    } catch(err) {
      console.log(`❌ ${err.message}`)
      errors++
    }
  }

  console.log('\n' + '─'.repeat(50))
  console.log(`✅ ${success} photos uploadées`)
  if (skipped > 0) console.log(`⏭️  ${skipped} ignorées (déjà présentes ou sans correspondance)`)
  if (errors  > 0) console.log(`❌ ${errors} erreurs`)
  console.log('\n🎉 Terminé !')
}

main().catch(err => { console.error('\n❌ Erreur:', err.message); process.exit(1) })
