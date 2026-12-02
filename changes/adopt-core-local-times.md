### Fixed

- **Times show in your computer's zone with its offset**, such as `2026-01-15 00:30 +01:00`. `--json` keeps the UTC
  fields and adds a `<field>_local` beside each one, plus `meta.timezone`.
- **Built on @wirecat/cli-core 3.9.0 and @wirecat/cli-base 3.2.1** (were 3.6.3 and 3.1.4).
- **`wordpress --help` names `wcat search all`** for a search across all your WireCat data, and `wcat --help` for the
  other tools, in place of the list of every WireCat tool.
- **The API skill's large groups list their commands** under a `## Contents` heading at the top of each group.
