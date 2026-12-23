### Fixed

- **`posts publish` publishes a scheduled post now.** WordPress kept the post scheduled for its old date, also after
  `unpublish`, and the command ended as a success. The post now goes out with the present time, and the command fails if
  WordPress still holds it as scheduled.
- A posts or pages command of a profile that is not signed in carries its reason, `auth.missing`, and `commands info`
  lists it. Before, it carried only the general reason of its code.
