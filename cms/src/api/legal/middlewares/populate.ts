import { withDefaultPopulate } from '../../../lib/populate';

/** Default populate when the caller does not send one. A caller-supplied populate wins. */
export default withDefaultPopulate({
  "seo": {
    "populate": {
      "ogImage": true
    }
  },
  "documents": {
    "populate": {
      "sections": {
        "populate": {
          "blocks": {
            "on": {
              "legal.paragraph": true,
              "legal.list": {
                "populate": {
                  "items": true
                }
              },
              "legal.terms": {
                "populate": {
                  "items": true
                }
              },
              "legal.lines": {
                "populate": {
                  "items": true
                }
              }
            }
          }
        }
      }
    }
  }
});
