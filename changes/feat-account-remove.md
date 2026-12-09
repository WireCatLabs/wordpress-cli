### Added

- **`wordpress <profile> account remove`.** Removes a profile from this computer: its application password and site
  from the keyring, its section of the config file and the files cli-core keeps for it. Say what happens to the posts
  and pages it copied: `--keep-data` leaves them searchable, `--delete-data` deletes them. `--dry-run` lists what
  would go and changes nothing. WordPress keeps the application password itself; delete it in your WordPress profile.
  WireCat Desktop uses this command to remove an account (WC-ACCT-14).
