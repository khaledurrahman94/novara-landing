import { factories } from '@strapi/strapi';

/** Read-only over REST. Edits go through the admin. */
export default factories.createCoreRouter('api::contact-page.contact-page', {
  only: ['find'],
  config: { find: { middlewares: ['api::contact-page.populate'] } },
});
