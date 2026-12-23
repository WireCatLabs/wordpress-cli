# Changelog

Notable changes to `@wirecat/wordpress-cli`. One section per version, newest first.

## 0.11.0 — 23.12.2026

### Changed — may break callers

- **`session end` fails when the keyring is locked** (cli-core 3.23.0), with `provider_unavailable` and reason
  `credentials.unreachable` (exit 12). It answered that nothing was signed in, with exit 0, and the sign-in was there
  again after the unlock. Watch for: a script that signs out must unlock the keyring first and run it again.
- **A posts or pages command of a profile that is not signed in carries the reason `auth.missing`.** It carried the
  general reason of its code. Watch for: a script that matched the general reason must match this one.

### Fixed

- **A service that is down is no longer reported as a locked keyring** (cli-base 3.9.0). The error's reason is
  `provider.unavailable`; since the last version it was `credentials.unreachable`.
- **A connection that breaks while an answer is read is `network_error` or `timeout`**, not an internal error.
- Built on @wirecat/cli-core 3.23.0 and @wirecat/cli-base 3.9.0 (were 3.22.0 and 3.8.0).
- **`posts publish` publishes a scheduled post now.** WordPress kept the post scheduled for its old date, also after
  `unpublish`, and the command ended as a success. The post now goes out with the present time, and the command fails if
  WordPress still holds it as scheduled.

## 0.10.0 — 14.12.2026

### Changed — may break callers

- **A locked or unreachable keyring is its own error, never "not signed in"** (cli-core 3.22.0, cli-base 3.8.0). The
  command fails with `provider_unavailable` and reason `credentials.unreachable` (exit 12) and asks to unlock the
  keyring. It was `configuration_error` with `keyring.unreachable` (exit 3). Watch for: a script that matched the old
  reason or exit 3 must match the new ones.

## 0.9.1 — 10.12.2026

### Added

- **A site's authors are people in the WireCat store, and their posts are on their timelines** (cli-core 3.20.12). An
  author with an email address joins the person who already has that address. Each site keeps its own authors, so
  user 1 on two sites is two different people. Like any person known only from a source, an author stays off the
  default `people list` and out of the person results of `search all`, and one name alone never merges them into a
  contact. Update every WireCat tool that syncs this site: an older build that syncs a post drops its author rows
  until `store reindex`.

### Fixed

- Built on @wirecat/cli-core 3.20.12 (was 3.20.4). Store version 94.

## 0.9.0 — 09.12.2026

### Added

- **`wordpress <profile> account remove`.** Removes a profile from this computer: its application password and site
  from the keyring, its section of the config file and the files cli-core keeps for it. Say what happens to the posts
  and pages it copied: `--keep-data` leaves them searchable, `--delete-data` deletes them. `--dry-run` lists what
  would go and changes nothing. WordPress keeps the application password itself; delete it in your WordPress profile.
  WireCat Desktop uses this command to remove an account (WC-ACCT-14).

### Changed — may break callers

- **`readonly` stops only a change of the service, in the terminal and over MCP alike** (cli-core 3.18 and 3.19). A
  change that stays on this computer, such as tags, notes or an export, now counts as a read and runs through the MCP
  read tool. The terminal checks the profile's levels before every command, as MCP does, so `deny` on a key now stops
  the command in a terminal too.
- **`mcp add` installs a profile that may write without `--allow-writes`** (cli-core 3.20). It says on stderr how many
  tools may write and how to turn writes off. `--allow-writes` is still accepted and does nothing.

### Fixed

- **Fewer "database is locked" waits in a store shared with other WireCat tools** (cli-core 3.20.3 and 3.20.4). Store
  writes hold the write lock for less time, and on a slow disk the write-ahead log is synced outside the lock.
- **`serve` no longer keeps one CPU core busy** (cli-core 3.19.2).
- Built on @wirecat/cli-core 3.20.4 and @wirecat/cli-base 3.5.0 (were 3.17.5 and 3.3.2).

## 0.8.3 — 08.12.2026

### Added

- **`wordpress posts search` finds posts and pages by meaning too**, once `wcat sync` built their vectors, and a
  question finds the posts that hold some of its words. `--exact` matches the words as written. Each hit says how it
  was found (`found_by`). From cli-core 3.14.7.
- **`posts create` and `posts update` take `--text`**, the text as Markdown typed on the command line, beside
  `--text-file`.

### Fixed

- **A write refuses `WCWP_TOKEN` when the computer has several profiles.** The variable signs in whichever profile
  runs, so a write under one could go out as another's site. `posts create`, `update`, `publish`, `unpublish` and
  `delete`, and every write in the `api` group, now answer `configuration_error` with `session.shared-token` and the
  profiles' names. Reads go on, and one profile
  writes as before. Unset the variable and sign each profile in, or keep one profile.
- **Built on @wirecat/cli-core 3.14.7 and @wirecat/cli-base 3.2.8** (were 3.12.0 and 3.2.5), with cross-spawn 7.1.1
  (GHSA-w3gc-668g-rf8f).
- **`mcp add` and `mcp config` name the package's pnpm link, not its versioned folder.** An entry written before
  broke after an upgrade. Run `wordpress <profile> mcp add <client>` once to rewrite it.
- **Built on @wirecat/cli-core 3.17.5 and @wirecat/cli-base 3.3.2 (0.8.2 on npm has 3.12.0 and 3.2.5).** Search by
  meaning uses `embeddinggemma-gpu` by default: the same EmbeddingGemma model through llama.cpp, 3-5x faster where a
  GPU answers, and a store moves to it a part per sync. Every WireCat tool that shares the store must be on this
  core, or it embeds the old vectors again. No console window flashes on Windows when a tool starts a program or a
  schedule runs. `mcp add hermes` adds the profile's MCP server to Hermes Agent.
- **A refused write names the line that allows it.** A permission level, a write switch or the read-only lock now
  refuses with the reason `permission.level`, `permission.ceiling` or `permission.read-only-lock` and the command the
  owner runs, with the real profile. A caller that matched the old refusal text sees new words.

## 0.8.2 — 03.12.2026

### Fixed

- **Built on @wirecat/cli-core 3.12.0 and @wirecat/cli-base 3.2.5** (were 3.9.0 and 3.2.4). A sync run by WireCat
  Desktop shows its progress there, and this CLI reads the store after the newest WireCat tools have moved it to
  version 89, so it keeps working beside them.

## 0.8.1 — 03.12.2026

### Fixed

- **Times show in your computer's zone with its offset**, such as `2026-01-15 00:30 +01:00`. `--json` keeps the UTC
  fields and adds a `<field>_local` beside each one, plus `meta.timezone`.
- **Built on @wirecat/cli-core 3.9.0 and @wirecat/cli-base 3.2.1** (were 3.6.3 and 3.1.4).
- **`wordpress --help` names `wcat search all`** for a search across all your WireCat data, and `wcat --help` for the
  other tools, in place of the list of every WireCat tool.
- **The API skill's large groups list their commands** under a `## Contents` heading at the top of each group.
- **The skill's description sends every read and search to `wcat search all`**, even when the question names
  WordPress; `wordpress`'s own search and reads are the fallback when wcat is not installed. In a test, an agent
  picked a skill by its description and never tried wcat.
- **A shorter agent skill.** `skill show` prints the core, the typical flow and the common mistakes in 3.5 KB (was
  5.7 KB); writing and publishing are in `wordpress skill show writing`. It says to search with `wcat search all`
  first and to use `wordpress`'s own search when wcat is not installed.
- **`wordpress --help` lists what you can do** with wordpress, in seven lines.

## 0.8.0 — 30.11.2026

### Added

- **`wordpress store migrate`, `wordpress store info` and `wordpress store recover`.** A search that finds the local
  store behind this build says to run `wordpress store migrate`, and this CLI had no such command. A damaged store now
  names `wordpress store recover`.

### Fixed

- **Built on @wirecat/cli-core 3.6.3 and @wirecat/cli-base 3.1.4** (were 3.2.0 and 2.1.1).
- **A search never writes to the local store**, so a store this CLI may not write is searched too. A command that
  writes indexes what it stored when it closes the store.
- **`session end` after `session start --credential-storage file` deletes `credentials.json`** when it held the last
  sign-in. It was left behind as `{}`. A file that still holds another profile's sign-in is kept.
- **The release checks keep passing after 2026-12-11.** cli-base 2.x's audit named shared differences due on
  2026-11-27, which cli-base 3.1.4 has reviewed.
- **A read-only open no longer builds indexes**, so the first search after an upgrade reads the store as it is.

## 0.7.0 — 29.11.2026

### Changed — may break callers

- **cli-core 3.2.0.** `wordpress_tools_search` gives at most 5 matches, with full arguments for the first 2 and no
  `output` schema (`schema: true` with an exact name gives it). A match shows `availability` only when the command is
  refused or asks first. A listing with no words puts the upkeep commands (config, sign-in, the store, doctor and the
  like) into one `service` group.

## 0.6.0 — 28.11.2026

### Added

- **WireCat Desktop reads the MCP port from wordpress itself.** The manifest (`wordpress --wcat-describe`) now names
  the fixed MCP port 8756. Desktop reads it from the tool and keeps its own list only as a fallback. Built on cli-base
  1.2.0.

### Fixed

- wordpress's package is smaller: it no longer carries its own copy of cli-core. Built on @wirecat/cli-core 3.0.0 and
  @wirecat/cli-base 2.1.1. Needed for the WireCat store version 79 (memo became wcat).

## 0.5.0 — 27.11.2026

### Changed — may break callers

- **cli-core 2.0.0 (store version 78).** Every WireCat CLI moves to cli-core 2.0 on the same day, because they share
  one store. Once a 2.0 build opens the store, a 1.x build of any WireCat CLI refuses it, so update all of them
  together. In JSON output an agent is now `"agent"` (`agent:<id>`) where it was `"bot"`, and a sender bot is
  `bot:<id>` where it was `sender-bot:<id>`. A copy of the store is made before the upgrade.

### Fixed

- **`session status` and `session list` are cli-core's own commands now**, so the MCP snapshot
  `contracts/mcp-catalogue.json` no longer lists them as this CLI's own. The first help screen points at
  `wordpress session list`.

## 0.4.0 — 26.11.2026

### Changed — may break callers

- **`sync --rescan` no longer lets a sync mark most of the copy deleted.** It only lists everything again; a sync that
  would mark most posts deleted is still held. The one way past it is the new owner-only `sync --allow-deletions
  <count>`, with the number the held message names. An MCP client is not offered the flag. See
  [usage](docs/usage.md#sync).
- **Built on cli-core 1.0.0 and cli-base 1.0.0.** The generated API files read their types from
  `@wirecat/cli-base/codegen/runtime`, and `scripts/spec-model.ts` uses `ModelOverride`. Store version 73 comes with
  cli-core 1.0: once a 1.0 tool opens the store, a 0.x tool refuses it, so upgrade every WireCat CLI together.

## 0.3.0 — 21.11.2026

### Added

- **WireCat Desktop signs in to WordPress in its own window, also for a tool added from its describe.**
  `--wcat-describe` now lists the application password sign-in with its `--site` and `--login` flags, so Desktop asks
  for the site, the user name and the password, and sends the password on stdin.

### Fixed

- **`posts publish` and `posts unpublish` ask one question**, not `posts.update` a second time.
- **`--help` names WordPress's own sign-in and spec**: the `session` group says application password, and `api` says
  its index at `/wp-json`.

## 0.2.0 — 21.11.2026

### Added

- **`posts create --type page` and every write to a page.** A page is now written through WordPress's pages routes:
  create, update, publish, schedule, unpublish, trash and delete for good. A page has no tags, so `--tags` on a page
  stops with `content.write-unsupported`. `--dry-run` names the pages keys a page write checks.

### Changed — may break callers

- **cli-core 0.716.0 and cli-base 0.125.3.** cli-base now marks a new application password in an answer as secret,
  so the `api` group no longer offers any call whose answer can hold one: `users-application-passwords-create`,
  `-list`, `-get`, `-update` and `-introspect-list`. The hand-written exclusion of that route is gone, and
  `api users-application-passwords-delete-all` is back, asking first like every delete.
- **`posts.delete: deny` also stops `api pages-delete`.** A page's delete route checked only `pages.delete`, so the
  content key did not reach it, as it already did for the posts route and for creating and updating a page.

### Fixed

- **The installation guide says what an Author or Contributor gets.** Their own posts and no pages, as in the
  [limits](docs/index.md#limits). It still said their posts sync stays partial, which 0.1.2 fixed.
- **An Editor or Author gets the authors.** WordPress lists the users with their e-mail to an Administrator only, and
  the sync got no authors at all for any other role. It now reads them the way WordPress answers every role: the
  authors with published posts, by name, without e-mail. The sync names this as a gap.
- **An Author or Contributor sync reads only the changes, and sees a post deleted for good.** Each sync read every post
  again, and a post deleted for good stayed in the copy. Later syncs now read only what changed. Once a day the sync
  reads each post that left the list once more: a post the site deleted for good is marked deleted, and one the role
  may no longer read stays as it was.
- **A post's text keeps its `-` list marker** instead of turning `- one` into `* one`.
- **`posts publish --at-time` with a past time names `--at-time`** in its error, not `--at`.

## 0.1.2 — 19.11.2026

### Fixed

- **An Author or Contributor sign-in syncs their own posts again.** WordPress refuses both roles the pages list, and
  that refusal stopped the whole sync of posts: after the first run, changes on the site no longer reached the copy.
  The sync now skips the pages for a role without the right to edit pages, says so in its gaps, and copies the posts.

## 0.1.1 — 19.11.2026

### Fixed

- **`posts delete --dry-run` names `api.posts-delete` too.** The delete sends through the `api` group's delete, whose
  own key the run checks. With `posts.delete` set to `allow`, the preview said `allow` while the run still asked.
- **The agent skill's header is valid YAML again.** `skills/wordpress-cli/SKILL.md` had `site: posts` in its
  unquoted `description`, which a YAML reader takes as a new key and refuses. Agents and wirecat.dev that read the
  skill's header now can.

## 0.1.0 — 19.11.2026

### Added

- Started from `@wirecat/cli-template` 0.32.0.
- Built from one file, `wirecat.config.ts`, with no hooks, plus one command name and the permission key form in
  `scripts/generate.ts`.
- **`wordpress <profile> session start --site <address> --login <user>` signs in with an application password**
  from stdin, checked against `GET /wp/v2/users/me`, and keeps it with its site. It goes to that site alone.
- **`wordpress <profile> sync` copies your posts and pages into WireCat's local store**, every status and the trash
  too, with their tags, categories and authors. The text is kept as Markdown. Later syncs read only what changed.
- **`wordpress <profile> posts list|show|search|stats`, `tags list`, `users list` and `channels list` read the
  copy**, offline too.
- **`wordpress <profile> posts create|update|publish|unpublish|delete` write to the site.** A new post is a draft.
  Publishing, now or with `--at-time`, has its own key. A delete goes to the trash, and `--allow-delete` deletes for
  good. Each asks by default. A post with blocks or embeds that Markdown cannot keep keeps its body unless
  `--replace-body`, and a post changed on the site since the last sync is not overwritten. Pages are read, not
  written: a write to a page stops with `content.write-unsupported`.
- **`wordpress <profile> api` runs every `wp/v2` route of WordPress 6.9.4**, each with its own flags, help and
  `--json`. Publishing and deleting for good need their own keys. Installing a plugin, changing a site setting,
  making or changing a user or a comment, and changing templates, widgets, menus or navigation ask by default.
  `api posts-create` and `api pages-create` check `posts.create` too, and their updates check `posts.update`.
  `batch/v1` and making an application password are never offered.
