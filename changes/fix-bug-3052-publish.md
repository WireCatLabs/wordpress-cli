### Changed — may break callers

- **`session end` fails when the keyring is locked** (cli-core 3.23.0), with `provider_unavailable` and reason
  `credentials.unreachable` (exit 12). It answered that nothing was signed in, with exit 0, and the sign-in was there
  again after the unlock. Watch for: a script that signs out must unlock the keyring first and run it again.
- **A posts or pages command of a profile that is not signed in carries the reason `auth.missing`.** It carried the
  general reason of its code. Watch for: a script that matched the general reason must match this one.

### Fixed

- **`posts publish` publishes a scheduled post now.** WordPress kept the post scheduled for its old date, also after
  `unpublish`, and the command ended as a success. The post now goes out with the present time, and the command fails if
  WordPress still holds it as scheduled.
