### Fixed

- **A service that is down is no longer reported as a locked keyring** (cli-base 3.9.0). The error's reason is
  `provider.unavailable`; since the last version it was `credentials.unreachable`.
- **A connection that breaks while an answer is read is `network_error` or `timeout`**, not an internal error.
- Built on @wirecat/cli-core 3.23.0 and @wirecat/cli-base 3.9.0 (were 3.22.0 and 3.8.0).
