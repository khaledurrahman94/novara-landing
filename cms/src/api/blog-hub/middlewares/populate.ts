import { withDefaultPopulate } from '../../../lib/populate';

/** Default populate when the caller does not send one. A caller-supplied populate wins. */
export default withDefaultPopulate({
  "seo": {
    "populate": {
      "ogImage": true
    }
  },
  "hero": true,
  "index": true,
  "post": true,
  "close": {
    "populate": {
      "chips": true
    }
  }
});
