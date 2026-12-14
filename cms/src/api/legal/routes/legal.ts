import { factories } from '@strapi/strapi';

/** Read-only over REST. Edits go through the admin. */
export default factories.createCoreRouter('api::legal.legal', {
  only: ['find'],
  config: { find: { middlewares: ['api::legal.populate'] } },
});
