import { annotate } from "@wirecat/cli-base/commands"
import {
  type AccountRemoval,
  accountRemoveCommand,
  LOCAL_READ,
  LOCAL_WRITE,
  ProfileTokenStore,
} from "@wirecat/cli-core"
import { Command } from "commander"
import { configuration } from "../config.js"
import { SOURCE } from "../generated/wirecat-config.js"
import { IDENTITY } from "../identity.js"

const removal: AccountRemoval = {
  // WordPress has no call that revokes an application password: the owner deletes it in their WordPress profile.
  signOut: async (profile, { env, keyring }) => {
    const gone = new ProfileTokenStore({ app: IDENTITY, env, ...(keyring ? { keyring } : {}) }).remove(profile)
    return { revoked: null, removed: gone.length ? [`the WordPress application password of ${profile}`] : [] }
  },
}

export const accountCommand = (): Command =>
  annotate(new Command("account"), { effects: LOCAL_READ })
    .description("this profile on this computer")
    .addCommand(
      accountRemoveCommand(IDENTITY, removal, {
        provider: SOURCE.provider,
        resolveSettings: configuration.resolveSettings,
        effects: LOCAL_WRITE,
      }),
    )
