import { factories } from '@strapi/strapi';

/** Read-only over REST. Edits go through the admin. */
export default factories.createCoreRouter('api::feature-page.feature-page', {
  only: ['find', 'findOne'],
  config: { find: { middlewares: ['api::feature-page.populate'] }, findOne: { middlewares: ['api::feature-page.populate'] } },
});
