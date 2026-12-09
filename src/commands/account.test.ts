import { memoryKeyring } from "@wirecat/cli-base"
import { expect, it } from "vitest"
import { FAKE_API_TOKEN, FAKE_SITE, fakeServiceApi } from "../testing/fake-api.js"
import { runCli } from "../testing/harness.js"

const [login, password] = FAKE_API_TOKEN.split(":") as [string, string]

it("account remove asks what happens to the data, plans with --dry-run, then forgets the password and the site", async () => {
  const keyring = memoryKeyring()
  const entry = () => keyring.get("wordpress-cli", "token:personal")
  const run = (argv: string[], stdin?: string) =>
    runCli(["personal", ...argv, "--json"], { keyring, service: fakeServiceApi(), ...(stdin ? { stdin } : {}) })
  expect((await run(["session", "start", "--site", FAKE_SITE, "--login", login], password)).code).toBe(0)

  const unchosen = await run(["account", "remove", "--yes"])
  expect(unchosen.json()).toMatchObject({ error: { code: "validation_error", reason: "account-remove.no-choice" } })

  const dry = await run(["account", "remove", "--keep-data", "--dry-run"])
  expect(dry.code, dry.err).toBe(0)
  expect(dry.json().item).toMatchObject({ dry_run: true })
  expect(entry()).not.toBeNull()

  const kept = await run(["account", "remove", "--keep-data", "--yes"])
  expect(kept.code, kept.err).toBe(0)
  expect(kept.json().item).toMatchObject({
    profile: "personal",
    data: "kept",
    revoked: null,
    removed: expect.arrayContaining([{ kind: "sign_in", target: "the WordPress application password of personal" }]),
  })
  expect(entry()).toBeNull()
  expect((await run(["session", "status"])).json().item).toMatchObject({ state: "missing" })

  expect((await run(["session", "start", "--site", FAKE_SITE, "--login", login], password)).code).toBe(0)
  const deleted = await run(["account", "remove", "--delete-data", "--yes"])
  expect(deleted.code, deleted.err).toBe(0)
  expect(deleted.json().item).toMatchObject({ data: "deleted", revoked: null })
  expect(entry()).toBeNull()
})
