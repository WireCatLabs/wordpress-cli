import { defineReasons } from "@wirecat/cli-base/standards"

/** wordpress's own reasons; the shared ones (`session.missing`, `offline.refused`, `provider.*`) are cli-core's and cli-base's. */
export const REASONS = defineReasons([
  {
    reason: "auth.missing",
    code: "authentication_error",
    message: "the profile is not signed in to a site",
    details: [],
  },
])
