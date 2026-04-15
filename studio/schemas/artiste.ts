import {defineField, defineType} from 'sanity'

export const artisteType = defineType({
  name: 'artiste',
  title: 'À propos — Artiste',
  type: 'document',
  icon: () => '🎨',

  preview: {
    prepare() { return { title: 'Lio Settini — Bio & Contact' } },
  },

  fields: [
    defineField({
      name: 'photo',
      title: 'Photo principale',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Description (alt)', type: 'string' }),
      ],
    }),

    defineField({
      name: 'photos',
      title: 'Séquence de photos (2 ou 3 photos qui s\'enchaînent)',
      description: 'Si renseigné, ces photos remplacent la photo principale et s\'animent en fondu. Idéal pour 3 portraits.',
      type: 'array',
      of: [{
        type: 'image',
        options: { hotspot: true },
        fields: [defineField({ name: 'alt', title: 'Description', type: 'string' })],
      }],
      validation: Rule => Rule.max(3),
    }),

    defineField({
      name: 'bio',
      title: 'Biographie',
      type: 'text',
      rows: 6,
    }),

    defineField({
      name: 'telephone',
      title: 'Téléphone',
      type: 'string',
    }),

    defineField({
      name: 'email',
      title: 'Email contact',
      type: 'string',
      initialValue: 'iwant@liosettini.com',
    }),

    defineField({
      name: 'instagram',
      title: 'Lien Instagram',
      type: 'url',
    }),

    defineField({
      name: 'heroArtworks',
      title: '🖼️ Photos du Hero — Sélecteur',
      description: 'Choisis les œuvres qui apparaissent en fond du hero (une est tirée au sort à chaque chargement). Si vide, les œuvres "Featured" sont utilisées.',
      type: 'array',
      of: [{
        type: 'reference',
        to: [{ type: 'artwork' }],
        options: { disableNew: true },
      }],
    }),

    defineField({
      name: 'nbCollectionneurs',
      title: '🔢 Nombre de collectionneurs satisfaits (affiché dans le hero)',
      description: 'Le chiffre affiché sous les petits cercles — ex: 174. Mets à jour ce nombre quand tu vends de nouvelles œuvres.',
      type: 'number',
      initialValue: 174,
      validation: Rule => Rule.min(0).integer(),
    }),
  ],
})
