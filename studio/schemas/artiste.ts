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
      title: 'Photo de l\'artiste',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Description (alt)', type: 'string' }),
      ],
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
  ],
})
