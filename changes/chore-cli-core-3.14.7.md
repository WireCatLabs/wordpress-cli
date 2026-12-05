### Added

- **`wordpress posts search` finds posts and pages by meaning too**, once `wcat sync` built their vectors, and a
  question finds the posts that hold some of its words. `--exact` matches the words as written. Each hit says how it
  was found (`found_by`). From cli-core 3.14.7.
- **`posts create` and `posts update` take `--text`**, the text as Markdown typed on the command line, beside
  `--text-file`.

### Changed — may break callers

- **A write refuses `WCWP_TOKEN` when the computer has several profiles.** The variable signs in whichever profile
  runs, so a write under one could go out as another's site. `posts create`, `update`, `publish`, `unpublish` and
  `delete`, and every write in the `api` group, now answer `configuration_error` with `session.shared-token` and the
  profiles' names. Reads go on, and one profile
  writes as before. Unset the variable and sign each profile in, or keep one profile.

### Fixed

- **Built on @wirecat/cli-core 3.14.7 and @wirecat/cli-base 3.2.8** (were 3.12.0 and 3.2.5), with cross-spawn 7.1.1
  (GHSA-w3gc-668g-rf8f).
- **`mcp add` and `mcp config` name the package's pnpm link, not its versioned folder.** An entry written before
  broke after an upgrade. Run `wordpress <profile> mcp add <client>` once to rewrite it.
