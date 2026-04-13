/**
 * Script d'upload automatique des photos Drive → Sanity
 *
 * Prérequis :
 *   npm install @sanity/client node-fetch form-data
 *
 * Usage :
 *   GOOGLE_API_KEY=AIzaXXX SANITY_TOKEN=skXXX node scripts/upload-photos.js
 */

const {createClient} = require('@sanity/client')
const fetch = (...args) => import('node-fetch').then(({default: f}) => f(...args))
const FormData = require('form-data')

// ─── CONFIG ──────────────────────────────────────────────────────────────────
const DRIVE_FOLDER_ID  = '1KS2qd05SqwzT96_piENQivMGzWpKLx2d'
const GOOGLE_API_KEY   = process.env.GOOGLE_API_KEY
const SANITY_PROJECT   = 'vcj9p49g'
const SANITY_DATASET   = 'production'
const SANITY_TOKEN     = process.env.SANITY_TOKEN

const sanity = createClient({
  projectId: SANITY_PROJECT,
  dataset:   SANITY_DATASET,
  apiVersion: '2024-01-01',
  token:     SANITY_TOKEN,
  useCdn:    false,
})

// ─── Normalise un nom de fichier pour matcher avec un titre d'œuvre ───────────
function normalize(str) {
  return str
    .toLowerCase()
    .replace(/\.(jpeg|jpg|png|webp)$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
}

// ─── Récupère la liste des fichiers dans le dossier Drive ────────────────────
async function getDriveFiles() {
  console.log('📂 Récupération des fichiers Google Drive...')
  const url = `https://www.googleapis.com/drive/v3/files`
    + `?q='${DRIVE_FOLDER_ID}'+in+parents+and+trashed=false`
    + `&fields=files(id,name,mimeType,size)`
    + `&pageSize=100`
    + `&key=${GOOGLE_API_KEY}`

  const res  = await fetch(url)
  const data = await res.json()

  if (data.error) throw new Error(`Drive API: ${data.error.message}`)
  console.log(`  → ${data.files.length} fichiers trouvés\n`)
  return data.files
}

// ─── Pause ───────────────────────────────────────────────────────────────────
const sleep = ms => new Promise(r => setTimeout(r, ms))

// ─── Télécharge un fichier depuis Drive (avec retry + gestion 403) ───────────
async function downloadFile(fileId, attempt = 1) {
  const url = `https://www.googleapis.com/drive/v3/files/${fileId}`
    + `?alt=media&key=${GOOGLE_API_KEY}`

  const res = await fetch(url, {
    headers: {'User-Agent': 'Mozilla/5.0'},
    redirect: 'follow',
  })

  // Google Drive renvoie parfois une page de confirmation pour les gros fichiers
  if (res.status === 403 && attempt <= 4) {
    const waitMs = attempt * 3000  // 3s, 6s, 9s, 12s
    process.stdout.write(`(attente ${waitMs/1000}s) `)
    await sleep(waitMs)
    return downloadFile(fileId, attempt + 1)
  }

  if (!res.ok) throw new Error(`Download failed: ${res.status}`)

  // Gère la réponse selon la version de node-fetch disponible
  if (typeof res.arrayBuffer === 'function') {
    const ab = await res.arrayBuffer()
    return Buffer.from(ab)
  }
  return res.buffer()
}

// ─── Upload un buffer vers Sanity Assets ─────────────────────────────────────
async function uploadToSanity(buffer, filename) {
  const asset = await sanity.assets.upload('image', buffer, {
    filename,
    contentType: 'image/jpeg',
  })
  return asset._id
}

// ─── Récupère toutes les œuvres dans Sanity ──────────────────────────────────
async function getArtworks() {
  return sanity.fetch(`*[_type == "artwork"] | order(titre asc) {_id, titre, "hasPhoto": defined(photo)}`)
}

// ─── Supprime les doublons sans photo ────────────────────────────────────────
async function deleteDuplicatesWithoutPhoto() {
  const all = await sanity.fetch(`*[_type == "artwork"] | order(_createdAt asc) {_id, titre, "hasPhoto": defined(photo)}`)

  // Groupe par titre
  const byTitre = {}
  for (const doc of all) {
    if (!byTitre[doc.titre]) byTitre[doc.titre] = []
    byTitre[doc.titre].push(doc)
  }

  const toDelete = []
  for (const [titre, docs] of Object.entries(byTitre)) {
    if (docs.length <= 1) continue
    // Garde celui avec photo en priorité, sinon le plus récent
    const withPhoto = docs.filter(d => d.hasPhoto)
    const toKeep   = withPhoto.length ? withPhoto[0]._id : docs[docs.length - 1]._id
    docs.forEach(d => { if (d._id !== toKeep) toDelete.push(d._id) })
  }

  if (!toDelete.length) {
    console.log('  Aucun doublon trouvé ✅')
    return
  }

  console.log(`  ${toDelete.length} doublons à supprimer...`)
  for (const id of toDelete) {
    await sanity.delete(id)
  }
  console.log(`  ✅ ${toDelete.length} doublons supprimés`)
}

// ─── Programme principal ─────────────────────────────────────────────────────
async function main() {
  if (!GOOGLE_API_KEY) { console.error('❌ GOOGLE_API_KEY manquant'); process.exit(1) }
  if (!SANITY_TOKEN)   { console.error('❌ SANITY_TOKEN manquant');   process.exit(1) }

  console.log('🎨 Upload des photos Drive → Sanity\n')
  console.log('─'.repeat(50))

  // Supprime d'abord les doublons
  console.log('\n🧹 Nettoyage des doublons...')
  await deleteDuplicatesWithoutPhoto()

  const [driveFiles, artworks] = await Promise.all([getDriveFiles(), getArtworks()])

  console.log(`📋 ${artworks.length} œuvres dans Sanity\n`)
  console.log('─'.repeat(50))

  let success = 0, skipped = 0, errors = 0

  for (const file of driveFiles) {
    const fileNorm = normalize(file.name)

    // Cherche l'œuvre correspondante par nom normalisé
    const artwork = artworks.find(a => normalize(a.titre) === fileNorm)

    if (!artwork) {
      console.log(`  ⚠️  Pas de correspondance : "${file.name}"`)
      skipped++
      continue
    }

    if (artwork.hasPhoto) {
      console.log(`  ⏭️  Photo déjà présente : ${artwork.titre}`)
      skipped++
      continue
    }

    try {
      process.stdout.write(`  ⬇️  ${artwork.titre} ... `)

      // Télécharge depuis Drive
      const buffer = await downloadFile(file.id)

      // Upload vers Sanity
      const assetId = await uploadToSanity(buffer, file.name)

      // Associe la photo à l'œuvre
      await sanity.patch(artwork._id).set({
        photo: {
          _type: 'image',
          asset: { _type: 'reference', _ref: assetId },
          alt: artwork.titre,
        }
      }).commit()

      console.log(`✅ OK`)
      success++

    } catch(err) {
      console.log(`❌ ${err.message}`)
      errors++
    }

    // Pause entre chaque téléchargement pour éviter le rate limit Drive
    await sleep(2000)
  }

  console.log('\n' + '─'.repeat(50))
  console.log(`✅ ${success} photos uploadées avec succès`)
  if (skipped > 0) console.log(`⏭️  ${skipped} ignorées (déjà présentes ou sans correspondance)`)
  if (errors  > 0) console.log(`❌ ${errors} erreurs`)
  console.log('\n🎉 Photos disponibles dans votre Sanity Studio !')
}

main().catch(err => { console.error('\n❌ Erreur fatale:', err.message); process.exit(1) })
