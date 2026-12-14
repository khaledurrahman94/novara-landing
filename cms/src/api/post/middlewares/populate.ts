import { withDefaultPopulate } from '../../../lib/populate';

/** Default populate when the caller does not send one. A caller-supplied populate wins. */
export default withDefaultPopulate({
  "seo": {
    "populate": {
      "ogImage": true
    }
  },
  "author": true,
  "cover": true,
  "image": true,
  "tags": true,
  "body": {
    "on": {
      "blog.paragraph": true,
      "blog.heading": true,
      "blog.quote": true,
      "blog.image": true,
      "blog.list": {
        "populate": {
          "items": true
        }
      },
      "blog.faq": {
        "populate": {
          "items": true
        }
      },
      "blog.steps": {
        "populate": {
          "items": true
        }
      },
      "blog.note": {
        "populate": {
          "children": {
            "on": {
              "blog.note-paragraph": true,
              "blog.note-list": {
                "populate": {
                  "items": true
                }
              }
            }
          }
        }
      },
      "blog.table": {
        "populate": {
          "head": true,
          "rows": {
            "populate": {
              "cells": true
            }
          }
        }
      }
    }
  }
});
