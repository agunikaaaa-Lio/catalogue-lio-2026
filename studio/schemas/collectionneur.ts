import {defineField, defineType} from 'sanity'

export const collectionneurType = defineType({
  name: 'collectionneur',
  title: 'Collectionneurs',
  type: 'document',
  icon: () => '🖼️',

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
      name: 'oeuvre',
      title: 'Œuvre achetée',
      type: 'string',
      description: 'Nom du tableau acheté (ex: Cara Street)',
    }),

    defineField({
      name: 'photo',
      title: 'Photo portrait (petit cercle dans le hero)',
      description: 'Photo carrée ou portrait — sera affichée en petit rond',
      type: 'image',
      options: { hotspot: true },
    }),
  ],

  orderings: [
    { title: 'Nom', name: 'nom', by: [{ field: 'nom', direction: 'asc' }] },
  ],
})
