import { withDefaultPopulate } from '../../../lib/populate';

/** Default populate when the caller does not send one. A caller-supplied populate wins. */
export default withDefaultPopulate({
  "seo": {
    "populate": {
      "ogImage": true
    }
  },
  "hero": {
    "populate": {
      "points": true,
      "ctas": true,
      "visual": true
    }
  },
  "groups": {
    "populate": {
      "rows": {
        "populate": {
          "points": true,
          "ctas": true,
          "visual": true
        }
      }
    }
  },
  "flow": {
    "populate": {
      "items": true
    }
  },
  "how": {
    "populate": {
      "steps": true
    }
  },
  "why": {
    "populate": {
      "cta": true,
      "reasons": true
    }
  },
  "faq": {
    "populate": {
      "items": true
    }
  },
  "close": {
    "populate": {
      "cta": true
    }
  }
});
