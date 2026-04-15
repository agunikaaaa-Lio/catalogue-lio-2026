/**
 * Ajoute 7 témoignages clients de démonstration dans Sanity
 * Usage: SANITY_TOKEN=skXXX node scripts/add-temoignages.js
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
    nom:          'Thomas R.',
    ville:        'Lyon',
    avis:         'Je cherchais quelque chose de fort pour mon bureau, quelque chose qui impose le respect sans qu\'on sache exactement pourquoi. Cigar Lion fait exactement ça. Chaque matin il me regarde et je me dis que j\'ai bien choisi.',
    oeuvre:       'Cigar Lion',
    ordre:        1,
    heroVisible:  true,
  },
  {
    nom:          'Sophie M.',
    ville:        'Paris 16e',
    avis:         'J\'avais un grand mur blanc dans mon salon depuis deux ans. Aucun tableau ne me semblait juste. Et puis j\'ai vu Cara Street — la façon dont le regard traverse tout ce chaos graphique m\'a arrêtée net. Il est chez moi depuis six mois et je le regarde encore tous les jours.',
    oeuvre:       'Cara Street',
    ordre:        2,
    heroVisible:  true,
  },
  {
    nom:          'Frédéric B.',
    ville:        'Bordeaux',
    avis:         'Golfeur depuis 20 ans, j\'ai cherché longtemps une œuvre qui parle vraiment de ce sport sans tomber dans l\'illustration banale. Golf Or Die 007 c\'est autre chose — c\'est le golf comme on le vit intérieurement, avec cette tension entre l\'élégance et l\'envie de gagner. Mes partenaires de jeu adorent.',
    oeuvre:       'Golf Or Die 007',
    ordre:        3,
    heroVisible:  true,
  },
  {
    nom:          'Isabelle & Marc D.',
    ville:        'Aix-en-Provence',
    avis:         'On a commandé Jordan 2x2 pour la salle de sport qu\'on aménageait. On ne s\'attendait pas à être aussi émus à la livraison. Le format, l\'énergie, la décomposition du geste — c\'est monumental dans tous les sens du terme. Lio peint des émotions, pas des sujets.',
    oeuvre:       'Jordan 2x2',
    ordre:        4,
    heroVisible:  true,
  },
  {
    nom:          'Camille V.',
    ville:        'Marseille',
    avis:         'Abstraction Phocéenne trône dans mon entrée et tout le monde s\'arrête dessus. C\'est ma ville, ma nuit, mon énergie. Je ne pouvais pas rater ce tableau. Lio a compris quelque chose sur Marseille que beaucoup de gens qui y vivent n\'arrivent pas à formuler.',
    oeuvre:       'Abstraction Phoceene',
    ordre:        5,
    heroVisible:  true,
  },
  {
    nom:          'Alexandre N.',
    ville:        'Genève',
    avis:         'J\'ai découvert le travail de Lio sur Instagram et j\'ai commandé sans même voir l\'œuvre en vrai. Quelque chose dans Superpeace me parlait directement — cette idée que la vraie puissance est silencieuse. À la réception j\'ai su que j\'avais eu raison de faire confiance.',
    oeuvre:       'Superpeace',
    ordre:        6,
    heroVisible:  false,
  },
  {
    nom:          'Nathalie F.',
    ville:        'Biarritz',
    avis:         'Rose 40 est dans ma chambre, face à mon lit. Chaque matin c\'est la première chose que je vois. C\'est à la fois très doux et très puissant — cette façon dont la fleur déborde de partout. Je ne pensais pas qu\'un tableau pouvait changer l\'atmosphère d\'une pièce à ce point.',
    oeuvre:       'Rose 40',
    ordre:        7,
    heroVisible:  false,
  },
]

async function main() {
  if (!process.env.SANITY_TOKEN) {
    console.error('❌ SANITY_TOKEN manquant')
    process.exit(1)
  }

  console.log(`\n💬 Ajout de ${TEMOIGNAGES.length} témoignages\n` + '─'.repeat(50))

  for (const t of TEMOIGNAGES) {
    await sanity.create({
      _type:       'temoignage',
      nom:         t.nom,
      ville:       t.ville,
      avis:        t.avis,
      oeuvre:      t.oeuvre,
      ordre:       t.ordre,
      heroVisible: t.heroVisible,
    })
    console.log(`  ✅ ${t.nom} — ${t.oeuvre}`)
  }

  console.log('\n' + '─'.repeat(50))
  console.log('✅ 7 témoignages créés')
  console.log('💡 Va dans Sanity Studio → Témoignages pour ajouter les photos')
  console.log('\n🎉 Terminé !')
}

main().catch(err => { console.error('\n❌', err.message); process.exit(1) })
