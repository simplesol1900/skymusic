import type { CollectionConfig } from 'payload'
import { revalidateTag } from 'next/cache'

import { createFolderField, createTagField } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        if (!req.context.disableRevalidate) {
          revalidateTag('gallery', 'max')
          revalidateTag('blog-posts', 'max')
        }
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req }) => {
        if (!req.context.disableRevalidate) {
          revalidateTag('gallery', 'max')
          revalidateTag('blog-posts', 'max')
        }
        return doc
      },
    ],
  },
  upload: {
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=3600, s-maxage=3600')
      return headers
    },
  },
}
