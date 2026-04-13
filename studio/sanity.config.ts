import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'

export default defineConfig({
  name: 'catalogue-lio',
  title: 'Catalogue Lio Settini 2026',

  projectId: 'vcj9p49g',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Catalogue')
          .items([
            S.listItem()
              .title('Toutes les œuvres')
              .icon(() => '🎨')
              .child(
                S.documentList()
                  .title('Œuvres')
                  .filter('_type == "artwork"')
                  .defaultOrdering([{field: 'titre', direction: 'asc'}])
              ),
            S.divider(),
            S.listItem()
              .title('Golf & Sport')
              .icon(() => '⛳')
              .child(
                S.documentList()
                  .title('Golf & Sport')
                  .filter('_type == "artwork" && "Golf" in collection')
              ),
            S.listItem()
              .title('Street Art')
              .icon(() => '🎭')
              .child(
                S.documentList()
                  .title('Street Art')
                  .filter('_type == "artwork" && "Street Art" in collection')
              ),
            S.listItem()
              .title('Art Brut')
              .icon(() => '✦')
              .child(
                S.documentList()
                  .title('Art Brut')
                  .filter('_type == "artwork" && "Art Brut" in collection')
              ),
            S.listItem()
              .title('Disponibles')
              .icon(() => '✅')
              .child(
                S.documentList()
                  .title('Disponibles')
                  .filter('_type == "artwork" && statut == "Disponible"')
              ),
            S.listItem()
              .title('Vendus')
              .icon(() => '🔴')
              .child(
                S.documentList()
                  .title('Vendus')
                  .filter('_type == "artwork" && statut == "Vendu"')
              ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
