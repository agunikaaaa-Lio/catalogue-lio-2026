import {defineField, defineType} from 'sanity'

const COULEURS = [
  'Noir', 'Blanc', 'Gris', 'Argent',
  'Rouge', 'Rose', 'Orange',
  'Jaune', 'Or', 'Ocre',
  'Vert', 'Turquoise',
  'Bleu', 'Bleu Klein', 'Bleu Ciel',
  'Violet',
  'Beige', 'Multicolore',
]

const STYLES = [
  'Abstrait', 'Figuratif', 'Portrait',
  'Pop Art', 'Art Brut', 'Graffiti',
  'Dripping', 'Floral', 'Mouvement',
  'Texturé', 'Expressif', 'Collage',
  'Mixte', 'Urbain', 'Sculptural',
  'Cinéma', 'Monumental',
]

const COLLECTIONS = [
  'Street Art', 'Golf', 'Féminin',
  'Point Rose', 'Villes', 'Art Brut',
]

const AMBIANCES = [
  'Urbain', 'Méditerranéen', 'Sport', 'Onirique',
  'Glamour', 'Sauvage', 'Puissant', 'Élégant',
  'Festif', 'Zen', 'Rebelle', 'Dynamique',
  'Nocturne', 'Tropical', 'Lumineux', 'Brut',
  'Fun', 'Décalé', 'Ludique', 'Héroïque',
  'Libre', 'Intense', 'Enfantin', 'Joyeux',
  'Romantique', 'Hypnotique', 'Introspectif',
  'Doux', 'Printanier', 'Cinématique', 'Contrasté',
  'Sombre', 'Chic', 'Coloré', 'Fluide',
  'Monumental', 'Vivant', 'Envoutant',
]

export const artworkType = defineType({
  name: 'artwork',
  title: 'Œuvre',
  type: 'document',
  icon: () => '🎨',

  preview: {
    select: {
      title: 'titre',
      subtitle: 'dimensions',
      media: 'photo',
      statut: 'statut',
    },
    prepare({title, subtitle, media, statut}) {
      const emoji = statut === 'Vendu' ? ' 🔴' : statut === 'Réservé' ? ' 🟡' : ''
      return {
        title: `${title}${emoji}`,
        subtitle,
        media,
      }
    },
  },

  fields: [
    // ─── IDENTITÉ ───────────────────────────────────────────────
    defineField({
      name: 'titre',
      title: 'Titre',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'photo',
      title: 'Photo principale',
      type: 'image',
      options: {
        hotspot: true,
        accept: 'image/*',
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Description (alt)',
          type: 'string',
        }),
      ],
    }),

    defineField({
      name: 'photosSupplementaires',
      title: 'Photos supplémentaires',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'alt', title: 'Description', type: 'string'}),
          ],
        },
      ],
    }),

    // ─── CLASSIFICATION ─────────────────────────────────────────
    defineField({
      name: 'collection',
      title: 'Collection',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: COLLECTIONS.map((c) => ({title: c, value: c})),
        layout: 'tags',
      },
    }),

    defineField({
      name: 'style',
      title: 'Style pictural',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: STYLES.map((s) => ({title: s, value: s})),
        layout: 'tags',
      },
    }),

    defineField({
      name: 'ambiance',
      title: 'Ambiance',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: AMBIANCES.map((a) => ({title: a, value: a})),
        layout: 'tags',
      },
    }),

    defineField({
      name: 'couleurs',
      title: 'Couleurs dominantes',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: COULEURS.map((c) => ({title: c, value: c})),
        layout: 'tags',
      },
    }),

    // ─── FORMAT ─────────────────────────────────────────────────
    defineField({
      name: 'dimensions',
      title: 'Dimensions (ex: 100x81cm)',
      type: 'string',
    }),

    defineField({
      name: 'format',
      title: 'Format',
      type: 'string',
      options: {
        list: [
          {title: '25F — 81×65cm', value: '25F'},
          {title: '30F — 92×73cm', value: '30F'},
          {title: '40F — 100×81cm', value: '40F'},
          {title: '50F — 116×81cm', value: '50F'},
          {title: '50P — 116×89cm', value: '50P'},
          {title: '60F — 130×97cm', value: '60F'},
          {title: 'Carré 100 — 100×100cm', value: 'Carré 100'},
          {title: 'Carré ~92 — 92×98cm', value: 'Carré ~92'},
          {title: '80F (double) — 200×160cm', value: '80F (double)'},
          {title: 'Monumental — 280×220cm', value: 'Monumental'},
          {title: 'Autre', value: 'Autre'},
        ],
      },
    }),

    // ─── PRIX & STATUT ──────────────────────────────────────────
    defineField({
      name: 'prixCatalogue',
      title: 'Prix catalogue (€)',
      type: 'number',
      validation: (Rule) => Rule.positive(),
    }),

    defineField({
      name: 'prixPromo',
      title: 'Prix promo (€)',
      type: 'number',
      description: 'Laisser vide si pas de promotion',
      validation: (Rule) => Rule.positive(),
    }),

    defineField({
      name: 'statut',
      title: 'Statut',
      type: 'string',
      initialValue: 'Disponible',
      options: {
        list: [
          {title: '✅ Disponible', value: 'Disponible'},
          {title: '🔴 Vendu', value: 'Vendu'},
          {title: '🟡 Réservé', value: 'Réservé'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),

    // ─── DESCRIPTION ────────────────────────────────────────────
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),

    defineField({
      name: 'annee',
      title: 'Année de création',
      type: 'number',
      initialValue: 2026,
    }),

    defineField({
      name: 'featured',
      title: 'Coup de cœur (mettre en avant)',
      type: 'boolean',
      initialValue: false,
    }),
  ],

  orderings: [
    {title: 'Titre (A→Z)', name: 'titreAsc', by: [{field: 'titre', direction: 'asc'}]},
    {title: 'Prix croissant', name: 'prixAsc', by: [{field: 'prixCatalogue', direction: 'asc'}]},
    {title: 'Prix décroissant', name: 'prixDesc', by: [{field: 'prixCatalogue', direction: 'desc'}]},
    {title: 'Récent', name: 'recent', by: [{field: '_createdAt', direction: 'desc'}]},
  ],
})
