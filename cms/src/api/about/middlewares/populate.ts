import { withDefaultPopulate } from '../../../lib/populate';

/** Default populate when the caller does not send one. A caller-supplied populate wins. */
export default withDefaultPopulate({
  "seo": {
    "populate": {
      "ogImage": true
    }
  },
  "intro": true,
  "whatItems": true,
  "sections": {
    "populate": {
      "paragraphs": true
    }
  },
  "primary": true,
  "secondary": true
});
