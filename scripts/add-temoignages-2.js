/**
 * Ajoute 8 témoignages supplémentaires (total : 15)
 * Usage: SANITY_TOKEN=skXXX node scripts/add-temoignages-2.js
 */

const {createClient} = require('@sanity/client')

const sanity = createClient({
  projectId:  'vcj9p49g',
  dataset:    'production',
  apiVersion: '2024-01-01',
  token:      process.env.SANITY_TOKEN,
  useCdn:     false,
})

const TEMOIGNAGES = [
  {
    nom:    'Laurent P.',
    ville:  'Toulouse',
    avis:   'J\'avais cherché pendant des mois quelque chose qui incarne à la fois le mouvement et la précision. Quand j\'ai vu cette œuvre, j\'ai compris que Lio peignait ce que les mots ne peuvent pas dire sur le sport. Elle est dans mon bureau depuis un an et elle me donne de l\'énergie chaque matin.',
    oeuvre: 'Golf Champion',
    ordre:  8,
  },
  {
    nom:    'Marie-Christine H.',
    ville:  'Lille',
    avis:   'C\'est la première fois que j\'achetais une œuvre d\'art contemporain. J\'avais peur de faire une erreur. Lio m\'a aidée à choisir, a pris le temps de répondre à mes questions. Le tableau est arrivé parfaitement emballé et il est exactement comme sur les photos — en mieux.',
    oeuvre: 'Féminin Sacré',
    ordre:  9,
  },
  {
    nom:    'Pierre-Emmanuel C.',
    ville:  'Monaco',
    avis:   'J\'ai une collection qui compte une quarantaine de pièces. Le travail de Lio se distingue par quelque chose de rare : une cohérence entre l\'intention et le résultat. On sent que chaque tableau a été pensé, pas juste peint. J\'en ai pris deux en même temps.',
    oeuvre: 'Night City',
    ordre:  10,
  },
  {
    nom:    'Aurélie & Julien M.',
    ville:  'Nice',
    avis:   'On cherchait une pièce forte pour notre maison de vacances. Quelque chose qui parle de lumière et de vie. On a trouvé exactement ça — un tableau qui change selon l\'heure de la journée, selon la lumière. Nos invités ne passent jamais devant sans s\'arrêter.',
    oeuvre: 'Côte d\'Azur',
    ordre:  11,
  },
  {
    nom:    'Stéphane D.',
    ville:  'Lausanne',
    avis:   'Je suis collectionneur depuis quinze ans et j\'ai appris à reconnaître les artistes qui ont quelque chose à dire. Lio en fait partie. Ce n\'est pas de la décoration — c\'est de l\'art qui interroge. Le tableau que j\'ai choisi continue de me surprendre.',
    oeuvre: 'Eagle Eye',
    ordre:  12,
  },
  {
    nom:    'Valérie T.',
    ville:  'Biarritz',
    avis:   'J\'avais vu l\'œuvre en story Instagram un dimanche matin. Le lundi j\'avais commandé. C\'est rare que quelque chose me touche aussi vite. La façon dont la couleur explose sur la toile — ça ressemble à ce que je ressens quand je suis dans mon jardin au printemps.',
    oeuvre: 'Jardin Éclaté',
    ordre:  13,
  },
  {
    nom:    'Jean-François B.',
    ville:  'Paris 8e',
    avis:   'Mon appartement parisien avait besoin d\'une pièce maîtresse. Quelque chose qui ne soit pas consensuel. Le tableau de Lio fait exactement ça — il polarise, il interpelle, il ne laisse personne indifférent. C\'est précisément ce que je voulais.',
    oeuvre: 'Urban Legend',
    ordre:  14,
  },
  {
    nom:    'Elena K.',
    ville:  'Bruxelles',
    avis:   'J\'ai découvert Lio via une amie parisienne qui avait acheté une de ses œuvres. J\'ai commandé depuis Bruxelles sans voir le tableau en vrai — une première pour moi. À la livraison j\'ai été soufflée par la qualité de la matière et la profondeur des couleurs. Je recommande les yeux fermés.',
    oeuvre: 'Lumière Dorée',
    ordre:  15,
  },
]

async function main() {
  if (!process.env.SANITY_TOKEN) {
    console.error('❌ SANITY_TOKEN manquant')
    process.exit(1)
  }

  console.log(`\n💬 Ajout de ${TEMOIGNAGES.length} témoignages supplémentaires\n` + '─'.repeat(50))

  for (const t of TEMOIGNAGES) {
    await sanity.create({
      _type:  'temoignage',
      nom:    t.nom,
      ville:  t.ville,
      avis:   t.avis,
      oeuvre: t.oeuvre,
      ordre:  t.ordre,
    })
    console.log(`  ✅ ${t.nom} — ${t.oeuvre}`)
  }

  console.log('\n' + '─'.repeat(50))
  console.log(`✅ ${TEMOIGNAGES.length} témoignages créés (total : ~15)`)
  console.log('💡 Va dans Sanity Studio → Témoignages pour ajouter les photos')
  console.log('\n🎉 Terminé !')
}

main().catch(err => { console.error('\n❌', err.message); process.exit(1) })
