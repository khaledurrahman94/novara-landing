import { factories } from '@strapi/strapi';

/** Read-only over REST. Edits go through the admin. */
export default factories.createCoreRouter('api::blog-hub.blog-hub', {
  only: ['find'],
  config: { find: { middlewares: ['api::blog-hub.populate'] } },
});
