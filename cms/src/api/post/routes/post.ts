import { factories } from '@strapi/strapi';

/** Read-only over REST. Edits go through the admin. */
export default factories.createCoreRouter('api::post.post', {
  only: ['find', 'findOne'],
  config: { find: { middlewares: ['api::post.populate'] }, findOne: { middlewares: ['api::post.populate'] } },
});
