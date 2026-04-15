import {defineField, defineType} from 'sanity'

export const temoignageType = defineType({
  name: 'temoignage',
  title: 'Témoignages',
  type: 'document',
  icon: () => '💬',

  preview: {
    select: { title: 'nom', subtitle: 'ville', media: 'photo' },
    prepare({ title, subtitle, media }) {
      return { title, subtitle, media }
    },
  },

  fields: [
    defineField({
      name: 'nom',
      title: 'Prénom & Nom (ou initiales)',
      type: 'string',
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'ville',
      title: 'Ville',
      type: 'string',
    }),

    defineField({
      name: 'photo',
      title: 'Photo du collectionneur (portrait, rond)',
      type: 'image',
      options: { hotspot: true },
    }),

    defineField({
      name: 'photoAvecTableau',
      title: 'Photo avec le tableau chez lui/elle',
      description: 'Photo du tableau installé dans son intérieur — très efficace pour convaincre',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Description', type: 'string' }),
      ],
    }),

    defineField({
      name: 'avis',
      title: 'Témoignage',
      type: 'text',
      rows: 4,
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: 'oeuvre',
      title: 'Œuvre achetée',
      type: 'string',
      description: 'Nom du tableau acheté (ex: Cara Street)',
    }),

    defineField({
      name: 'ordre',
      title: 'Ordre d\'affichage',
      type: 'number',
      description: 'Les plus petits numéros apparaissent en premier',
      initialValue: 10,
    }),

    defineField({
      name: 'heroVisible',
      title: '⭐ Afficher la photo dans le hero',
      description: 'Cocher pour que ce portrait apparaisse dans les petits cercles du hero',
      type: 'boolean',
      initialValue: true,
    }),
  ],

  orderings: [
    { title: 'Ordre d\'affichage', name: 'ordre', by: [{ field: 'ordre', direction: 'asc' }] },
  ],
})
