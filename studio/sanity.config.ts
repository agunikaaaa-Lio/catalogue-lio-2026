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
            // ── Artiste ─────────────────────────────────────────────
            S.listItem()
              .title('À propos — Artiste')
              .icon(() => '👤')
              .child(
                S.document()
                  .title('Lio Settini — Bio & Contact')
                  .documentId('artiste-singleton')
                  .schemaType('artiste')
              ),
            S.divider(),
            // ── Toutes les œuvres ────────────────────────────────────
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
            // ── Collections ──────────────────────────────────────────
            S.listItem()
              .title('Golf & Sport')
              .icon(() => '⛳')
              .child(
                S.documentList()
                  .title('Golf & Sport')
                  .filter('_type == "artwork" && "Golf & Sport" in collection')
                  .defaultOrdering([{field: 'titre', direction: 'asc'}])
              ),
            S.listItem()
              .title('Féminin')
              .icon(() => '🌸')
              .child(
                S.documentList()
                  .title('Féminin')
                  .filter('_type == "artwork" && "Féminin" in collection')
                  .defaultOrdering([{field: 'titre', direction: 'asc'}])
              ),
            S.listItem()
              .title('Villes & Urbain')
              .icon(() => '🏙️')
              .child(
                S.documentList()
                  .title('Villes & Urbain')
                  .filter('_type == "artwork" && "Villes & Urbain" in collection')
                  .defaultOrdering([{field: 'titre', direction: 'asc'}])
              ),
            S.listItem()
              .title('Icônes')
              .icon(() => '⭐')
              .child(
                S.documentList()
                  .title('Icônes')
                  .filter('_type == "artwork" && "Icônes" in collection')
                  .defaultOrdering([{field: 'titre', direction: 'asc'}])
              ),
            S.listItem()
              .title('Nature & Floral')
              .icon(() => '🌿')
              .child(
                S.documentList()
                  .title('Nature & Floral')
                  .filter('_type == "artwork" && "Nature & Floral" in collection')
                  .defaultOrdering([{field: 'titre', direction: 'asc'}])
              ),
            S.divider(),
            // ── Statut ───────────────────────────────────────────────
            S.listItem()
              .title('Disponibles')
              .icon(() => '✅')
              .child(
                S.documentList()
                  .title('Disponibles')
                  .filter('_type == "artwork" && statut == "Disponible"')
                  .defaultOrdering([{field: 'titre', direction: 'asc'}])
              ),
            S.listItem()
              .title('Vendus')
              .icon(() => '🔴')
              .child(
                S.documentList()
                  .title('Vendus')
                  .filter('_type == "artwork" && statut == "Vendu"')
                  .defaultOrdering([{field: 'titre', direction: 'asc'}])
              ),
            S.listItem()
              .title('⭐ Hero')
              .icon(() => '🌟')
              .child(
                S.documentList()
                  .title('Œuvres dans le Hero')
                  .filter('_type == "artwork" && featured == true')
                  .defaultOrdering([{field: 'titre', direction: 'asc'}])
              ),
            S.divider(),
            // ── Collectionneurs (cercles hero) ───────────────────────
            S.listItem()
              .title('Collectionneurs — cercles hero')
              .icon(() => '🖼️')
              .child(
                S.documentList()
                  .title('Collectionneurs')
                  .filter('_type == "collectionneur"')
                  .defaultOrdering([{field: 'nom', direction: 'asc'}])
              ),
            // ── Témoignages ──────────────────────────────────────────
            S.listItem()
              .title('Témoignages clients')
              .icon(() => '💬')
              .child(
                S.documentList()
                  .title('Témoignages')
                  .filter('_type == "temoignage"')
                  .defaultOrdering([{field: 'ordre', direction: 'asc'}])
              ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
