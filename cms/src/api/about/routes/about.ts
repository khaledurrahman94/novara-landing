import { factories } from '@strapi/strapi';

/** Read-only over REST. Edits go through the admin. */
export default factories.createCoreRouter('api::about.about', {
  only: ['find'],
  config: { find: { middlewares: ['api::about.populate'] } },
});
