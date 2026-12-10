### Added

- **A site's authors are people in the WireCat store, and their posts are on their timelines** (cli-core 3.20.12). An
  author with an email address joins the person who already has that address. Each site keeps its own authors, so
  user 1 on two sites is two different people. Like any person known only from a source, an author stays off the
  default `people list` and out of the person results of `search all`, and one name alone never merges them into a
  contact. Update every WireCat tool that syncs this site: an older build that syncs a post drops its author rows
  until `store reindex`.

### Fixed

- Built on @wirecat/cli-core 3.20.12 (was 3.20.4). Store version 94.
