# Preservation update, 2026-12-13

See the [current handoff](CLOSEOUT_PROMPT.md) for the six unfinished branches, recovery steps and verification limits. The [feature inventory](docs/contracts/feature-delivery-inventory.md) and [workflow designs](design/workflow-studio/HANDOFF.md) are source records. They do not establish runtime support.

六條分支嘅未完成工作同復原步驟已記錄喺交接文件。清單同設計圖唔代表功能已通過驗證。

# Every README picture renewed where it can be, 2026-10-27

Asked to renew every screenshot the README shows and push. The README shows 90 pictures. What
was renewed, how, and what was not, with the reason, is below; every renewed picture is a genuine
capture of the packaged build of `157a7219` or of a live published site, and nothing was
substituted for a picture that could not be retaken.

**Route.** This container has no Windows and no hidden desktop, so the committed launcher's
route was mirrored on Linux: `electron-builder --dir --linux` packaged the app (the BlueMap CLI
jar staged from release v1.0.2130's own asset at its published digest, manifest naming its fork
commit `fcfea026`), `scripts/launch-worldlens-linux.sh` launches it under Xvfb with the same
switches on a fresh profile, and the capture matrix attaches over CDP as it always did. The
matrix in one long session degraded (surfaces timing out, then a renderer crash at test 19), so it
ran chunked with `WORLDLENS_LEDGER_KEEP`, one fresh launch per harness test: a none-mode run
(145 captures) and a remote-mode run browsing the live Bayville BlueMap (108), merged with
`scripts/merge-screenshot-captures.mjs` into 155 unique targets and synced with
`scripts/sync-screenshots.mjs`. The harness's manifest `method` now comes from
`WORLDLENS_LAUNCH_ROUTE` so it names this route rather than a hidden Windows desktop, and
`freshBundle.ts` looks for the unpacked package where the current platform writes it.

**Renewed (70 of 90).** 58 matrix pictures (the shell, first run, settings and its sections, the
wizard, Kid Mode, themes, tabs, notifications, the viewer's control bar, menu pages, marker studio
and the rendered map, the last of those with the live Bayville tiles); 14 Kid Mode and Adult Mode
pictures re-pointed from the `lowlevel-*` set to their renewed matrix twins (the `lowlevel-*` files
stay in the gallery as the record of the Lowlevel input route of 2026-08-19); the old Home
catalogue picture re-pointed to the renewed Home dashboard, since the harness itself declares the
catalogue surfaces replaced (issue #171); the two live Bayville Pages pictures from the sites as
served (receipt `docs/runtime-proof/live-pages-bayville-20261027.json`); and three dated layout
proofs retaken from the current source as `*-157a7219.png` by
`scripts/capture-linux-cdp-proofs.mjs` at 800x600 CSS and scale 2 (first-run caption, bilingual
light caption, adoption discovery with Docker's daemon unreachable; receipt
`docs/runtime-proof/linux-cdp-layout-proofs-20261027.json`), the earlier proofs retained.

**Not renewed (20 of 90), each said so beside the picture.** The five pre-rewrite guide
pictures, deliberately, because they exist to show the pre-rewrite shell. The four cloud-render
history pictures and the public-Pages retry, which record real GitHub-dispatched renders. The
probe-world map on `dingdingchae.github.io`, whose URL is recorded nowhere. The config workspace
proof, retained; `config-screen.png` is renewed beside it. The menu regex builder, the three
reset-settings super-confirmation states and the profile manager, which did not open within the
harness's 20 s on this route in any run, retried on fresh launches. The historical-alpha version
layout: the live Vanilla catalogue in this build lists releases and snapshots only (twelve
catalogue pages, 5,816 entries) and a search for alpha or beta returns nothing, so the state does
not exist to photograph; the receipt records it.

**Inventory.** `app-playwright-manifest` now lists exactly what `manifest.json` lists (155) at
the current interface digest; the 11 targets the run kept but did not retake sit in
`app-playwright-manifest-retained-20260815` with the previous digest and the reason per file;
the 10 viewer pictures the remote run produced moved there from `app-playwright-map-dependent`,
which keeps its 5 untaken targets; `linux-cdp-layout-proofs-20261027` holds the three new proofs;
the live-pages group records both renewals and both non-renewals per target. The evidence check
passes every structural rule and still grades the untouched groups (`lowlevel-*`,
`hosted-deployment`, `packaged-release-issues-180-183`, the retained group, the five remaining
map-dependent targets) as pictures of an older interface, which is true. The clone had to be
unshallowed for the check to run at all; `sync-screenshots.mjs` no longer trips over
`docs/screenshots/archive/`.

**Defects the captures showed.** On the New server wizard's version step at 150 % scale the
"Wiki" link label wraps onto two lines beside every version row. Not fixed in this pass.

**Not verified.** The packaged Windows application and the hidden-desktop route; `box-shadow`
and the other properties outside the token check; the four timing-out surfaces, which may be a
harness budget issue on this slower route rather than a product defect.

# Every interface surface on the design system, 2026-10-27

The rule in `docs/design-system.md` - a component names a token, never a value - is now a
check, and the tree passes it. `scripts/check-design-tokens.mjs` scans the desktop interface,
the documentation site, Wharf, the md3-check and kid-check instruments and the render page for
`border-radius`, `font-size`, `transition` and `animation` literals and for `var(--md-sys-*,
<fallback>)` declarations whose fallback is not the token's value; `--fix` rewrites them;
`pnpm design-tokens:check` from `design/` runs its node:test file and then the check.

What the first run found and did: 1,024 findings across 206 files. 579 literals were already on
the scale and were named; 381 were off-scale and moved to the nearest step, the larger on a tie
(157 at 0.8125rem to `body-medium`, 53 at 0.9375rem to `body-large`, 14 corners at 10px to
`medium`, 12 at 14px to `large`, the rest in the script's printed table); 43 fallbacks were
corrected, among them every colour in the hosted sign-in prompt (it carried Material's baseline
purple) and in Wharf; four long ambient animations are declared `material-exempt:` with their
reasons.

Design-system changes: the token sheet publishes the spec shape names as canonical with the
short names as `var()` aliases, `extra-long1..4` durations, and the disabled content/container
opacities; `colors.css` is generated from `colors.ts` (`colors:write`, `colors:check`,
`colors.css.test.ts`) and exported as `@worldlens/design-system/colors.css`; the body-medium
tracking is the exact 0.015625rem in the sheet and in `markers.scss`. The marker sheet now maps
all 38 colour roles from the Vuetify theme (`markers.colorRoles.test.ts`). Wharf links
`colors.css` and reads its window background from `DARK_SCHEME`; kid-check reads its from
`KID_SCHEME` through the same deep import md3-check already makes, which adds `@worldlens/ui` to
its dependencies and three lines to the lockfile. The site's `tokens.css` moves its pill to
9999px and `title-large` weight to 400; `tokens.parity.test.ts` holds every shared token equal
(typeface excepted) and `settingsChrome.test.ts` now expects the tokens for the asymmetric
card. `check-webapp-parity.mjs` runs the purity rule without the upstream webapp submodule,
covers Wharf and both instruments, and lost a dead `if (false)` block.

Verification, in a Linux container, source and headless browser only:

- `pnpm lint`: 22 errors, all in files this change does not touch (`app/src/main/*.test.ts`,
  `chunkerConfigComposition.ts`, `javaResolution.test.ts`, `WorldDownloaderScreen.test.ts`);
  pre-existing on `main`, left alone.
- Typecheck green for ui (vue-tsc), site, wharf, kid-check, md3-check, render-actions and
  design-system, after building their package graphs (`pnpm build` itself needs the
  `vendor/BlueMap-Material` submodule, absent here).
- Suites: design-system 3/3, md3-check 17/17, site 918/918 after the two test updates above,
  `node --test scripts/check-design-tokens.test.mjs` 15/15; whole workspace 13,228 passed, 8
  failed: 7 fail identically on the parent commit, 1 (site school mode) passes 3/3 in isolation.
- `node scripts/check-design-tokens.mjs`, `node scripts/check-webapp-parity.mjs` (7 surfaces
  pure), `pnpm published-text:check` clean; `check:private-terms` skipped (no term file here).
- Built ui and site driven in headless Chromium at 800×600 and 1440×900: no horizontal
  overflow, no console errors, in dark and light for the site and dark for the ui (the ui's
  stored theme choice was not applied by the init script, so its light theme was not driven).

The 55 `packages/app` files that fail to collect do so because `@worldlens/bridge` and
`@worldlens/parts` were not built in the container; they are not assertions. Not verified: the
packaged Windows application, hidden-desktop captures, the capture matrix,
Wharf and kid-check launched as Electron windows, `box-shadow`, `line-height`, `padding` and
`gap` (outside the check's scope by design).

# World generation on GitHub Actions from the dialog's configuration, 2026-10-23

The world generator's GitHub Actions runner is real for the built-in synthetic engine. `main` is
`23ad4a01` (`795241f3` the feature, `23ad4a01` the record check-offs), fast-forwarded from
`ai/feature/20261023-worldgen-workflow` after CI runs 2121 and 2122 were green on it.

What landed: `design/packages/shared/src/worldGenerationConfig.ts` builds and validates the one
JSON document (version 1) the dialog exports; `.github/workflows/worldgen.yml` generates, verifies,
packages and renders a world from it and can publish it as a prerelease asset and dispatch
`render-world.yml`; `scripts/worldgen-config.mjs` validates the document on the runner through the
built shared module; `WorldGeneratorDialog.vue` shows the document read-only, takes an account and
repository, and starts the workflow through `worldgenActions:dispatch`
(`design/packages/app/src/main/worldgenactions/ipc.ts`, over the CI render transport); the channel
is in the bridge inventory, the preload type and the hosted capability profile (`github` opt-in);
`dispatch-github-workflow` left `UNWIRED_STEP_KINDS`. The workflow is pinned in
`scripts/lint-workflows.mjs` (142 actions over 9 workflows) and named in the cloud runner inventory
(30 jobs). `docs/world-generation-in-actions.md` and the matching site article document it.

## Live proof on GitHub

- `worldgen.yml` run 40026980431 (`main` `23ad4a01`), dispatched with the document the dialog's
  defaults produce for seed 20261023 and world name `gui-test-world`: 1000x1000 blocks, format
  1.20.4. All four jobs succeeded: generate (3,969 chunks, 4 region files, 16,290,367 bytes,
  spawn 500/66/488; `gui-test-world.zip` 8,152,060 bytes, SHA-256
  `531f1b0a4bb9daf4963982b974781b6ab7af433258e49dab7ab35192532f3dda`), publish (prerelease
  `world-gui-test-world-40026980431` with the zip, `SHA256SUMS`, `generation-config.json` and
  `generation-receipt.json`), dispatch (started `render-world.yml`), and the in-run map compile
  (961 hires tiles with the BlueMap CLI jar from ci.yml run 2123, `generated-map` artifact 34,300,364 bytes beside `generated-world` 8,149,016 bytes; the run took about four minutes end to end).
- Independent check in this container: the published zip's SHA-256 matches `SHA256SUMS`, it holds
  `level.dat` and `region/r.0.0.mca`, `r.0.1.mca`, `r.1.0.mca`, `r.1.1.mca` (16 MiB), and the
  receipt's `config` is byte-identical to the document that was dispatched.
- `render-world.yml` run 40027085151 (run 21), started by the chain job with
  `world-source=release-asset`, `world=world-gui-test-world-40026980431/gui-test-world.zip`,
  `map-id=gui-test-world`: the plan job downloaded the asset, verified it, measured 4 region files
  holding 3,969 chunks over blocks 0..1023, planned one shard in one wave, and checked disk
  (about 3 GiB needed, 84 GiB free). One shard rendered, the merge verified 961 of 961 hires tiles byte for byte with none missing or unexpected, `settings.json` and `textures.json` present and the lowres pyramid built at every level (16, 4 and 4 tiles), and the `rendered-map` artifact (33,966,961 bytes, 1,033 files) plus `webapp` were uploaded. The run completed successfully at 21:35 UTC, about six and a half minutes after the chain job started it.

## The red release job this proof exposed, and its repair

CI run 2123 on `main` `23ad4a01` failed in its release job: the world prerelease above targets
that same commit, the "Resolve release tag" step counted any non-draft release on the commit as the
application's nomination, and the next step rejected `world-gui-test-world-40026980431` as outside
the `v<major>.<minor>.<run>` schema. Every other job of run 2123 passed; no application release
exists for `23ad4a01`. The lookup now accepts only tags in the release schema, with the watched
step and release job fingerprints re-reviewed in `scripts/lint-workflows.mjs`. Any other workflow
that publishes a release on a `main` commit (a chunker conversion with `artifact-and-release`, for
example) would have tripped the same check.

## Verification on the tree

Typecheck passes for shared, bridge, app, ui and site. Tests: 22 shared config, 8 runner inventory,
10 dispatch IPC, 8 hosted policy, 12 dialog (two new for the GitHub runner), the plan and docs index
suites, 55 site content, 6 handoff and roadmap guards, 33 workflow lint and 3 drift tests pass;
`node --test scripts/worldgen-config.test.mjs` passes 3. `workflows:check`, `workflows:drift`,
`published-text:check`, ESLint and Prettier on the touched files pass. The generate steps also ran
locally against a dialog-built 64-block document and produced `level.dat` and a region file.

## Not verified here

The vanilla-server engine on GitHub Actions (refused by design), the packaged Windows dialog
dispatching for real (the dispatch path is unit-tested; this container has no GitHub CLI account),
and every native Windows item already listed above. The GitHub CLI device sign-in was offered four
times during this pass and not approved within its 15-minute windows; dispatch and verification
went through the GitHub connector and the public API instead.

# Managed workflow integration, 2026-10-23

The eight preserved 2026-10-22/23 branches are merged into `ai/feature/20261023-managed-workflow-integration`
from `49d009b5`: managed hosting, typed configuration and generation coordinator, discovered commands
and bots, render identity and workspace leases, map drawing and discovered command controls, the
managed workflow design references, the productive generation and hosting UI, and the parent wiring
checkpoint. The only merge conflict was `CLOSEOUT_PROMPT.md`, now one consolidated continuation.

The parent checkpoint's continuous integration run 2115 failed because `buildManagedMapHost` bundled
`../server/src/annotations/hostEntry.ts` from a branch that did not carry it. After the merge the
bundle builds (`dist/managed-host.mjs`). The three lane registrars that nothing called are now wired
from the main entry: `registerGenerationIpc` and `registerBotIpc` beside the server registry, and
`registerManagedHostingIpc` beside the render storage. `mcserver:config:discover` has a main-process
handler. Where this build cannot supply a live input, the handlers answer with the exact reason:
hosting deployment has no origin/TLS configuration surface, bots have no protected account store or
game-protocol connection, and a development build without a recorded source commit cannot export a
hosting context. Nothing is reported as available that cannot run.

Repairs in the same branch: #184 (`e84f6c3e` cherry-picked; short-height rail keeps More, compact
labelled rows, bounded menu, focus restore) and #176 (a polling region watcher proves itself live
with a self-probe after `ready`, re-arms a mute watcher up to three times, then reports `failed`
through `getLiveness()`/`onArmFailure()`, which `MapUpdateService` turns into one visible warning
while its loop stays alive). The `ui` package's vite build and vue-tsc typecheck exceeded Node's default
old-space memory limit on the merged tree, so both scripts raise that limit to 4 GB. Four app type errors from the merged
lanes were fixed (Buffer typing in two hosting tests, an unsupported `cache` fetch option, and
per-lane vitest configs excluded from the app tsconfig).

Documentation: six new feature documents (`managed-hosting.md`, `server-generation.md`,
`server-configuration-editor.md`, `bots-and-commands.md`, `map-drawing-and-commands.md`,
`render-identity.md`), indexed in `docs/README.md` and `docsModel.ts`, with six matching site
articles reachable from the existing server, hosted-mode and Java render path articles. Redirect
stubs and the rail repair record are named exemptions in the docs index guard with their reasons.

## Verification on the integrated tree

Full workspace build passes (20 packages, with the `ui` memory limit raised). Full workspace
typecheck passes (20 packages). Vitest over the whole workspace: 1,110 test files, 13,871 tests;
1,097 files and 13,815 tests pass, 7 files and 46 tests are skipped, and 6 files with 10 tests fail,
of which two files (`worldlensIdentityResiduals`, `notificationPolicy`) failed only on a changelog
regeneration that this shallow clone cannot perform correctly and that was dropped before the push;
rerun after the drop, both pass and the generated changelog's own test keeps its one pre-existing
trailer failure. The three remaining failing files predate this branch and fail on `main` for the
same reasons: `cirender/cloudConfig.test.ts` passes a Windows path that is not absolute on Linux,
`java/staging.test.ts` pins strings the staging script no longer contains, and
`runtimeSettings/completeness.test.ts` lists 38 inventory paths that have moved. ESLint reports the
same 22 errors in the same 11 files as `main`; the nine the merged lanes introduced are fixed.
`workflows:check` is clean (8 workflows, 134 pinned actions). `published-text:check` passes after
rewording two memory-limit sentences and allowlisting two historical branch identifiers.
`check-feature-delivery-inventory` passes (109 required IDs, 514 pending surface requirements).
The rail Chromium proof passes 96 geometry and 5 focus cases; the 12 watcher and 10 map update
service tests pass. `screenshots:check` and `format:check` are red exactly as on `main`.

Baseline on `main` `49d009b5` in the same container, for comparison: typecheck fails on build order
(`wharf` before `dockhand` is built), 41 failed tests in 362 files (almost all unresolved
`@worldlens/*` imports from unbuilt packages), 22 ESLint errors in 11 files, 2,112 prettier
warnings, and `screenshots:check` stops on three historical capture commits that are not in the
clone. None of these were introduced here and none were altered except where this branch touched a
file.

## Not verified here

Exact root `build.bat /s`, native WSL render acceptance, hidden-desktop captures (the twelve planned
configuration scenes, the remaining language/theme/size/zoom tuples, the seven stale older image
groups), the management exit/restart native proof, the installed-update application, any real Docker
build or registry operation, any real generation run, any real bot or game-protocol connection, and
the packaged Windows application. All of these need the physical Windows host; this branch was
prepared in a Linux container. PR #188 was closed as superseded; its branch is retained.

# Handoff

## Current continuation (2026-10-15)

Production follow-up: the readiness commit 8e8d79f is on main. Live inspection exposed the separate archive homepage and explicit production article list; the current fix adds the bilingual notice there and includes readiness/build guides, making 64 articles. Six assembly cases, the site build and focused isolated Chromium observations passed. The notice fits 1280x900 and 390x844 widths; both guide routes expose their actual source paths with no observed page exceptions. These checks do not establish native Windows or full display acceptance. Discussion progress posting is blocked by integration permissions. Read current CI and deployment refs before claiming delivery.

Implemented a read-only saved-host SSH-process readiness API and guided memory/port controls. All eight prerequisite observations preserve strict SSH trust and never enable installation, Next or Create. Nine focused feature files passed 169 tests; documentation/site content passed 93 tests; build/staging and inventory checks passed 15 tests. Application, UI and site type checks and focused lint passed. The maintained viewer now builds before workspace consumers; the complete Linux workspace build passed, and the Docker source path now matches the CLI consumer. Native Windows root build/installer, live SSH, Docker runtime and current remote CI remain unverified. The delivery ledger now tracks 107 IDs across five scopes with 505 pending surface requirements, including practical onboarding and per-control information guidance. See docs/server-management/ssh-process-readiness.md and docs/build/maintained-viewer.md. Remote installation, invocation-bound console, Bedrock, version-specific controls and broader acceptance remain unfinished.

## Previous verified native increment

Previously verified source increment: SSH-process persisted ownership, strict registry/factory/IPC routing, actual capability publication, bounded server-list refresh, stale-response isolation and explicit unknown status are implemented. Exact build.bat /s passed at f1d51b2dd46c7f193d1e5a5e8474bc2e3961b5ab, digest 265f934eb3eb386ed05884c71aecb09fffc053c934e9c8855862ef06715d58a4. The full UI type check passed separately. An earlier concurrent build/type-check attempt exhausted host memory; both failed producers ended before the successful serial retry. All 153 distinct cases across the selected transport/lifecycle/registry/IPC/UI-model/list/store runs passed; the final status edit passed 24 list/store cases and independent bounded review. A fresh hidden native fixture at 1280x752 and 800x600, English/dark with CDP scale 1.5, displayed Unknown for the missing SSH host and disabled Start/Stop. Recorded interaction intervals contained zero console errors, unhandled exceptions or page errors, and the minimum-size document had no horizontal overflow. Four recorded native process identities, both listeners and the named desktop are absent after normal Close. The temporary profile remains retained after the preceding automatic-approval rejection, so cleanup acceptance is incomplete and captures remain unpromoted. See docs/server-management/ssh-process-lifecycle.md and docs/evidence/ssh-process-unavailable-f1d51b2d.json. The next bounded unit is typed SSH-process creation preflight and rich wizard readiness, followed by verified remote installation and invocation-bound console. Live host, creator, file and full display acceptance remain pending. The complete inventory remains 105 IDs, five scopes and 495 pending requirements. Production-documentation delivery e760be54 is on main; the current SSH source unit is prepared for main integration. No installer, release or production deployment is claimed.

Current SSH-process increment: internal Linux lifecycle foundation and 18 controlled cases are implemented. Reconnect uses persisted ownership and verifies unit metadata, executable, cwd, argv and a stable invocation. Forced termination is deliberately unsupported because unit-name signalling is not atomic with invocation checks. SSH status probes share the remaining absolute stop deadline. The prior adoption default-runner fixtures now explicitly supply unavailable safeStorage; all 21 selected cases and the full main-process TypeScript check pass. The first root build rejected uncommitted source and produced no acceptance receipt. The exact clean-source build.bat /s retry passed at d791518f2494465b0277bcea244ff48fc0ad80a9, source digest c6af32e7ec2120f9358f16316a6567c83270821f16ba8b392e5e4101989a5212, with receipt prepare/finalize/verify and runtime checks. Both hard-stop and absolute-probe-deadline regressions were observed red with protections removed, then restored byte-exactly and passed. Independent final bounded source review is dry. Main and preservation remote refs both contain d791518f. Correction: the TypeScript hosting article did not reach the production archive output, so the earlier built-article claim was unsupported. The production plugin now reads three complete current Markdown articles directly, preserving the original59 and producing62 total. Four focused assembly/conversion/preservation/negative cases pass, missing-article mutation was red then restored green, and independent bounded source review is dry. Table rows use safe code blocks and lists use real list blocks. Inline Markdown links, rebuilt captures, article navigation and live publication remain pending. Exact root build passed at94b73f9cca3b60272f46c3c4e0270b921b0686a3, digest cbb2060fbbc9d691cf61af8394d21d3fbf94e125997c4102ad2c98ac454ed7a0. The rebuilt article rendered at1440x1000 and emulated390x844 with zero body overflow/unnamed controls, but26 console messages and one unresolved-image404 made runtime acceptance fail. Diagnostic captures and raw events are retained privately. Nine recorded owned processes and both listeners are gone after Browser.close and verified owned-server teardown; the temporary profile is retained, and the combined cleanup command was approval-rejected. Source repair now keeps initial src/d bindings inert, removes invented generic verification/date claims and unrelated thumbnails, and supplies exact paths for the three current articles. Six source cases pass; rebuilt retry remains pending. Installation/files, registry, console, creator and GUI integration plus live remote acceptance are unfinished. The full inventory remains 105 feature IDs, five scopes and 495 pending requirements. No installer, release or production deployment is claimed.

Latest verified caption increment: e9cad90a383667fe25354b472e64a2076730aa49. Exact build.bat /s passed, source digest 0c5da3f543ba70acbda9048adce8b48527e9f8d6c6b4e0b2e848b031e8f4b98c. Twenty-four setup/provenance checks pass. Forty-eight validated layout receipts and independently inspected original captures cover dark first-run and light home, three language modes, normal/minimum CSS sizes and four CDP scale values, with no caption overflow or overlay occlusion observed. Native physical scale was 150%; emulated scales are not additional physical DPI proof. The genuine initial capture is promoted, registered in both inventories and linked in README. Normal close left four recorded owned processes, the listener and named desktop absent. Physical DPI, light first-run, date localization and other consumers remain pending.

The public feature inventory now uses ordinary identifiers and prose. The default publication scan includes that JSON and its independently maintained required-ID list. A deliberate omission mutation made the new regression fail; byte-exact restoration returned green. Twenty-four publication/inventory tests pass. The gallery reports 240 PNGs, 13 categories, 10 wiring boundaries and 10 passing negative mutations. The full inventory retains 105 IDs, five scopes and 495 pending acceptance requirements. Earlier history is preserved without rewriting. Full server targets, Bedrock/version-bound rich controls, other workflows, installer/release, current-presentation refresh and live documentation/wiki acceptance remain unfinished. Preserve the task branch and private evidence; integrate only this verified bounded unit into main.

Earlier entries retain their original historical verification states, not current pending-state claims.

Exact root build passed at ede318b124b894c8176762b868c943abfa0832aa, source digest aee3cb46451ae4ceba932cd764bd4da912a00acefc3dc73e9d68fb1764bf05af. The fresh native initial screen rendered Version 1.0.0 and recorded update event 2026-10-11T12:46:53.018Z, localized with seconds and EDT. However the setup overlay covered the right end of that line: caption bottom 40 CSS pixels, dialog top 24, native hit testing resolved to setup-card header. Independent pixel/source review confirmed this separate occlusion. Eight English dark-theme emulation tuples were retained as diagnostic observations, not passing full front-screen acceptance. Normal close left four recorded owned processes and the debug listener absent. The source repair reserves the measured caption height in the setup overlay and constrains its content/footer to the remaining viewport. Rebuilt native validation is next. Additional reviewed consumer mappings retain all 495 pending acceptance requirements. The full goal remains unfinished.


Root candidate 6620f987 stopped at the existing documentation-gallery completeness check because the newly promoted PNG lacked its separate evidence-inventory group. The exact historical-source group, genuine caption, source digest/hash and validated capture time are now registered. The gallery reports 239 PNGs, 13 categories and 10 passing negative mutations; the publication scan passes. The GUI type check passed with 3072 MiB at 0033110e, and the later change touches only build-event timestamp validation and its focused tests. Invalid explicit calendar dates reproduced red before the UTC round-trip repair and now pass all three build-event checks. Exact root retry and native provenance acceptance remain pending.


Pending next unit: the desktop initial caption now renders version and update-event provenance through the existing metadata channel. build.mjs records the actual build event once, independent of the legacy source-commit timestamp, and freezes it into desktop/hosted bundles. The renderer accepts only canonical timestamps with explicit build/release origin; missing, invalid, source-only and unclassified metadata remain unavailable. Sixteen caption/component checks and three build-event checks pass. Both timestamp-origin and initial-caption-consumer negative regressions were observed red, restored byte-exactly, and their four selected cases returned green. The first broad GUI type check exceeded its default approximately 2 GB old-space memory limit and is not a passing verdict. The final bridge declaration is synchronized; a fixed-input 3072 MiB retry, exact root build and native front-screen acceptance remain pending. This unit is preserved as unfinished until those checks complete.


Latest verified delivery: main and the preservation branch contain 82727748029d3b1c140d052924a775ac52de52a4. Exact build.bat /s passed, source digest 2a303218906a935c55e40a70d2e6d0edd3d1a14fa7ca603232a99654f2c2fec1. Fresh hidden native interaction rendered all 35 historical-alpha rows and showed complete unavailable reasons without the measured Wiki overlap. Three validated version-1 layout receipts cover 1280 x 752, 800 x 600 and 640 x 600 CSS viewports, English dark theme at 150% scale. The representative genuine PNG passed evidence-promotion validation and is linked in README with its original source and capture date. Normal Cancel and Close left all four recorded owned processes, debugging listener and named desktop absent. Other language/theme/scale tuples remain unverified. Additional feature consumer mappings retain all 495 pending acceptance requirements; source mapping does not prove feature completion. The active all-feature goal, SSH-process target, Bedrock/version-bound controls, installer, full current-presentation refresh and broader runtime acceptance remain unfinished. Retain the task branch and private evidence. No new release or production deployment is claimed.


Current continuation: exact root build passed at a629c31c823155c9974b3b50fd849fcc330c684b. Hidden native interaction rendered all 35 historical-alpha entries on page two with zero console/page errors or unhandled exceptions in observed intervals. The run separately measured the unavailable-version text extending about 90 CSS pixels beyond its button into the Wiki action at 1280 x 752 CSS pixels and 150% scale. A validated version-1 layout receipt retains the original geometry and genuine capture. The source repair wraps version content, stacks narrow rows, and exposes the complete availability reason outside the disabled button with accessible metadata/reason descriptions. All 46 focused wizard/model checks pass; the reason-specific regression was observed red and restored green. Exact rebuilt layout acceptance remains pending. Normal background Cancel and Close left zero recorded owned processes and zero debug listeners. Captures remain private pending evidence promotion. Thirty additional source mappings cover 15 features on desktop and documentation surfaces without upgrading any of the 495 pending acceptance requirements. Full feature delivery, SSH-process hosting, Bedrock/version-bound controls, installer, current presentation evidence and main integration remain unfinished.

Earlier entries below retain their original historical verification state.

## 2026-10-11 all-feature and BlueMap continuation

Latest verified root source: dfb4aaef0a577a684785217c8c9ae013a209f49c, source digest ba167dc009a2a9c94772fad4cc84f30cf453be2715b25fa759f7209749e1182a. Exact `build.bat /s` passed receipt prepare/finalize/verify and runtime checks. The hidden native run verified a credential-free renderer URL, unauthenticated HTTP 403, onboarding with download declined, home, server list, flavour cards and all four Java channel groups. Observed plan intervals reported zero console errors, unhandled exceptions and page errors. Four owned processes and the debug listener were absent after normal GUI close, and the named desktop was no longer present. Captures remain private pending promotion; the full scale/language/theme matrix is unverified.

The built catalogue contained 918 Vanilla entries. An independently confirmed pagination defect left the 35-entry historical-alpha family empty when expanded on page one. The next source repair moves to the family's page on expansion, preserving the 500-row bound and exact selection across page navigation. Its focused regression was observed red before repair and green afterward; 45 wizard/model checks pass. Exact rebuilt GUI acceptance remains pending. The private finding-image lane failed before generation with Bad Request; no image is claimed. Front-screen provenance, SSH-process hosting, Bedrock/version-bound controls and the broader 495 acceptance requirements remain unfinished.

The exact root build passed at ec104ecfb78064aeed86b7dbf2e8fa1ad7d15a46, including receipt prepare/finalize/verify and main/preload/engine/UI/runtime checks. Source digest: ad9f1fb8052143d131abe3de10ba4377540c167f15d4d96ca202b1b75df1ccaa. The genuine hidden native run showed first-run welcome, licence, download decline, storage and home states; captures remain private pending complete promotion/observation receipts. The owned app is absent after background close. The next candidate removes the redundant session credential from the renderer startup URL, retaining the existing exact-origin authorization header. HTTP checks pass 17 with one host-dependent symlink skip; rebuilt startup remains pending. The full acceptance ledger still has 495 pending requirements. The completed historical forge audit enumerated 406 release bodies, 109 issue bodies, 341 issue comments, nine discussion bodies and 226 top-level discussion comments, with every nested-reply connection exhausted. All 32 identified editable comment corrections were published and read back. Historical commit messages were retained without rewriting.

Root candidate dfae5fa0 passed frozen-lockfile acquisition and workspace scheduling, then the renderer build exceeded the explicitly selected 1536 MiB Node limit (exit 134). The next attempt requested concurrency 1 and 3072 MiB; the resulting package log remained concurrent. CLI viewer staging also still read the official comparison checkout and silently skipped its missing bundle. It now consumes the maintained fork, requires HTML/JS/CSS assets and fails before replacing existing output if the source is incomplete; two focused checks pass. Four historical forge comment corrections were published and read back; a decorative workflow emoji was preserved as an ordinary public symbol. Full historical forge coverage remains incomplete.

Root candidate 132e2f35 passed BlueMap CLI compilation and receipt preparation, then stopped on ERR_PNPM_TASK_CYCLE (app -> bridge -> app). The bridge source has no app import and explicitly keeps that dependency direction out of its contract. The unused reverse development dependency and its lockfile importer are removed; ten bridge checks pass. Exact root retry remains required. A bounded forge audit identified five editable historical comments needing publication-boundary correction, so the wider audit is still incomplete.

The live release-tag check now selects v5.29-9-g5294ba3e. The regenerated changelog presentation and publication checker pass: 415 files, 119 externally supplied terms, 139 reviewed exact-position homonyms/identifiers. All 18 checker tests pass, including a generated-output red/green regression and historical command/meaning preservation. This is a bounded source/publication check, not a complete historical forge or shipped-package audit. The exact root build retry and all-feature runtime acceptance remain pending.

Preserved implementation candidate 1fbeeab91465cfee131f3147a33dc1073c24b397 is on the task branch. The public-documentation wording correction is separately verified on main f4fc1421. Worldlens then compiled the fork CLI, but the root run stopped before the workspace build because two task-generated Kotlin session files dirtied the official reference submodule. Both exact files were moved to a task-owned temporary preservation directory and SHA-256 read back, with no tracked source discarded. The run also exposed a missing v5.29 tag in the fork checkout, causing a 5.23-115 label despite the correct source commit.

The next candidate provisions only the reviewed official release tag, verifies its peeled commit, ancestry and actual selection by Gradle's describe command, and uses a bounded fetch. Old source-matching stamps without release provenance rebuild. Bootstrap/release-tag checks pass 25 cases. Local staging now requires the exact source, release, version, size and digest receipt and emits the strict packaging manifest; eight focused cases pass. An additional 24 feature/surface source mappings retain pending runtime/capture acceptance. The next exact root run remains pending. Projects discovery is unavailable because the current account lacks read:project; implementation continues without changing account scopes.

The current task requires every applicable canonical feature across the desktop, hosted workspace, documentation website and embedded viewer. The new inventory tracks all 105 ids with explicit scope decisions and pending implementation/runtime/capture evidence. It does not mark source presence as complete behavior. Historical Java channel discovery and typed renderer grouping are implemented; 46 focused tests pass. The portable acquisition release tag/root-layout repair passes six focused tests. Full root build, UI evidence, SSH-process hosting, Bedrock/version-bound configuration and the broader inventory remain unfinished.

BlueMap official v5.29 has been merged into the Material Design 3 candidate while retaining its six contributions. Its separate root CLI build passed at ef40bdd3 with archive/source inspection recorded in the fork's handoff. Worldlens root builds failed acquisition, were interrupted under measured host memory pressure, or stopped before the workspace build as described above. No successful Worldlens build or installer is claimed. No production servers or user profiles were changed.


## 2026-09-05: large-world proof, Chunker round trip, downloader, settings, integration

Integration branch `integrate/puppies` (base `main` at `365fb3be`) carries every lane of this
pass; each merge was verified independently on the integration tree before the next one
landed (build, `tsc`/`vue-tsc` at zero errors, `check-webapp-parity`, `lint-workflows`, and
the touched-area vitest suites). The broad suite at `7f6f4e40` was 141 files, 1,580 tests
passed, 5 skipped. Later merges were verified with 82, 134, 33, 182 and 127 focused files
respectively, all green. The final pre-`main` verification is recorded below the table.

| Row | State | Evidence |
| --- | --- | --- |
| Measured 1 GB fixture | verified | `fixture-1gb-seed-1001`, 1.20.4, 1,000,002,111 decimal bytes, 238 regions, 243,665 chunks, 153 s, provenance JSON with manifest SHA-256 |
| Measured 10 GB fixture | verified | `fixture-10gb-seed-2002`, 1.20.4, 10,000,003,649 decimal bytes, 2,380 regions, 2,436,647 chunks, 2,208 s, provenance JSON |
| GitHub Actions render, 1 GB | verified | `builders-home/wl-render-1gb-20260904` run 33929016654: success, 25 min 55 s, 15 jobs green, 12 shards; `rendered-map` downloaded: 60,759 tiles, `textures.json.gz`, 2.4 GB |
| GitHub Actions split upload, 10 GB | verified | app's own `uploadWorldForRender` through the production credential broker: 7 parts, 10,000,846,398 bytes, sha256 `c1529343…`, 27 min 08 s |
| GitHub Actions render, 10 GB | verified | run 33932567847 exposed the defect (30 shards green, one merge group killed twice by runner memory, exit 143: lod-1 lowres compositing held every shard's PNGs at once, plus a flat 32-shard group); fixed in `cbd07077`; run 33941015721 attempt 2 with the toolchain pinned to `a79d63be` succeeded at 05:22Z: 39 jobs green, six merge groups, `map-lowres` (2,883 files, zoom 1–3, textures) plus six `partial-hires` artifacts inspected |
| Java to Bedrock to Java, 1 GB | verified | real Chunker CLI: 347 s + 245 s, 243,665/243,665 chunks matched, 162 documented-loss only, 0 undocumented, 0 missing, 0 extra, verdict clean |
| Java to Bedrock to Java, 10 GB | stopped, not verified | first attempt killed by the harness's own 50 min timeout (fixed: byte-scaled timeout); the 4 h rerun completed the Java to Bedrock leg and was 4.6 GB into the Bedrock to Java leg when the user stopped local work because the machine was lagging; rerun from `scripts/fixtures/round-trip-chunker.mjs` when the machine is free |
| Chunker on GitHub Actions, 1 GB | verified | `chunk-world.yml` from `a924d330` in `builders-home/wl-render-1gb-20260904`, run 33949082305 success in 10 min 52 s; `converted-world.zip` matched its SHA256SUMS and holds `level.dat` plus a 178-file LevelDB, 372,080,983 bytes, within 0.005 % of the local conversion |
| Chunker round trip, 10 GB, local | verified (`clean`) | Both legs through bundled Chunker 1.19.1 (3.75 GB Bedrock, 10.0 GB back); the harness comparison segfaulted once (fixed in `0ffcf0af`), then `--compare-only` on the retained legs: 2,436,647 / 2,436,647 chunks, all matched, 0 undocumented, 0 missing, 0 extra, only DataVersion and heightmap changes; `docs/evidence/roundtrip-10gb-r3-evidence.json` |
| Docker render of the 1 GB world | verified | Released image `ghcr.io/ding-ding-projects/worldlens-cli:1.0.2006` with `-c /data/config -r`, config generated by the image itself; ran paused/unpaused around the Chunker legs, finished 17:xx UTC with exit 0; `web/maps/overworld/tiles/0` holds 60,426 tile files, `settings.json` and `textures.json.gz` present, 2.4 GB; the GitHub Actions render of the same world produced 60,759 hires tiles, the difference is lowres/pyramid layout between the two BlueMap builds, not missing area |
| Left rail More menu and label clipping (#180) | verified, released v1.0.2031 | the overflow menu bound a second click on its own activator and closed itself in the same press; compact rows now wrap a long label instead of ellipsizing; packaged captures in `packaged-release-issues-180-183` |
| Convert screen folder buttons disabled (#181) | verified, released v1.0.2030 | the world list read its picker from an injection only three screens provide; falls back to the dialog bridge, or states its reason |
| Chunker not bundled, Get Chunker no-op (#182) | verified, released v1.0.2035 | the jar shipped all along; the resolver never looked in resources and the screen never listened for the picker's fix event; bundled-first with a pinned digest, afterPack assertion, verified download fallback; jar proven inside the nupkg |
| Chunker destination ignored, label overlap (#183) | verified, released v1.0.2034 | the route picker listened on each radio, which owns no model inside a radio group; handler moved to the group, route persisted, 16 px token gap |
| Adversarial review of the day's commits | 13 of 16 fixes released v1.0.2038 | six-lens finders, three refuters per finding, one fixer per confirmed finding with a red-first test, independent verification; three duplicate fixes retained unmerged on their branches (df239244, f27ac3bd, 6ff5b62d) |
| Capture-evidence debt | five stale groups | the four pre-existing groups plus `packaged-release-issues-180-183`, which the evidence guard grades as older than the tree because later commits touched the interface source after v1.0.2035; refresh from a current release |
| Shipped v1.0.2008 templates, tiny world | verified | `builders-home/wl-render-10gb-20260904` run 33949562730 on the packaged `render-world.yml` bytes (toolchain pin `40680d79`): success in 9 min 16 s, `rendered-map` 2,238,322 bytes |
| Chunker screen exposes every dispatch input | verified | `28294f9d`: eight of the ten `chunk-world.yml` inputs had no control; all ten now wired and validated on both sides, `scripts/check-chunker-ui-inventory.mjs` plus `workflowUiInventory.test.ts` fail when one is missing. Debt: the chunker copy surface is not yet in the copy coverage gate |
| App fetches multi-group renders | verified in the built app | `545b74e3`: `collectRenderedMap` assembles `map-lowres` + every `partial-hires-N` with per-part digests and Range resume; a gap refuses as `map-parts-incomplete`. Six tests watched red then green. Then proven from the packaged v1.0.2012 build (extracted `.nupkg`, isolated profile, hidden desktop, CDP): `resumeCiRender` on a seeded dispatched record for run 33941015721 fetched `map-lowres` + `partial-hires-0..5` (17,533,159,711 bytes, every artifact byte-exact to GitHub), 30.6 min, app summary `outcome: rendered, verified: true`, 607,585 tiles in `tiles/0` with every entry of every part present and no duplicates. Gap: no UI path to fetch a run this device did not dispatch (the record had to be seeded), a implementation subagent is adding one |
| Fetch a render made elsewhere | verified in the built app | `ef213554`: Cloud Render card lists a repository's completed `render-world.yml` runs (run name now `Render <map> (<dimension>)`, template version 6) and collects one this device never dispatched; `#finishRecordedRun` now requires only the run id. 12 new tests, one watched red then green; 57 focused files green, tsc/vue-tsc 0, drift/lint/parity clean. Driven in the packaged v1.0.2016 app: list, select and fetch all worked, 17.3 GB fetched and verified, then registration refused (`artifact-not-a-map`) because attach assumed the local project's map id. `450fe89d` derives the map id from the run title and the artifact contents (`artifact-multiple-maps` refusal names the candidates, editable `Register as map` field), 7 new tests, one watched red then green. Re-driven in packaged v1.0.2018 against run 33941015721: the map-id field stayed empty (that repository's runs still carry the pre-v6 title "Render world"), collect fell back to the artifact's own `fixture_10gb`, and the Renders list shows `fixture_10gb · GitHub's runners · Finished`; `sync.json` stage rendered, 607,585 tiles under `web/maps/fixture_10gb` |
| Negative Chunker cases | verified | corrupt input, invalid settings, interrupted, unwritable destination: all correctly refused |
| Local Docker destination | verified (2026-09-05) | Docker engine reachable in a later session; the released `worldlens-cli:1.0.2006` image rendered the 1 GB fixture to 60,426 tiles, see the Docker render row below |
| Local 10 GB render | partial | stopped at 6.75 %, resumable |
| World downloader | merged, verified | main-process wiring, bridge namespace, screen, bilingual copy, docs article and index rows; reachable from the Work pane, `jobRegistry`, and the command palette |
| Left rail job shortcuts | merged, verified | seven shortcuts with dedicated short labels in both languages, overflow folded into an anchored More menu with its own search and regex builder, primary destinations never scroll away; three real-build defects found and fixed by measuring the DOM; captures at 1280x800 and 1280x600 committed with their own inventory group |
| Settings dialog revamp | merged, verified | M3 token layer and list-row anatomy, single-column layout below 600 px, break-word wrapping, one-line search, consent-facts grid floor removed; ten real captures incl. 200 % scale committed; short search label given its catalogue entry |
| Issue #175 | fixed, open | scrollbar-toggle layout loop in the anchored regex popover, `scrollbar-gutter: stable`; kept open until a built-artifact capture exists |
| Chunker review fixes | merged | schema editor types, 21 copy keys, 167 focused tests |
| Changelog | current | regenerated through v1.0.1978 (375 versions, 1,872 entries); trailer guard anchored to line starts |
| Capture evidence | committed | twelve real CDP captures (settings at six tuples incl. 200 %, rail shortcuts, downloader, #175 popover) under `docs/screenshots/` with `scripts/capture-settings-cdp.mjs` and inventory group `lowlevel-cdp-settings-rail-2026-09-05`; gallery guard 230 PNGs green |
| `check-screenshot-evidence.mjs` | pre-existing red | four older groups (`app-playwright-manifest`, `app-playwright-map-dependent`, `lowlevel-ui-e2e`, `hosted-deployment`, ~154 images) carry interface digests older than the tree; proven red on `main` at `365fb3be` in a throwaway checkout (exit 1), so this pass did not cause it and did not hide it; refresh needs the full Playwright/map-fixture/hosted pass |

Dead ends worth not repeating: `zip` is not installed on this host (use Python's zipfile);
the first tiny proof run stalled for an hour on `actions/setup-node` with no log blob (a
hosted-runner stall, cancel and redispatch); a heredoc ate a backslash and put real newlines
into a string literal (edit such lines with raw strings and read them back).

Release: not yet cut from this branch. The `main` tip is still `365fb3be`; `integrate/puppies`
is a fast-forward ahead of it. Every lane has landed. The whole-tree verification at `ded937e7` (build, both typechecks at
zero, lint-workflows and parity green, 68 articles, 230 PNGs, 7/7 node tests) ran 1,035 vitest
files: 1,020 green, 6 skipped, 9 red. Every red was a completeness guard catching the new work
and every one was fixed by its owning lane and re-run green individually on the integrated tree
(`586e7429`, `74d40c12`, `6c6412e8`); drift, lint-workflows, parity, gallery, bundle and the
node tests were green again at `6c6412e8`. The second whole-tree vitest run at `6c6412e8` was
stopped by the user before it finished because the machine was lagging, so the last complete
whole-tree vitest verdict at that time was the one at `ded937e7` plus the nine individually
re-verified files. The full run was then repeated on the released commit `40680d79` on a quiet
machine: 1,030 test files passed, 6 skipped, 0 failed (2026-09-05T04:37:58Z to 05:04:10Z).

## 2026-09-04: preservation handoff, runtime matrix incomplete

The measured generator and lifecycle repair are integrated in `main` at `4b342447`.
Its integrated checks passed 62 tests. Build-path repairs through `8fbee4ad` are also
published. The direct cheap headless driver now converts CSS coordinates to native
client pixels, preserves field text, verifies delivered values, and uses explicit HWNDs
without a visible-screen fallback. Seven driver/privacy checks passed. At 150% scale,
the corrected native click selected Map in the real packaged UI.

Release `v1.0.1974` targets `4b342447`. Its 426,460,042-byte full package was verified
against published SHA-256 `e26ef63bbfe0f3e3f0128fcb39e9f7fc67632ae3fb046179ececc720a7f0f140`.
The extracted executable is unsigned. The real UI reached the generator dialog through
Map, Make a map, and Generate test world. No 1 GB or 10 GB generation was started in
this pass, and no large-world rendering, conversion, server boot or lifecycle result is
claimed. The older successful cloud smoke used 64 MB and skipped Pages.

Preserved implementation branches:

- `task/large-world-proof-20260904`: `b713cda934ef8510c40625a95f3135bdca5eafe8`
  adds shared localization and current documentation after the integrated generator.
  68 focused copy/content tests and UI typecheck passed; this follow-up is not integrated.
- `task/server-creation-proof-20260904`: `0ef6a5696ce445085e033bbfed3008ad528ebac3`
  contains local/SSH container creation, verified image profiles and rollback, Fabric
  launchers, Forge/NeoForge installers, and official Spigot BuildTools. Final focused
  checks passed 130 tests, with application and UI typechecks passing. Actual JVM,
  BuildTools and container execution through the packaged UI remain unverified.
- `task/chunker-complete-20260904`: preserve the latest branch tip and review its handoff
  before integration. The first dispatch/adapter increments were followed by fixes for
  schema composition, source-format proof, sender ownership, image provenance and
  edition-aware output checks. These must not be inferred complete from older tests.

Resume with the verified package in a fresh profile, the documented screenshot-home
override, a new hidden desktop and a newly discovered HWND. Generate the two measured
worlds through the UI, then prioritize GitHub Actions rendering into task-owned
`builders-home` repositories, including Pages previews and complete downloads. Continue
Java-to-Bedrock-to-Java and every supported non-AWS destination and server type afterward.
AWS remains excluded. EULA consent is limited to disposable tests. Preserve production
workloads. Retain all unfinished branches and worktrees; cleanup is not complete.

## 2026-09-04: measured generator integrated; cold compilation repaired

`4b342447` integrates measured generation, preserved cancellation/resume, and renderer
lifecycle cancellation. The integrated writer, dialog, IPC and bridge checks passed 62 tests.
The requested full-size packaged UI runs have not started yet.

The subsequent local build exposed stale composite TypeScript state: preparation removed
`dist` but retained `.tsbuildinfo`, so dockhand reported success without emitting its entry
point and wharf could not resolve it. A real-compiler regression first failed on retained
incremental state; preparation now removes package build-info files along with their outputs.

## 2026-09-04: exact Java bootstrap verification repaired

The build's Java probe compared `25.0.4` from the quoted version line with the manifest's
`25.0.4+7`, rejecting the correctly installed runtime. It now checks the release and runtime
build independently, allowing only the optional `-LTS` suffix. Two focused tests passed,
and `ensure-build-java.ps1` verified the real installed runtime without downloading again.
Acquisition has a 180-second deadline and uses the verified framework archive helper.
The project-local `diagnose-worldlens-build-bootstrap` skill records the method. Current
application packaging and the requested large-world UI matrix remain unverified.

## 2026-09-04: large-world UI verification in progress

The new pass starts from `79e27c48` and prioritizes GitHub Actions rendering through the real
desktop UI into task-owned `builders-home` repositories and GitHub Pages. AWS is excluded.
The prior successful Actions run used a 64 MB world and skipped Pages, so it does not prove
the requested 1 GB or 10 GB rows. The recorded large local fixtures have not yet been located.

The headless driver now omits renderer authentication queries from diagnostics and capture
receipts and checks the complete DevTools target inventory before attachment. Its three
focused privacy tests pass. A new project-local diagnosis skill records the working launch,
window selection and URL-redaction method. This is tooling proof, not large-world acceptance.
Generator UI wiring, full Chunker configuration and destination dispatch, server creation,
current packaging, and the full runtime matrix remain in progress.

The supported `build.bat /s` route exposed a portable-tool bootstrap failure: the shell could
download Node but could not resolve `Get-FileHash`. Acquisition now hashes and extracts with
framework APIs and has a 120-second download deadline. Eleven focused build/bootstrap tests
pass, including real ZIP extraction, refusal before extraction on a wrong digest, and a
fixture where the two archive cmdlets are unavailable. The complete build is not yet verified.

## 2026-09-04: destination smoke test at 1 GB and 10 GB, and a double-install that hung a button

**Two synthetic worlds, generated by the committed `worldgen` and measured rather than estimated.**

| World | Bytes | Regions | Generated in |
| --- | --- | --- | --- |
| 1 GB | 1,026,097,718 | - | 138 s |
| 10 GB | 10,271,638,069 | 2,500 | 1,659 s (27.6 min) |

**The 1 GB rendered clean end to end: 3,571 s (59.5 min), exit 0.** 62,354 tiles across four LOD
levels, 2.49 GB of output. Validated with the shipped tool rather than by eye:

```
static-host --check  →  servable: true, 62,500 files, 2,486,253,550 bytes
                        missing: [], oversized: [], missing assets: []
```

That is also the first time `prepareStaticHost` has been run against a real multi-gigabyte map
rather than a fixture.

**The 10 GB render was stopped at 6.75%, deliberately.** It had produced 43,349 tiles and was
reporting a 10-hour ETA, which is consistent with the 1 GB run and gives a usable figure: roughly
one hour per gigabyte of world on this machine, single process. Nothing about it failed. Anyone
resuming it can point `render10/config/maps/overworld.conf` at the world again; BlueMap picks up
where it left off.

### Destinations

**GitHub Actions: verified end to end.** Run `33908043476` built the CLI, measured and planned, rendered
one shard, and produced a 103 MB `rendered-map` artifact. Its receipt carries a real plan
fingerprint and per-phase free-space measurements, so it is evidence rather than a green tick. The
world it rendered is published as the `smoke-world-2026-09-04` release so the run is repeatable.

**SSH: transport verified.** Two inventoried hosts answered and returned live state.

**Docker: blocked, and not routed around.** `com.docker.service` is Stopped, this session is not
elevated, and starting it is refused. The LAN hosts are not a substitute and were not used: one
runs the live Minecraft server alongside ten containers, another is ARM with 3 GB and twelve live
user containers, and the third answers ping but times out on SSH. Rendering on either would risk
workloads that have nothing to do with this.

**AWS: excluded at the user's instruction.**

### What the sweep found

The suite went from 11 failures to **13,195 passing, zero failures**, and the typecheck baselines
from 39 and 10 to zero. Three findings are worth carrying:

**Double-clicking Install Java ran the whole download twice and hung the button.** `provisionJava`
waited for whatever held the Java lock without asking which kind it was. Waiting for a *check* and
then provisioning is the point of that code; waiting for a *provision* and then provisioning is a
second install of something just installed - and the second promise never settled, so the spinner
stayed up for good.

**An interface was declared twice in one file**, so TypeScript merged the two into a type that
disagreed with itself about whether a paused backup's kind can be null.

**Three fixtures set `canPause` twice in one object literal**, where JavaScript silently takes the
second - so all three ran as `true` while appearing to offer a choice.

廣東話同步：兩個世界都係用 committed worldgen 整出嚟，數字係度出嚟唔係估。1 GB 行足 59.5 分鐘
render 完，62,354 塊 tile，2.49 GB 出品，用個 shipped tool 驗過真係出得街。10 GB 行到 6.75%
特登停低 - 唔係壞咗，係夠數推算：呢部機大約一 GB 世界一個鐘。

GitHub Actions 全程行得通，有 103 MB 地圖同真嘅 receipt。Docker 塞住咗:個 service 要 admin 先
開到，而 LAN 嗰幾部機各自行緊人哋嘅嘢，唔可以攞嚟撞。


## 2026-09-04: released baseline, a completed Material Design 3 token set, and one recorded hang

**The verified release baseline is `v1.0.1951`**, non-draft, targeting `cccade07`. Its assets were
downloaded and opened rather than read from the release page: the Squirrel set is complete
(`Setup.exe`, `RELEASES`, full `.nupkg`), the `RELEASES` manifest's recorded size matches the
`.nupkg` byte for byte, and the bundled BlueMap jars carry 49 Material Design 3 colour roles, 15
type roles, 12 fixed roles and five `Chunk_1_12` entries. The previous handoff named `v1.0.1718`,
which was 233 releases stale.

**Every canonical token role now exists.** The palette had 32 of the 49 colour roles and 7 of the
15 type roles, and the interface looked fine - which is the problem worth remembering. A surface
asking for a role that does not exist inherits whatever is in scope and renders plausibly, so two
thirds of a design system went missing without a single report. `scripts/check-webapp-parity.mjs`
now names every role individually and requires each colour in **both** themes, because one defined
in light and forgotten in dark renders correctly for whoever is checking and wrongly for everyone
else. It runs from the suite at `design/packages/app/src/main/cirender/materialPurity.test.ts`.

**The purity gate covers four surfaces**, not the map alone: the vendored webapp, the documentation
site, the desktop interface and the render page. It refuses a colour that is neither a palette role
nor an exemption declared in so many words with `material-exempt: <reason>`. An earlier version
matched the prose of the comment above a line, so whether an exemption counted depended on which
synonym somebody reached for.

### What the suite actually says, and how many runs it took to find out

**13,146 passing.** Getting a trustworthy number took three runs and the first two were both
misleading:

- The first exited **0 with an empty log**. That is the "no tests" shape, not a pass, and believing
  it would have shipped every defect below.
- The second gave counts but the harness truncated the log before the file names.
- Only a JSON reporter named them - and that run exited **1** where the first had exited 0.

Four failures were fixed. Two were introduced during this session: `prepareStaticHost` was choosing
between the compressed and plain texture names by whether the call writes, which is wrong for the
desktop preflight (it writes nothing but previews a publish that will); and the one-button
repository creation added five copy keys to the template and none to the catalogue, so all five
rendered their English fallback in every language. One assertion was stale rather than wrong - a
preservation merge taught the Java seam to report the source a runtime was really found at, and the
older test still demanded `provisioned` for a runtime found on `PATH`. And `apostropheConvention`
was not a copy problem at all: it built its scan directory from `import.meta.url` without decoding
it, so **a checkout whose path contains a space** arrived as `%20` and every read failed with
ENOENT. It passes for whoever set the repository up.

**One failure remains and is deliberate: [#177](https://github.com/Ding-Ding-Projects/worldlens/issues/177).**
`runner.pause.test.ts` hangs for 30s and fails consistently. The cap is the suite's **own**
`waitUntil`, not vitest's, so raising `--testTimeout` changes nothing - that is the first thing
anybody will try. It is left unfixed on purpose: the obvious repair would make it green whether or
not the runner's pause handling is correct, and that handling is precisely what it exists to check.

Issue #162, which recorded a red baseline, was **closed as stale** - both suites it named now pass,
verified individually. A stale red-gates issue is worse than none, because the next person to see a
failure finds their suite listed as known and stops looking. That nearly happened here.

### Gates, all green

```
node scripts/lint-workflows.mjs          8 workflows, 134 pinned actions, 6 watched release steps
node scripts/check-workflow-drift.mjs    8 workflows agree with the repository
node scripts/check-webapp-parity.mjs     8 contracts across 95 webapp files, 4 surfaces
cd design/packages/site && node scripts/assert-{article-bundle,screenshot-gallery,archive-controls}.mjs
```

The Worldlens skill said the workflow linter had drifted badly and carried two unresolved
fingerprint defects. It does not; that has been corrected in the skill, so a later pass does not
read a clean run as suspicious.

### Boundaries this handoff does not cross

The deployed map at `builders-home` **still predates all of this** - its CSS carries zero
`md-sys-color` tokens, so it is stock upstream until a render runs against the new release. The
Material Design 3 work is verified in the shipped jar and in a locally rendered 500x500 world
driven through the cheap headless route, both themes captured. It is not verified on that
deployment, and nothing here claims it is.

廣東話同步：今次 verified baseline 係 `v1.0.1951`，installer 同 jar 都下載返嚟開過睇過，唔係
淨係睇 release 頁。Palette 之前得 32 個色角色同 7 個字級，睇落又冇問題 - 呢個先係最麻煩，因為
搵唔到嘅角色唔會嘈，淨係靜靜雞攞錯個值；而家 49 同 15 齊晒，個 guard 逐個名咁點，仲要兩個
theme 都要有。

個 suite 跑咗三次先問到真話：第一次 exit 0 但一個字都冇，如果信咗就成 batch 出咗街。修好四個
，兩個係今次自己搞出嚟嘅，一個係舊 assertion，一個係 path 有空格就爆。仲有一個 #177 特登唔
修 - 因為求其修法會令佢綠但唔代表個 pause 真係啱，而個 test 本身就係查呢樣嘢。

`builders-home` 上面嗰個地圖仲係舊嘅，未 render 過新 release，呢度冇claim過佢已經係 Material Design 3。


## 2026-09-02: current verified baseline and unreleased integration candidate

> **Superseded on 2026-09-04.** The baseline named below, `v1.0.1718`, was current when this was
> written and is 233 releases behind. See the section above for the verified one. Kept rather than
> edited, because a handoff is a record of what was true when somebody wrote it, and quietly
> rewriting the number would erase the fact that it went stale.

The single verified release baseline for this handoff is `v1.0.1718`, the non-draft Windows
release whose installer was downloaded and checked against its published tag. The documentation
and feature lanes being reconciled here are not a release. The integration candidate is the
`codex/integration-docs-repair` branch at `265e7d441d92edc3d31f0a0bce24cdbb6ed324ad` before the
parent integration merges the feature branches, and it remains unreleased pending packaged proof.

Source-complete documentation now records the 88 catalogue rows split `29/6/7/7/2/37`, the
converter and local model tooling contracts, runtime settings, SSH host profiles, the complete
version catalogue, the creative studio and the built-app smoke plan. The adoption article now
describes source wiring as present rather than unreachable. None of those source records is a
substitute for a packaged Windows run, a real remote host, a live local model service or refreshed
capture evidence. Those proof boundaries remain open for the parent integration and release pass.

廣東話同步：今次 handoff 唯一 verified release baseline 係 `v1.0.1718`，installer 已經由 published
tag 下載返嚟核對。呢條 documentation 同 feature reconciliation branch 唔係 release；parent merge
之前嘅 integration candidate 係 `codex/integration-docs-repair` 嘅
`265e7d441d92edc3d31f0a0bce24cdbb6ed324ad`，仲未出街，等 packaged proof 先可以講 release。

而家 source-complete 嘅記錄包括 88 行 catalogue，分布 `29/6/7/7/2/37`，converter、local
model tooling、runtime settings、SSH host profiles、完整 version catalogue、creative studio
同 built-app smoke plan。adoption 文章亦已經改到講 source wiring 存在，唔再講成 unreachable。
不過 packaged Windows run、真 remote host、live local model service 同 fresh capture evidence
仍然係 parent integration 要完成嘅 proof，唔可以由 source record 冒充。

## 2026-08-25: the application in a browser, a deployment tool, and one gate that will not go green

### What shipped

Three ways to run this now, not one. The desktop installer as before; the same interface served
from a container and opened in a browser; and Wharf, a second desktop application that puts a
container image on a machine, locally or over SSH. The container image is built for both
architectures on every push.

Released and verified as `v1.0.1713` and `v1.0.1718`: both non-draft, both tagged at exactly the
commit that was pushed, and in both cases the installer was fetched to confirm it downloads and
begins with a real executable header rather than merely appearing in the asset list.

### The defect worth reading about

A hosted deployment with a password showed the entire application to anyone who opened it. Every
destination, every control, every empty state, and a 401 behind all of it.

The server side was already complete, which is exactly why this lasted. The gate refused every
call, and `/bridge/session` would say whether a password was required, in a handler whose own
comment said it existed so the interface could show a prompt. Nothing ever asked it. So the
password protected the data perfectly and told nobody it existed, while the interface rendered
"Let's make your first map" as though it were ready to work.

No test could have caught it. Any test that could would have had to already know the prompt was
supposed to exist. It was found by opening a real container in a browser, which is the argument
for doing that at all.

### The gate that is red, and why it stays red

`cd design && npm run screenshots:check` fails on three groups whose images no longer match the
interface the tree builds. That is not new: at commit `58d054d8` the recorded digest already did
not match, which was proved by checking out that commit and computing it.

The cause is now known and recorded in issue #171. The desktop capture matrix publishes its
images only on a full pass, and one spec, `captures the map and server profile manager`, cannot
connect to the application. Three explanations were tested and eliminated: tracing (it fails with
tracing off, only faster), accumulated debugging sessions (it fails on a freshly launched
application run alone), and a stray second target (there is exactly one, titled Worldlens). With
tracing off the real error appears: the debugging socket connects and the handshake never
finishes.

This is why the images are stale rather than merely old. Anyone who changed the interface and
tried to refresh them met this same wall, so they have drifted with every change since.

**Do not fix it by bumping the recorded digests.** That turns the gate green and makes 117 images
confidently mislabelled records of an interface that no longer exists, which is the single failure
the check was written to catch.

A fourth group, `app-playwright-map-dependent`, is blocked differently: it needs a rendered map
web root, which CI produces in its own render job and which a development machine does not have.

### What was fixed rather than filed

The hosted capture group had no harness at all. Its authority was a sentence describing what
somebody once did by hand, so its pictures could not be refreshed or checked. `scripts/capture-hosted.mjs`
now starts its own deployment on a port it has proved free, reads that deployment's startup banner
back before trusting it, and refuses to proceed unless the browser exposes exactly one page at
exactly the expected address. It clears cookies first, because otherwise the signed-out capture
silently becomes a second signed-in one. That group is green.

The local installer build was also refusing artifacts CI had already accepted, because it checked
every executable in the packaged tree for a signature while CI excluded the vendored Java runtime.
The runtime is Eclipse Adoptium's and carries Adoptium's signature; that is not this project
signing anything.

### Open

- #171 the capture matrix cannot complete

Closed since this section was written (checked on GitHub, 2026-10-23): #168 (2026-09-03), #169, and
#170 (2026-10-23, the committed capture harness and inventory group exist). Their lines are removed
here; the issue records remain the history.

### 廣東話同步

而家有三種方法行呢個 app:裝喺自己部機、喺 container 度用 browser 開、或者用 Wharf 幫你
擺個 image 落機。已經出咗 v1.0.1713 同 v1.0.1718,兩個都驗過:tag 對正 commit,個 installer
真係載得落嚟。

最值得睇嘅係嗰個窿:設咗密碼嘅 hosted 版本,邊個開都見到成個 app,後面全部 401,但係
由頭到尾冇問過你密碼。server 嗰邊一早做好,得前面冇問,所以冇人為意。要開真嘅
container 落 browser 睇先捉到,寫幾多 test 都捉唔到。

影相嗰個 gate 依然係紅,而且我入 session 之前已經紅咗。原因查清楚咗,寫喺 issue #171。
唔好用改 digest 嚟扮綠,咁樣一百幾十張相會變成「講明係新版但其實係舊版」,正正就係
個 check 想攔嘅嘢。

## 2026-08-24: BlueMap CI installer manifest seam

The Windows installer path now consumes one authoritative BlueMap CLI manifest from the
reusable jar build. `tools/describe-jars.mjs` emits the schema with the exact source
repository, source commit, version, release filename, byte count, and SHA-256. The new
`scripts/stage-packaged-jars.mjs` validates that record and the physical JAR, stages it into
`tools/oracle/out/jars`, and writes the packager manifest consumed by
`design/packages/app/electron-builder.config.cjs`. Missing, stale, tampered, path-traversal,
wrong-version, wrong-digest, absent-JAR, malformed identity, oversized, and symlinked inputs
fail before electron-builder starts. Version, source commit, workflow run ID, and run attempt
are validated before the downloaded artifact is touched. Containment, symlink identity, size,
and JAR bounds are checked before the bounded streaming digest pass.

The build workflow uploads the manifest with its jar index. The Windows package job passes the
reusable job's version and source commit into the canonical staging command, then collects safe
build and package evidence with `always()` and non-masking uploads. Focused cold-fixture tests
cover the success path, refusal cases, and deliberate mutations of the canonical identity call
and digest comparison. Local app build, typecheck, package-contract tests, actionlint structural
validation, diff checks, and the public vocabulary scan remain the verification record. The
repository workflow linter reports exactly 18 reviewed-inventory findings outside this lane, so
its remaining verdict is not green proof.

## 2026-08-24: catalogue hardening continuation

The catalogue lane now ingests the complete Mojang manifest without a fixed version cap and
records the raw manifest digest as `sourceRevision`. Main-boundary response reads are bounded
before decoding, redirects are rejected, all upstream response shapes and HTTPS URLs are checked,
and cache reads validate nested records, timestamps, duplicate ids, digests, and URLs. A partial
refresh keeps a failed flavour's prior rows but marks that flavour stale with its last fetched
timestamp and failure reason. Missing Mojang server artifacts remain visible disabled rows.

The selected exact row can ask the main process to verify its Wiki article through a bounded
HEAD or fallback GET and a local verification cache. HTTP 403, 408, and 429 stay
`offline-unverified`; 404 and 410 are unavailable. The wizard now pages 500 filtered rows at a
time, groups `26.3-snapshot-9` under `26.3 snapshots`, and uses a searchable picker with its own
regex builder for version, loader, and world-type dropdowns. New catalogue labels are in the
English and Cantonese five-level copy catalogue.

Focused evidence for this continuation: 42 relevant tests passed, including the 5001-entry
manifest, stale partial refresh, deep cache rejection, Wiki verification cache, modern snapshot
families, searchable picker, and mounted wizard. The IPC suite remains unrun because workspace
package declarations for `@worldlens/parts` are not built in this checkout. The copy suite
still reports pre-existing unrelated catalogue and em-dash failures.

## 2026-08-24: complete Java version catalogue lane

The version-catalogue lane now keeps the complete Mojang release and snapshot manifest instead
of the previous newest-25 slice. The main boundary bounds HTTPS responses and timeouts, validates
manifest/detail schemas and URLs, records a cache source revision and timestamp, and serves an
expired cache honestly when offline. The wizard groups exact versions into persistent family rows,
keeps plain search and the adjacent regex builder, bounds mounted rows to 500, and gives every
exact row a Wiki action with an explicit verified, unavailable, or offline-unverified state.

Focused evidence on this lane: the catalogue and UI model suites report 37 passing tests across
large manifests, malformed and oversized responses, cache fallback, family counts and ordering,
plain and regex search, and Wiki URL state mapping. The app and UI typecheck commands still report
the repository's existing missing built workspace package declarations and unrelated errors. No
packaged-artifact capture was run in this lane. The exact commit and any integration evidence are
recorded by the parent session after review.

## 2026-08-23: runtimes inside the installer, and the GUI defects that exposed them

### What the project is now, in one paragraph

Worldlens is a Windows desktop app (Electron shell, Vue renderer, pnpm workspace under
`design/`) that renders Minecraft worlds into BlueMap web maps and manages Minecraft servers.
As of this session its installer is **self-contained**: it carries its own Java runtime and the
Chunker jar rather than downloading them on first use, so a fresh install renders and converts
with the network unplugged. `Setup.exe` grew from 169 MB to 424 MB as a direct result, which is
the intended trade and is stated in `docs/dependency-provisioning.md`.

### Published baseline

| tag         | target commit                              | verified how                                                                                                              |
| ----------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `v1.0.1640` | `214f32f83d346b24b96358d0c4c47c0bf6eee1ff` | `gh release view`: non-draft, non-prerelease, 6 assets all nonzero, tag resolves to that exact commit via `git ls-remote` |
| `v1.0.1637` | `966590b4`                                 | CI reported every run green; this is the first release carrying both the runtimes and the wiring that uses them           |

`main` is `e27ddd9e`. Its CI run had not reached a terminal state when this handoff was
written; treat that verdict as unknown rather than green.

### The bundled runtime, and how to check it is real

`design/packages/app/scripts/stage-bundled-runtimes.mjs` downloads two pinned, digest-verified
artifacts at package time into `dist/bundled/`, which `electron-builder` copies to
`resources/bundled/`:

- Temurin **JRE** `25.0.4.1+1-LTS`, sha256 `4c95451c…`, 58,475,080 bytes compressed and
  **179.1 MB extracted across 320 files**. A JRE rather than a JDK because the app runs `java`
  and never compiles.
- `chunker-cli-1.19.1.jar`, sha256 `327662e8…`, 31,790,149 bytes, the same asset and digest as
  `PINNED_CHUNKER` in `src/main/bedrock/chunker.ts`.

A digest mismatch deletes the bytes and fails the build. Staging is wired into both the
`package` and `make` scripts, so a build cannot silently omit it.

**Verified end to end, not inferred.** This machine has no `JAVA_HOME`, no `java` on `PATH`,
and no provisioned copy, which is the clean-install case. Asked through the app's own IPC from
the packaged artifact, `worldlens.javaRuntime()` answered:

```
source:     bundled
executable: ...\resources\bundled\java\bin\java.exe
runtime:    OpenJDK Runtime Environment Temurin-25.0.4.1+1 (build 25.0.4.1+1-LTS)
```

Before the wiring the same call returned `installation: null`.

**The trap to know about.** Shipping the runtime and _using_ it are separate. Four call sites
resolve a JVM and all four originally passed only `dataDir`: `render/engine.ts`,
`mcserver/ipc.ts` (twice), `java/ipc.ts`, and `index.ts`. With any JDK installed, every one of
them works anyway because `JAVA_HOME` or `PATH` answers, so the omission is invisible on a
developer machine and total on a clean install. `bundledRuntimeWiring.test.ts` pins it.

Direct runtime proof exists for **one** of the four (`java/ipc.ts`). The other three are wired
and guarded but were not exercised at runtime, because the render path needs BlueMap jars that
are not staged locally.

### Gate inventory, measured this session

Green: `shared` 210, `config` 234 (2 skipped), `nbt` 56, `parts` 38, `chunker` 50,
`worldgen` 32, `server` 53, `viewer` 131, `cli` 47 (2 skipped), `site` 828, `md3-check` 17.

Red, all pre-existing and tracked by **#162**: `render-actions` 4 failed of 258, `ui` 66 failed
of 5415, `app` 41 failed of 3547 (last measured before this session's fixes).

`engine` was measured at 1492 tests with 4 failures earlier in the session; three were repaired
and the fourth was a timeout under CPU contention. A fresh per-package sweep was still running
at `engine` when this handoff was written, so treat the engine and app rows as unconfirmed.

### Gates that run against the built artifact rather than source

The signing proof in `ci.yml` recurses the packaged tree, and this matters now that the tree
contains a vendored JRE: Adoptium signs its own binaries, so `jabswitch.exe` and friends report
`Valid`. The gate is scoped to **generated** executables, excluding exactly
`resources\bundled`, and it fails when that directory contains no executables at all. Verified
against the real package: 13 vendored binaries excluded, 1 (`Worldlens.exe`) checked, 0
violations.

CI itself runs **no tests** and says so in its own release notes. A green remote verdict is a
build verdict only.

### Fixed this session

- **Adoption** could open nothing: the shell discarded the discovery failure, returned silently
  on no candidates, and took `value?.[0]`. `AdoptionBrowser.vue` now answers for all four
  outcomes. Guard proven red four ways.
- **Flavour cards drew every option's prose on top of every other's.** `flex-direction: column`
  was set on the `VBtn` root; Vuetify lays out `.v-btn__content`. Fixing that exposed a second
  defect: `height: auto` plus the design system's `corner-full` button default rendered each
  card as an **ellipse**. Corner now spent through the `rounded` prop, confirmed 16px in the
  running app.
- **The server list had no page margins**, so "New server" sat flush against the window edge.
  Now `18px 48px 48px`, matching the catalogue, and the grid is two fixed columns at 14px,
  read back from the running app's stylesheet.
- **`engine` and `server` were aborting**, not failing: a libuv `fs-event.c` assertion killed
  the process. The guard read `major >= 26`; this machine runs Node 24.19.0. CI pins Node 22
  and runs no tests, so nothing caught it. The same abort kills the product while a map is
  watched.
- Three stale tests moved onto real behaviour, and the viewer's `localStorage` double was
  three methods deep so asking it what was stored returned a confident empty answer.

### Open boundaries

- **#162** pre-existing red gates. **#160** stale capture evidence: `docs/screenshots/manifest.json`
  still records `commit: "(local run)"` and `captureMode: "none"`, so no capture is pinned to a
  verified commit.
- `scripts/sync-screenshots.mjs` was retargeted at the local capture matrix because the CI
  `screenshots` job no longer exists; that refresh route has not been exercised.
- The design canvas in the zip publishes a type ramp differing from stock Material 3
  (headline-medium 32/40, title-medium 17/24, body-medium 14/21). The shell renders those
  numbers as hand-written rem literals rather than tokens. Deliberately untouched: moving the
  token ramp off spec is a decision, not a cleanup.

### 廣東話同步

今次將 runtime 塞咗入安裝檔：Temurin JRE 同釘死版本嘅 Chunker jar，兩個都對過 digest。
`Setup.exe` 由 169 MB 變 424 MB，係預期之內嘅代價，文件有寫明。

最重要嘅一課：**「帶咗個 runtime」同「真係用緊佢」係兩件事。** 四個解析 JVM 嘅 call site
原本全部淨係傳 `dataDir`，而只要部機裝過 JDK，四條路都行得好地地，所以喺開發機上面完全睇
唔出，喺乾淨新裝機就完全壞。已經接通，亦加咗守衛釘死。

GUI 方面：flavour 卡啲字疊晒，係因為 `flex-direction: column` 落錯咗喺 `VBtn` 個 root；
改完之後又踩到卡變橢圓形，因為設計系統本身將 button 預設做 `corner-full`。伺服器清單完全
冇頁邊距，粒「New server」貼住視窗邊。

`engine` 同 `server` 唔係肥佬，係直情 abort：libuv 喺 Windows 嘅 assertion。防護寫住
Node >= 26，但呢部機行 24。CI 釘死 22 而且根本唔行測試，所以一直冇人發現。

---

## 2026-08-22 — Reusable WorldLens design system package

Commit `d32e7a24be60fddfa6e95d2a4d84c080c19a37dc` introduces the publishable
`@worldlens/design-system` package at version 0.1.0. The package exports framework-neutral
colour roles, the token stylesheet, WorldLens themes and component defaults, and
`createWorldLensDesignSystem()`. The WorldLens UI imports the package from its real Vuetify
bootstrap and CSS entrypoint; its kid presentation scheme remains product-specific and is
supplied to the factory as an additional theme.

No dependency installation, lockfile update, build, test, type check, static analysis, UI run,
or capture was performed in this ultra-speed lane. The integration owner must reconcile the
workspace manifest changes, install once, and build the design-system, shared and UI packages in
topological order before treating the package as verified or publishable output.

### 廣東話同步

Commit `d32e7a24be60fddfa6e95d2a4d84c080c19a37dc` 加咗可發布嘅
`@worldlens/design-system` 0.1.0。套件有唔依賴 framework 嘅色彩角色、token stylesheet、
WorldLens theme、component 預設同 `createWorldLensDesignSystem()`；WorldLens UI 嘅真正
Vuetify bootstrap 同 CSS entrypoint 已經直接用佢。Kid presentation scheme 仍然留喺產品入面，
只係當額外 theme 傳畀 factory，冇硬塞入共用套件。

呢條超快 source lane 冇裝 dependency、冇改 lockfile、冇 build、冇跑 test、type check、
static analysis、UI 或 capture。Integration owner 要先對齊 workspace manifest、統一安裝一次，
再按拓撲次序 build design-system、shared 同 UI，先可以話產物驗證過或者真係可發布。

---

## 2026-08-22 — Minecraft server hosting manager

Written for the next owner. Assume no prior conversation. `main` is at the tip recorded by the
final commit of this session and every branch named below is pushed and verified against the
remote.

### The rule this work is built on

Every setting is configured through a real GUI control. No command line, no hand-edited config
file, and no bare text box standing in for a control. The full statement, with the value-kind to
control mapping table, is now in `AGENTS.md` under **Every setting is a real GUI control**. Read
it before writing any interface.

### Verified working

- **The Host Server destination.** It was mounted with no event listeners, so every button on it
  emitted into nothing: Manage, New server and each card action did nothing at all. Fixed, and
  guarded by `serverScreenWiring.test.ts`, which reads `App.vue` and fails when any mount ignores
  an event the list emits. An unhandled emit is not a type error, so nothing else could catch it.
- **The create-server wizard can be completed.** It previously could not be on its default
  transport: the server folder field lives on the runtime step while only the resources step
  required it, so a user reached a disabled Next with the fixing field on another screen and no
  explanation. The runtime step now gates on its own folder, the folder arrives pre-filled, and a
  disabled Next names its exact unmet condition.
- **Version is chosen, not typed** — a picker over the live catalogue, each entry carrying its
  release date and a link to its page on the Minecraft Wiki. Typing survives only behind an
  explicit switch, for a version published after the catalogue was fetched. The wiki address is
  constructed from the version name rather than looked up, so a very new version may not have an
  article yet; the wording promises a page for that version rather than claiming one exists.
- **PaperMC's v2 API was retired and answers 410.** Paper and Velocity were silently returning
  zero versions while the interface honestly reported none were catalogued. Both now read the v3
  API, which additionally supplies real release dates and verifiable SHA-256 digests. An opt-in
  test talks to the real APIs and fails when any flavour returns nothing:
  `WORLDLENS_CATALOGUE_NETWORK=1 npx vitest run catalogue.realNetwork` from `design/`.
- **Config round-trip is byte-for-byte**, verified rather than assumed: comments, blank lines,
  key order, indentation and CRLF all survive parse-then-write, across 58 tests.
- **A screen recording is committed** at `docs/recordings/worldlens-tour.mp4`, captured from the
  application's own renderer on an off-screen desktop. The machine's monitor is never recorded.

### Not done, and none of it optional

The records below were reconciled against `origin/main` at `a90f588f` on 2026-08-22. The server
wizard, live version picker, Paper/Velocity v3 catalogue, and byte-for-byte config document model
are landed; the following interface and evidence gaps remain open.

1. **Adoption remains unwired (Issue #150).** `ServerListScreen.vue` emits `adopt`, but all three
   `App.vue` mount sites still omit `@adopt`; `AdoptionReviewDialog.vue` is only referenced by its
   own tests. The read-only backend under `main/mcserver/adopt/` is real and tested, but no
   discovery browser or review flow is reachable from the app.
2. **The config editor is still disconnected (Issue #151).** `ServerConfigEditor.vue` contains no
   `configDescribe` or `configApply` call, so the typed schemas do not reach a user. The five
   server/proxy schemas already present are source-only; Fabric, Forge, NeoForge and the
   `ops.json`/`whitelist.json`/`banned-players.json`/`banned-ips.json` record tables remain missing
   (Issue #158). Defaults and bounds are still marked recall-derived and need upstream checking
   (Issue #159).
3. **AWS hosting is still unreachable from the wizard (Issue #152).** The tested
   `main/mcserver/aws/` backend exists, but `CreateServerWizard.vue` has no AWS route or controls;
   `creditBalanceRemaining` correctly remains `null` because AWS exposes applied credits, not a
   remaining-balance API.
4. **World generation is still unresolved (Issues #153 and #154).** `origin/main` does not wire
   either `lane/world-generator` implementation into IPC, preload or app boot. The Anvil writer
   remains deliberately synthetic; vanilla-accurate generation still requires running the
   downloaded server jar with Chunky and packaging its output.
5. **Screenshot evidence remains stale (Issue #160).** 150 of 229 targets are stale against the
   interface content digest. Recapture only on a frozen tree using the real built-artifact
   harness; see `docs/screenshot-evidence.md`.
6. **Requested client and interaction work remains open (Issues #155–#157, #161).** No fully
   interactive Fabric/Forge/NeoForge/Quilt profile creator has landed (#155); dropping a world
   folder/zip still has no useful inspect/action flow (#156); the remaining rows in
   `docs/search-coverage.md` still need their search and anchored regex builder (#157); and the
   command builder still lacks a second map-picked corner for `/fill` and `/clone` (#161).
7. **Pre-existing red gates remain (Issue #162).** The unrelated app typecheck errors, the
   interface-package baseline, five missing docs-index entries, and the Kid Mode language suite's
   sixth-tile mismatch are still recorded as pre-existing and are not claimed as fixed here.

### Issue reconciliation (2026-08-22)

Issues #150, #151, #152, #153, #154, #155, #156, #157, #158, #159, #160, #161 and #162 are all
still open against `origin/main` (`a90f588f`). Their source or evidence status is recorded above;
none has a verified packaged-runtime or capture result that justifies closure. The already-landed
server-manager work is limited to the verified items listed in **Verified working**.

### Traps that have already cost time

- Files are CRLF; a scripted multi-line replacement written with `
` matches nothing and
  silently changes nothing. Prefer line-based edits and assert the file actually changed.
- The renderer is not inside `app.asar`; it is at `release/win-unpacked/resources/ui/`. Packaging
  the app does not rebuild the interface workspace, so build from `design/` first or package a
  stale renderer.
- Packaging fails with a busy-resource error while the app is running.
- A wrapper's exit status lies: write the exit code into the log itself and read it back.
- `git stash` is shared across every linked worktree on one repository. Two agents stashing
  concurrently collided today and work briefly vanished. Commit instead of stashing.
- A guard nobody has watched fail proves nothing. Two guards written this session were toothless
  until deliberately broken; one truncated its match at the `>` inside an arrow function and
  reported every correct site as broken.

### Verification

Run from `design/`, not the repository root:
`npx vitest run packages/ui/src/components/mcserver packages/app/src/main/mcserver` and
`npx vitest run packages/site`. For interface work, verify against the built artifact rather than
the source: several defects this session were invisible in the code and obvious in the first
capture of the running application.

---

## Earlier sessions

Retained below and not re-verified in this pass, except that issue #89 was confirmed still open.

# Handoff

## Issue #89 — typed banner patterns: lenient malformed-layer boundary

The typed banner reader preserves ordered legacy/current and unknown pattern and
colour data. A malformed list element is consumed, recorded as one bounded
diagnostic, skipped without inventing a default, and later valid layers continue
in order. Diagnostic history retains at most 32 messages and reader-state errors
still propagate. The previously recorded focused acceptance result remains 5/5;
this records update ran no new tests, builds, packaged interaction, or captures.
Real NBT/oracle comparison and packaged same-world render, restart/reopen, and
diagnostic read-back evidence remain open, so Issue #89 stays open.

The acceptance audit also found a source-level renderer seam: `bannerRenderLayers` derives
pattern-specific resource paths, but `BlockStateModelRenderer.renderBanner` currently requests
the shared `minecraft:block/white_banner` material for every layer. `bannerLayerImage` is only a
deterministic fixture/test helper and is not connected to the packaged `TextureGallery` path. The
manifest's base resource path and the oracle README's banner count were corrected in the Issue #89
audit lane; no renderer repair is claimed without the prohibited build/runtime proof. The next
owner must correct that seam, then run the real oracle and packaged-viewer evidence against one
exact release before closure.

### 廣東話同步

Typed banner reader 會保留 legacy/current 同未知 pattern、colour 嘅次序同資料。
壞咗嘅 list element 會 consume 完、留一條 bounded diagnostic、跳過而唔亂估
default；後面啱嘅 layer 照次序行。Diagnostic 最多 32 條，reader state error
仍然會報。之前 focused acceptance 仍然係 5/5；今次 records update 冇加跑
tests、build、packaged interaction 或 captures。真 NBT/oracle、same-world
packaged render、restart/reopen 同 diagnostic read-back 仲未有，所以 Issue #89
繼續 open。

今次 acceptance audit 亦搵到 renderer seam：`bannerRenderLayers` 會計出每層
pattern-specific resource path，但 `BlockStateModelRenderer.renderBanner` 依家每層都攞
共用 `minecraft:block/white_banner` material。`bannerLayerImage` 只係 deterministic
fixture/test helper，未接去 packaged `TextureGallery` 路徑。Issue #89 audit lane 已修正
manifest base resource path 同 oracle README banner count；冇喺禁止嘅 build/runtime proof
之前聲稱 renderer repair。下一位 owner 要先修好呢條 seam，再用同一個 exact release 跑真 oracle
同 packaged-viewer evidence，先可以考慮關 issue。

## CI artifact-only workflow update (2026-08-19)

The visible workflow diff reduces `.github/workflows/ci.yml` to five retained jobs: `check` is a
separate workspace build that uploads no release artifact; `jars` builds the seven BlueMap jars;
`package` produces the Windows installer; `test-world` produces the generated world and
rendered-map artifacts; and `release` publishes from the three artifact-producing inputs. The
release dependency graph is exactly `[package, jars, test-world]`; `check` is not a release gate.

The workflow-lint/static-analysis job (`workflows`), the real-Java configuration round-trip test
job (`config-java-roundtrip`), the screenshot capture job (`screenshots`), and the Windows Lowlevel
UI end-to-end job (`lowlevel-ui-e2e`) were removed. The screenshot-evidence step was also removed
from `check`. The workflow now runs no tests, lint, typecheck, static analysis, accessibility
checks, or screenshot/capture checks. This is an accepted delivery tradeoff: a release may ship
from code whose tests would fail, and those checks are separate local work rather than release
conditions.

This records update ran no tests, lint, typechecks, builds, installer sessions, workflow
dispatches, packaged runtime sessions, or captures. The workflow-policy change itself is already
represented by the verified `v1.0.1349` row in the six-phase ledger; the later records-only
reconciliation was published as `v1.0.1373` for commit `873eb0eae7c5b9208c3570a15cf81cf9704a29c7`.
Neither release supplies packaged-reader interaction, restart/reopen, or runtime proof.

### 廣東話 / Cantonese

今次見到嘅 workflow diff 將 `.github/workflows/ci.yml` 收窄到五個保留 jobs：`check` 係獨立
workspace build，唔會 upload release artifact；`jars` build 七個 BlueMap jars；`package` 產生
Windows installer；`test-world` 產生 generated world 同 rendered-map artifacts；`release` 就
由三個產物 inputs 發布 release。Release dependency graph 準確係
`[package, jars, test-world]`；`check` 唔係 release gate。

Workflow lint/static-analysis job（`workflows`）、real-Java config round-trip test job
（`config-java-roundtrip`）、screenshot capture job（`screenshots`）同 Windows Lowlevel UI
end-to-end job（`lowlevel-ui-e2e`）已移除，`check` 入面嘅 screenshot-evidence step 都移走。依家
workflow 唔跑 tests、lint、typecheck、static analysis、accessibility checks 或
screenshot/capture checks。呢個係已接受嘅 delivery tradeoff：release 有機會由一份 tests 會
fail 嘅 code 出發，而呢啲 checks 係 workflow 之外嘅 local work，唔再係 release 條件。

今次 records update 冇跑 tests、lint、typechecks、builds、installer sessions、workflow
dispatches、packaged runtime sessions 或 captures。Workflow policy change 本身已經由六行
ledger 入面 verified 嘅 `v1.0.1349` row 記錄；之後 records-only reconciliation 就用
`873eb0eae7c5b9208c3570a15cf81cf9704a29c7` 發布成 `v1.0.1373`。兩個 release 都唔代表
packaged-reader interaction、restart/reopen 或 runtime proof 已完成。

## Issue #59 — safe product migration source and evidence boundary (2026-08-19)

Issue #59 remains **open and unverified**. The current source contains two focused compatibility
fixes: profile-migration JSON writes use the shared bounded retrying atomic replacement helper and
clean up their unique temporary file, while UI and documentation-site storage migration accepts
the exact legacy `material-bluemap` namespace key plus its hyphen and dot forms without accepting
longer names. The implementation records are in
[`design/packages/app/src/main/migration/profileMigration.ts`](design/packages/app/src/main/migration/profileMigration.ts),
[`design/packages/ui/src/legacyStorageMigration.ts`](design/packages/ui/src/legacyStorageMigration.ts),
and [`design/packages/site/src/legacyStorageMigration.ts`](design/packages/site/src/legacyStorageMigration.ts).

This records update ran no tests, typechecks, builds, installer sessions, packaged runtime
sessions, or captures. It therefore claims source implementation only, not migration acceptance.
The broader evidence still required is an installed old identity → bridging release → Worldlens →
next Worldlens update with retained settings, projects, histories, caches, credential references,
and update state; interrupted migration, collision, downgrade/rollback, and uninstall/reinstall
against real installed builds; and final repository, Pages, wiki, documentation, release,
installer, redirect, base-path, and other public-URL read-back. A redirect alone is not proof.

### 廣東話 / Cantonese

Issue #59 仲係 **open，未驗證**。而家 source 有兩個針對性兼容修正：profile migration 嘅
JSON 寫入用共用、有界重試嘅 atomic replacement helper，並且清走每次獨有嘅 temporary file；
UI 同 documentation-site storage migration 就接受準確嘅 legacy `material-bluemap` namespace
key，同埋 hyphen、dot 形式，但唔接受更長嘅名稱。Implementation record 喺
[`design/packages/app/src/main/migration/profileMigration.ts`](design/packages/app/src/main/migration/profileMigration.ts)、
[`design/packages/ui/src/legacyStorageMigration.ts`](design/packages/ui/src/legacyStorageMigration.ts)
同 [`design/packages/site/src/legacyStorageMigration.ts`](design/packages/site/src/legacyStorageMigration.ts)。

今次 records update 冇跑 tests、typechecks、build、installer session、packaged runtime session
或 captures，所以只記 source implementation，唔係 migration acceptance。仲要補嘅 evidence 係：
舊 identity installed build → bridging release → Worldlens → 下一個 Worldlens update，同時
保留 settings、projects、histories、caches、credential references 同 update state；喺真
installed builds 度行 interrupted migration、collision、downgrade/rollback 同
uninstall/reinstall；以及喺真正 public URL 度 read back repository、Pages、wiki、documentation、
release、installer、redirect、base-path 同其他 public-link continuity。淨係 redirect 唔算 proof。

## Issue #58 — render-console history source boundary (2026-08-19)

Issue #58 remains **open and unverified**. The current source retains a render-id-keyed version-1
`localStorage` envelope only for migration and uses a version-2 index plus immutable segments for
active persistence, with a retained line array separate from the 10,000-line visible ring,
temporary-key/read-back/final-key persistence, restore-by-render-id wiring, retained-array search,
selection-aware copy/export in TXT/Markdown/JSON/JSONL/CSV/TSV/HTML, token-shaped redaction,
explicit storage/retention warnings, selected-line deletion, and current-render prune-all through
destructive confirmation.
The direct feature record is [`docs/render-console.md`](docs/render-console.md).

The render path now calls `appendConsoleHistoryLine()` for each line. Version-2 uses injectively
encoded per-render keys, immutable revisioned generations of 512-line segments and a revisioned
index. An append updates only the active partial segment or adds the next segment, commits the index,
then removes superseded generations. Legacy version-1 envelopes migrate to bounded segments with the
new index committed before the old key is removed. Evicted and cleared segments are also removed only
after the authoritative index update.

The implementation is deliberately bounded: 24 renders, 200,000 lines per record and an 8 MiB
encoded-storage budget. Eviction marks a record incomplete and reports a warning. Those fixed limits are
not a user retention surface. Multi-render bulk export/delete, retention configuration, pruning
history/restore remain open. Completion, last-saved time, exact evicted-line/render counts and the
storage-warning reason reach the mounted console and every export family; structured exports carry
fields and CSV/TSV use dedicated columns. The source
redacts drive-letter and UNC absolute paths plus `/Users`, `/home`, `/tmp`, `/var` and `/private`
roots; relative paths, other roots, URI-shaped paths and edge cases still need comprehensive
path-sensitive coverage. The source has not been exercised through a real
process restart, completed-run reopening or interrupted-write recovery.

This records lane ran no tests, typechecks, builds, packaged interaction, runtime sessions or
captures. Do not treat source presence, existing test files or the branch being aligned with main
as verification. Closure requires focused storage/surface verification plus a genuine packaged
restart that reopens a completed render and searches/exports a line outside the visible ring.

### 廣東話 / Cantonese

Issue #58 仲係 **open，未驗證**。而家 source 保留 render-id-keyed version-1 `localStorage`
envelope 只作 migration，active persistence 就用 version-2 index 加 immutable segments；另外有同
10,000-line visible ring 分開嘅 retained array、temporary-key/read-back/final-key
persistence、按 render id restore、完整 retained-array search、selection-aware
TXT/Markdown/JSON/JSONL/CSV/TSV/HTML export、token-shaped redaction、storage/retention warning，
同經 destructive confirmation 嘅 selected-line delete/current-render prune-all；文檔係
[`docs/render-console.md`](docs/render-console.md)。

Render path 每行會 call `appendConsoleHistoryLine()`。Version-2 用 injective encoded per-render
keys、immutable revisioned 512-line segment generations 同 revisioned index。Append 只 update
active partial segment 或加 next segment，先 commit index，再清 superseded generation。Legacy
version-1 envelope 會 migrate 做 bounded segments，新 index commit 後先移除舊 key；evicted 同
cleared segments 都係 authoritative index update 後先清。

Implementation 固定最多 24 renders、每個 record 200,000 lines、encoded-storage budget 8 MiB；
eviction 會標 incomplete 同出 warning，但呢個唔係 user retention surface。Multi-render
bulk export/delete、retention config、pruning history/restore 仲係 open。Completion、last-saved
time、exact evicted-line/render counts 同 storage-warning reason 已經去到 mounted console 同每種
export；structured formats 有 fields，CSV/TSV 有 dedicated columns。Source 會 redact drive-letter、UNC，同
`/Users`、`/home`、`/tmp`、`/var`、`/private` absolute paths；relative paths、其他 roots、
URI-shaped paths 同 edge cases 仲欠 comprehensive path-sensitive coverage。真 process restart、
completed-run reopening、interrupted-write recovery 都仲係 open。今次冇跑 tests、typecheck、
build、packaged interaction、runtime 或 captures，唔可以由 source presence 當驗證完成。

## Issue #141 — personal vocabulary upload compatibility records (2026-08-19)

Issue #141 remains **open and unverified**. The public feature record is
[`docs/personal-vocabulary.md`](docs/personal-vocabulary.md). It defines the local JSON upload,
the versioned neutral contract, fail-closed validation, replacement boundary, persistence and
privacy rules without copying any private vocabulary values into the product.

This is a documentation-only handoff on `codex/issue-141-vocabulary-upload`. It records the
acceptance boundary but does not claim implementation or packaged-runtime proof. No tests,
builds, installer runs, runtime sessions, screenshots, or captures were performed in this lane;
no commit or push is claimed here. Before Issue #141 can close, the next owner must verify the
real built artifact for empty, valid, invalid, over-limit, replace, clear/reset, persistence,
cache-corruption, no-network, export/log redaction, and accessible-name states, while retaining
the evidence boundary that excludes vocabulary values, source paths, and payloads.

### 廣東話 / Cantonese

Issue #141 仲係 **open，未驗證**。Public feature record 係
[`docs/personal-vocabulary.md`](docs/personal-vocabulary.md)，入面寫清楚 local JSON upload、
versioned neutral contract、fail-closed validation、replacement、persistence 同 privacy，亦
唔會將任何私人詞彙 value 放入 product。

呢次係 `codex/issue-141-vocabulary-upload` 嘅 documentation-only handoff，只記 acceptance
boundary，唔係 implementation 或 packaged runtime proof。今次冇 tests、builds、installer、
runtime sessions、screenshots 或 captures，亦冇 commit 或 push。下一位 owner 要喺真正 built
artifact 驗 empty、valid、invalid、over-limit、replace、clear/reset、persistence、cache
corruption、no-network、export/log redaction 同 accessible-name states，同時保留唔記錄
vocabulary values、source paths、payloads 嘅 evidence boundary。

## Issue #63 manual release ledger — records-only documentation boundary (2026-08-19)

Issue #63 remains **open**. The feature record is
[`docs/manual-release-ledger.md`](docs/manual-release-ledger.md), backed by the
versioned `docs/release-ledger.json` schema and its validator
[`scripts/manual-release-ledger.mjs`](scripts/manual-release-ledger.mjs).

The article documents the one-row-per-phase contract: exact integrated
default-branch SHA, unique non-draft release identity, workflow or manual build
receipt, UTC timing, asset names and SHA-256 values, Squirrel/archive evidence,
line-count and attribution provenance, public bilingual code name, and factual
`running`/`failed`/`verified` state. A local build never becomes a cloud verdict,
and a failed phase records no release identity. The ledger's hand-written integrated-phase
inventory is the completeness boundary. The packaged reader and command-line validator read the
same bounded hand-written `docs/release-phase-inventory.json`; the reader rejects a schema-shaped
user-data ledger that omits an inventoried phase, reporting the missing names instead of returning
a partial readout. A malformed or missing read-only inventory is an error; user-data may override
the ledger but never the completeness list. Adding a completed phase requires updating the
inventory and ledger together.

The packaging configuration copies both records into the stable
`resources/release-ledger/` location, and the reader checks that packaged location before its
development-checkout fallbacks.

Release [`v1.0.1394`](https://github.com/Ding-Ding-Projects/worldlens/releases/tag/v1.0.1394)
targets integrated commit `ad07eb0aea6fd0e31aeb7ac59235eaf103860a39` and provides the completed
packaged-reader runtime proof. The complete profile loaded the visible Release Ledger UI with **6
of 6** inventory phases. The incomplete profile supplied a five-phase user-data
`release-ledger.json`, and the UI failed closed with the exact missing phase name **Release-ledger
completeness enforcement**.

The complete-profile and incomplete-profile captures are retained as **local-only, unposted
evidence**. Their absolute local paths are intentionally omitted from this public record. The
runtime proof is complete; capture upload remains unavailable, so Issue #63 stays open.

The populated task-owned ledger contains six inventory phases: four historical rows (releases
682, 704, 708, and 731), the verified build-and-release-only workflow policy row, and the failed
no-release completeness-enforcement row. Each historical row has complete release/target/workflow/timing/asset/hash
read-back but is intentionally `failed` with `shipped-nonconforming` disposition,
because the release copied and attached a dim-sum photo. Current policy requires
linking to the public catalog photo without copying or attaching it. The workflow-policy row is
verified from its remote release read-back, while no local packaging or runtime verdict is
claimed. The completeness-enforcement row remains failed with no release identity; issue #51's
`.613` evidence remains outside this ledger.

The records-only reconciliation commit `873eb0eae7c5b9208c3570a15cf81cf9704a29c7` was published
as [`v1.0.1373`](https://github.com/Ding-Ding-Projects/worldlens/releases/tag/v1.0.1373). That is
the publication of this documentation correction, not a seventh implementation phase and not a
replacement release identity for any of the six inventory rows. Packaged reader interaction and
restart/reopen proof remain unrun.

The later `4a7aad1e` phase attempt is recorded as failed with no release identity. CI run
`32295874519` (`2026-08-19T19:57:25Z` → `2026-08-19T20:09:48Z`) completed `jars` and the Windows
package, then cancelled `Generate and render a test world`; `Publish release` was skipped. A
companion run for the same SHA (`32295860490`) also skipped publication, so no release was created.
The workflow correction is explicit: `jars`, `package`, `test-world`, and `release` must not cancel
earlier commits; only build-only `check` may supersede stale work. `release` has no concurrency
group, uses `always()` to inspect upstream results, and publishes unique run-number tags only after
successful artifact-producing jobs; it does not gate on `check` alone. This records a
failed/no-release boundary, not a verified phase.

This update changes the packaged reader and its records. No tests, builds, installer runs, or
workflow dispatches were run in this documentation lane. The packaged-reader runtime proof is
complete on `v1.0.1394`; the two captures remain local-only and unposted. No phase is closed from
source presence or local packaging, and Issue #63 stays open because capture upload remains
unavailable.

### 廣東話 / Cantonese

Issue #63 仲係 **open**。功能文檔係
[`docs/manual-release-ledger.md`](docs/manual-release-ledger.md)，由
`docs/release-ledger.json` 同 `scripts/manual-release-ledger.mjs` 個 schema/validator
托住。每個 completed phase 都要有 exact integrated SHA、唯一 non-draft release、
workflow/manual receipt、UTC timing、asset/hash、Squirrel/archive、line-count、
public bilingual code name 同真實 `running`/`failed`/`verified` state；local build
唔可以冒充 cloud verdict，failed phase 亦唔可以硬塞 release identity。

而家 task-owned ledger 已經有四行 historical records：682、704、708 同 731。四行都有
release/target/workflow/timing/asset/hash read-back，但全部係 `failed` 加
`shipped-nonconforming`，因為舊 release copy 同 attach 咗 dim-sum 相；現行 policy 要求
淨係 link public catalog photo，唔可以 copy 或 attach。四行都唔係 `verified`，#51 嘅
`.613` evidence 亦唔放入呢份 ledger。今次只改 documentation，冇跑 tests、build、installer
或 workflow dispatch。`v1.0.1394` 嘅 packaged-reader runtime proof 已經完成：complete
profile 見到 Release Ledger UI 同 **6/6** phases；incomplete profile 只有五個 phase，UI
準確報 **Release-ledger completeness enforcement** missing。兩張 capture 只保留喺 local、未
post，absolute path 唔寫入 public record。因為 capture upload 仲未有，所以 Issue #63 繼續 open。

Records-only reconciliation commit `873eb0eae7c5b9208c3570a15cf81cf9704a29c7` 之後以
[`v1.0.1373`](https://github.com/Ding-Ding-Projects/worldlens/releases/tag/v1.0.1373)
發布；呢個係文件修正嘅 release，唔係第七個 phase，亦唔可以攞嚟冒認六行入面任何一行。
Packaged reader runtime proof 已完成；capture 仍然係 local-only、未 post，upload 仲未有。

## Issue #70 marker authoring — records-only update, 2026-08-19

Issue #70 remains **open and unverified**. The issue-owned checkout contains source for four
local marker kinds (POI, line, shape, and extrude), bounded geometry validation, map-scoped
create/edit/duplicate/delete, versioned JSON import/export, unknown-field and ordering retention,
local persistence, mutation-history records, regex search, and a shell-lifetime viewer-layer host.
The durable feature record is [`docs/marker-studio.md`](docs/marker-studio.md).

The remaining boundary is marker-set CRUD beyond the fixed studio set, direct map drawing rather
than JSON geometry entry, complete BlueMap style/icon/label controls, user-facing history
browsing and undo/restore, VS Code handoff, concurrent-file/collision handling, stronger
cross-dimension safeguards, and the full accessibility/localization/reduced-motion/destructive-
action matrix. The source wires live unsaved preview and clears it on cancel/save/map change,
but that behavior is unverified in the packaged viewer. Packaged interaction and captures for
every edited marker type are still open.

This pass corrects the public issue timestamp and recreates the issue records in the exact
issue-owned checkout. No tests, package builds, viewer launches, screenshots, or runtime claims
are made here. Keep Issue #70 open until the implementation and the focused packaged evidence
for every edited marker type are complete.

### 廣東話 / Cantonese

Issue #70 仲係 **open，未驗證**。issue-owned checkout 有四種 local marker kind（POI、line、
shape、extrude）、bounded geometry validation、map-scoped create/edit/duplicate/delete、
versioned JSON import/export、保留 unknown field 同 ordering、local persistence、mutation
history records、regex search 同 shell-lifetime viewer layer host；直接 feature record 係
[`docs/marker-studio.md`](docs/marker-studio.md)。

仲欠 marker-set CRUD（唔係淨係固定 studio set）、直接喺地圖畫 geometry（而家係 JSON geometry
field）、完整 BlueMap style/icon/label、history browse 同 user-facing undo/restore、VS Code
handoff、concurrent file/collision、強啲嘅 cross-dimension safeguard，同完整
accessibility/localization/reduced-motion/destructive-action matrix。Source 已經接好 live
unsaved preview，cancel/save/map change 會清走，但 packaged viewer 仲未驗證。每種 edited marker
type 嘅 packaged interaction 同 captures 都仲係 open。

今次修正 public issue timestamp，並喺正確 issue-owned checkout 重建 records。冇跑 tests、冇
build package、冇開 viewer、冇影 screenshots，亦冇聲稱 runtime 已經證實。要等每種 edited
marker type 嘅 packaged evidence 齊晒先可以 close Issue #70。

## Issue #72 static map export — records-only boundary (2026-08-19)

Issue #72 remains **open** on the task-owned branch `codex/issue-72-static-map-export`.
The transferred feature record is [`docs/static-map-export.md`](docs/static-map-export.md).
This handoff records the acceptance boundary only; it does not claim that the implementation or
packaged export is verified.

The required surface covers a self-contained static site with client-side decompression and
base-path handling; folder, ZIP, and configurable 7z outputs; path-traversal protection; a
versioned manifest with checksums, provenance, renderer/engine versions, settings metadata, and an
exact omissions statement; filtered and bulk export; progress, cancellation, resume, conflict
handling, history, and file-manager/Visual Studio Code actions.

At this checkpoint there is no records delta to claim before the implementation lane changes.
The implementation files and transferred article are present in this task-owned checkout. No
tests, captures, installer runs, or browser sessions were performed here. Packaged proof remains
open: validate every referenced file, reopen the result from a plain static server, and open a
genuine packaged export offline in a fresh browser profile before closing Issue #72.

### 廣東話 / Cantonese

Issue #72 仲係 **open**，屬於 task-owned branch `codex/issue-72-static-map-export`。Transferred
feature record 係 [`docs/static-map-export.md`](docs/static-map-export.md)。呢份 handoff 只記
acceptance boundary，唔係話 implementation 或 packaged export 已經驗證。

今個 checkpoint 冇 records delta 可以喺 implementation lane 改之前聲稱。Implementation files
同 transferred article 已經喺 task-owned checkout。冇行 tests、captures、installer runs 或
browser sessions；packaged proof 仲要逐個 referenced file 驗、普通 static server reopen，同
fresh browser profile offline reopen genuine packaged export，先可以 close Issue #72。

## Issue #74 local live-player tracking — 2026-08-19

Issue #74 remains **open and unverified**. This issue-owned checkout contains the local live-player
source implementation in `design/packages/server/src/live/localLiveProvider.ts`, with optional
mount wiring in `MapStorageHandler` and the CLI server entry point. The direct feature record is
[`docs/local-live-player-tracking.md`](docs/local-live-player-tracking.md).

The safe empty response remains the default when no local provider is configured; the source path
does not yet have packaged runtime proof. No tests, real player-data reads, isolated RCON session,
packaged interaction, or capture were run in this records lane. Acceptance remains open until the
next owner proves valid and malformed NBT, locked/truncated files, multiple dimensions,
RCON refusal/timeout/reconnect, credential-store isolation, stale cleanup, and live marker updates
in the packaged viewer.

### 廣東話 / Cantonese

Issue #74 仲係 **open，未驗證**。呢個 issue-owned checkout 已經有
`localLiveProvider.ts` source implementation，同 `MapStorageHandler`／CLI server 嘅 optional
mount wiring；直接 feature record 係 [`docs/local-live-player-tracking.md`](docs/local-live-player-tracking.md)。

冇 configure local provider 時，safe empty response 仍然係 default；但 packaged runtime 仲未
有 proof。今次 records lane 冇跑 tests、冇讀真 player data、冇開 isolated RCON、冇 packaged
interaction、冇 capture。要補齊 NBT、RCON、credential-store、stale cleanup 同 packaged marker
update 證據，先可以收 issue。

## Issue #73 three.js upgrade and parity — records-only update, 2026-08-19

Issue #73 remains **open**. The durable feature record is
[`docs/threejs-upgrade.md`](docs/threejs-upgrade.md), and the detailed parity article is
[`docs/compatibility/threejs-upgrade-parity.md`](docs/compatibility/threejs-upgrade-parity.md).

The records define the pending upgrade boundary: inventory changed three.js APIs used by loaders,
shaders/materials, camera and controls, CSS2D, textures, caches, markers, picking, screenshots,
and WebGL lifecycle; preserve geometry, transparency, LOD, marker placement, navigation, and
measured performance; and prove context-loss recovery, unsupported hardware/browser handling, and
non-silent blank-canvas failure.

This lane is records-only. No runtime code, tests, package builds, viewer launches, screenshots,
rendered-image comparisons, interaction checks, performance measurements, or packaged-artifact
proof are claimed here. The implementation changes already present in this task checkout still
require the focused evidence listed in the issue before Issue #73 can close.

### 廣東話 / Cantonese

Issue #73 仲係 **open**。`docs/threejs-upgrade.md` 同
`docs/compatibility/threejs-upgrade-parity.md` 已經寫低 API inventory、畫面/操作/performance
保留、WebGL failure boundary 同 packaged evidence 要求。今次只係 records-only，冇聲稱
runtime、tests、package、viewer launch、screenshots 或 parity 已經驗證；implementation 仲要
補齊真 evidence 先可以 close。

## Issue #75 measurement and waypoints — 2026-08-19

Issue #75 remains **open**. The task-owned checkout contains the bounded measurement and waypoint
model changes, but this lane has not run tests, packaged interaction, or a real capture, so no
runtime or release claim is made. The direct feature record is
[`docs/measurement-and-waypoints.md`](docs/measurement-and-waypoints.md).

The record covers point-to-point and polyline distance, horizontal/vertical deltas, area,
coordinates, Nether scaling, editable/grouped/tagged/searchable waypoints, local persistence,
complete import validation, export, and the failure boundary. Remaining acceptance work is to
exercise the implementation in the packaged viewer and add the issue's focused proof before
calling the feature complete.

This is a documentation-only records pass. The implementation files already present in this
checkout were not edited here.

## Issue #77 multi-server operations dashboard — 2026-08-19

Issue #77 remains **open and pending implementation**. The current application has
individual saved profiles in Maps and servers, while this issue's dashboard work
aggregates local, Docker, and remote sources with reachability, version, maps,
players, render/update state, and last-check time.

The direct feature record is [`docs/multi-server-dashboard.md`](docs/multi-server-dashboard.md).
It records bounded refresh, backoff, cancellation, stale/unknown/partial states,
search and full regex, filters, grouping/pinning/reorder, multi-select and truthful
bulk actions, exact-surface teleport, persistence/history, and the credential
boundary.

The implementation files are present on this issue-owned checkout, but no tests,
captures, or packaged multi-server interaction are claimed in this handoff. Mixed
local/Docker/remote, offline, authentication-failure, version-skew, large-
inventory, restart, accessibility, localization, and compact-width evidence
remains outstanding. A future pass must prove the feature against multiple
isolated real servers or containers in the packaged application before issue #77
can close.

### 廣東話 / Cantonese

Issue #77 仲係 **open，等緊驗證完成**。而家 app 有 Maps and servers 入面一部部
profile；今次 dashboard implementation 就係要將 local、Docker、remote 來源，
可達性、版本、maps、players、render/update 狀態同最後檢查時間擺埋一齊。

Implementation files 已經喺 issue-owned checkout，但今次 handoff 冇聲稱 test、
capture 或 packaged multi-server interaction 已完成。混合路徑、離線、auth failure、
version skew、大 inventory、restart、accessibility、localization 同窄闊度證據都仲欠住。

## Issue #69 — Docker hosting instance manager — 2026-08-19

Issue #69 remains **open and unverified**. The default branch at
`b5dd1fd332de7e0eee3e9b3a5b233fceae4e6170` (`v1.0.1380`) contains the local manager in
`design/packages/app/src/main/dockerhosting/manager.ts`, `ipc.ts` and `index.ts`, the preload
bridge in `design/packages/app/src/preload/index.ts`, the `DockerHostingScreen.vue` surface and
`dockerHostingBridge.ts`, plus `main/index.ts` startup wiring, the `dockerHosting` tab, the
command-palette catalogue entry and feature registration. The direct feature record is
[`docs/docker-hosting-manager.md`](docs/docker-hosting-manager.md).

The current source discovers daemon state, filters containers/volumes by app-owned labels, inventories
exact digest-pinned image references,
persists instance records, validates digest-pinned create requests, checks port conflicts and named
volume ownership, preserves the selected image's own `ENTRYPOINT`/`CMD`, verifies create results
with rollback, and exposes separate explicit Create and Start operations plus stop/restart/remove,
progress, cancellation, bounded logs, selection/export and native confirmation surfaces. Update is
explicitly refused until a transactional recreate plan can preserve mounts, ports and ownership;
actual server/map configuration management, persistent full logs/history, complete multi-row bulk actions and
Visual Studio Code handoff are not yet complete.

This records update ran no tests, builds, packaged interaction, or captures. A separate bounded
daemon-contract receipt did contact the local daemon using the non-BlueMap digest-pinned
`nodeterm-server@sha256:69778914f2b70964241d9600b46b37a6722e78c492a6ea9bea0466449b6fab6b` image:
owner `worldlens-8bd86805f61e2583f988`, instance `issue69-proof-20260819`, container
`worldlens-issue69-proof-20260819` (ID
`b9f2135cb2151f1b376ba1fc96ae88b2e661a7f0d38b965b0e938861db72bd13`), volume
`worldlens-issue69-proof-volume`, and loopback `127.0.0.1:18169 -> 8443`. Create/start/stop/
restart/remove/volume-remove all succeeded; owned inventories ended empty, the port was free, the
existing `nodeterm-server` remained healthy, and the unrelated workload was unchanged.

This is daemon-contract lifecycle evidence, not BlueMap workload or packaged UI evidence. BlueMap
server/map configuration, transactional update, refusal/rollback/cancellation beyond this receipt,
persistent logs/history, multi-bulk/export, VS Code, packaged interaction and headless capture
evidence remain open. Preserve this boundary; do not close Issue #69 from source presence alone.

### 廣東話 / Cantonese

Issue #69 仲係 **open，未驗證**。`main` 喺 `b5dd1fd332de7e0eee3e9b3a5b233fceae4e6170`
（`v1.0.1380`）已經有 manager、IPC/preload bridge、
`DockerHostingScreen.vue`、`dockerHosting` tab、command-palette entry 同 startup wiring；直接
feature record 係 [`docs/docker-hosting-manager.md`](docs/docker-hosting-manager.md)。

而家 source 會 probe daemon、淨係揀 app-owned labels、保存 instance records、驗 digest-pinned
create、檢查 port/volume ownership、做 create verification/rollback，仲有 start/stop/restart/
remove、progress/cancel、bounded logs、selection/export 同 native confirmation。Update 暫時
明確拒絕，等 transactional recreate plan；map/config、完整 persistent logs/history、multi-bulk
同 VS Code handoff 仲未齊。Daemon contract receipt 用過非 BlueMap 嘅 digest-pinned
`nodeterm-server@sha256:69778914f2b70964241d9600b46b37a6722e78c492a6ea9bea0466449b6fab6b`：
owner `worldlens-8bd86805f61e2583f988`、instance/container
`issue69-proof-20260819` / `worldlens-issue69-proof-20260819`、volume
`worldlens-issue69-proof-volume`、loopback `127.0.0.1:18169 -> 8443`，create/start/stop/
restart/remove/volume-remove 全部成功，最後 owned inventory 清空、port free、existing
`nodeterm-server` healthy，同 unrelated workload 冇郁。呢個只係 daemon-contract proof，唔係
BlueMap workload、packaged UI 或 capture proof；嗰啲仍然 open。

## Issue #80 — privacy-safe in-app issue reporting (2026-08-19)

The source implementation for the reviewed diagnostic report draft is now on the default branch:
commits `45de1686` and `85758d94` are ancestors of `36c1d4d7`, and both are included in released
`v1.0.1411` (target `36c1d4d7`). The main-process report builder is in
`design/packages/app/src/main/repair/report.ts`; the draft panel is under
`redesign/ui/src/components/repair/RepairPanel.vue`, with field assembly and Markdown/JSON export
in `redesign/ui/src/components/repair/issueReport.ts` and the panel in
`redesign/ui/src/components/repair/IssueReportPanel.vue`.

The current source behavior redacts recognised credential, user-path, private-address, and
private-host shapes; bounds selected console evidence; shows required and optional fields for
review; allows optional evidence to be edited or cleared; exports Markdown or JSON locally; and
opens a GitHub new-issue form only after copying a draft. It explicitly marks the draft as not
submitted automatically. This is source-level evidence only: the packaged UI remains
`design/packages/ui`, which does not contain `IssueReportPanel.vue` or a `Report a problem` entry.

Acceptance is not yet proven. The draft wiring is visible only in the redesign panel; the packaged
repair surface still needs the production integration. The required Help/About and every relevant
failure-surface discovery audit remains open. There is no verified production submission flow, no
disposable-target submission proof, and no packaged application interaction evidence. No tests,
checks, or screenshots were run in this records-only pass. The current release/CI evidence is
release `v1.0.1411`, targeting `36c1d4d7` and citing successful CI run `32324227069`; that is
build/release evidence, not Issue #80 acceptance. Do not close Issue #80 until the packaged
implementation, adversarial redaction and accessibility/localization checks, genuine packaged
capture, and disposable submission record are available.

## Issue #79 automatic updater evidence — records-only update, 2026-08-19

The public issue thread records the start of a documentation-only lane. The updater
documentation continues to separate injected-seam and local test evidence from the missing
packaged runtime proof. Issue #79 remains open: two consecutive immutable Squirrel releases,
clean-profile N → N+1 installation/update read-back, preserved settings/projects/history/cache
and focus, explicit Later/Restart behaviour, supported cancellation, rollback, and genuine
cheap-headless captures are still required.

No tests, captures, installer runs, or runtime verification were performed in this lane. No
completion claim is made; the next owner must attach evidence from the real installed flow before
updater acceptance can be closed.

## Issue #83 — BlueMap server-adapter smoke evidence (2026-08-19)

This documentation-only lane records the exact adapter matrix from upstream
BlueMap `v5.23`, pinned at `4c4cbc291b361ceff6ee239448e9f988f9019dbb`, and links
the published jar/hash record in [Worldlens v1.0.1233](https://github.com/Ding-Ding-Projects/worldlens/releases/tag/v1.0.1233).
The durable record is [`docs/server-adapter-smoke.md`](docs/server-adapter-smoke.md).

The existing `tools/build-jars.mjs`, `tools/describe-jars.mjs`, and
`.github/workflows/build-jars.yml` prove build/package structure and release
traceability. The plan-first `tools/server-adapter-smoke/smoke.mjs` contract
enumerates the six adapters and required positive/negative cases. Its checked-in
source-SHA/version matrix is populated, but no `--execute` report exists.

No real server, plugin discovery/startup, config generation, live render/update,
HTTP endpoint, clean shutdown, restart persistence, negative fixture, test, or
capture was run in this lane. No private server data was accessed or recorded.
Issue #83 therefore remains open. The next owner must run the exact published jar
bytes in isolated disposable server environments, record the release asset hash
and source SHA beside each result, and retain redacted logs, durations, resource
measurements, endpoint/render results, restart receipts, and negative-case outcomes.

## Issue #84 — remote-hosting navigation and wiring records (2026-08-19)

The main/preload `hosting:*` bridge is present, and the panel retains publish, refresh, verification,
progress, and super-confirmed stop behavior. Commit `8e78a95c` added the dedicated
`RemoteHostingScreen.vue`/`remoteHosting` tab with saved-target and completed-render selection,
corrected the catalogue route, and registered the command-palette destination. The source navigation
and wiring are landed; they are not packaged, captured, or accepted runtime evidence.

This records-only lane intentionally ran no tests and took no captures. No implementation, packaged
application interaction, isolated-host publish/refresh/stop, merge, push, or cleanup was performed.
Issue #84 remains open until genuine packaged isolated-host proof is available, including
publish/refresh/stop, port and tunnel verification, browser opening, and dedicated screen checks.

## Issue #85 — SSH world, remote render, and remote hosting records (2026-08-19)

This records-only pass preserves issue #85 as open and unverified. The three feature documents
now state the exact missing evidence: an isolated disposable Linux OpenSSH host and an isolated
disposable Windows OpenSSH host, independently verified fingerprints, key-only authentication,
world browse/survey/diff/fetch/cancel, `rsync` and `scp` fallback or resume behavior, remote
render upload/launch/progress/reattach/collect/cancel, remote hosting publish/refresh/stop, and
redacted logs and captures. No real-host command output, transfer measurements, hashes, or
packaged captures were produced in this pass.

Remote hosting now has its source navigation dependency on issue #84 landed by `8e78a95c`: the panel
is mounted in the application’s discoverable tab navigation with saved-target and completed-render
context. The combined issue must not be closed until that source wiring is exercised in the packaged
application and its isolated-host acceptance evidence is resolved.

The records-only pass deliberately skipped tests and captures. That is a process boundary, not a
verification result; the existing fake-host tests and built-panel evidence retain their prior
status. No implementation, test, capture, merge, push, or cleanup was performed in this lane.

## Issue #86 Docker world import — 2026-08-19 records-only update

The current checkout contains the Docker world-import implementation and its documented local IPC
surface: daemon state, container/volume listing and inspection, bind-direct resolution,
container-copy, read-only named-volume-copy, additive placement, cancellation plumbing, and the
fresh per-fetch live-world acknowledgement. The implementation documentation is
[`docs/docker-world-source.md`](docs/docker-world-source.md).

This pass changed records only. Tests and captures were unrun in this records-only pass; no real
Docker daemon, throwaway container, bind mount, named volume, packaged application, or headless
capture was exercised. Consequently there is no new runtime/package evidence and issue #86 remains
open. The next owner must obtain real daemon and packaged-flow receipts before claiming acceptance
or closure.

## Issue #52 release host and account routing — 2026-08-19

The release transport repair is present on the current default branch through
`f4a3b6c9`, with the handoff and roadmap records from `c6093b39` and the generated
changelog refresh from `215307ac`. `gh release create` and `gh release upload` now receive
the supported `[HOST/]OWNER/REPO` target through `--repo`; they never receive the
unsupported release-level `--hostname` flag. Before each release read, create, or upload,
the selected signed-in account is re-read from the live `gh` inventory, switched when
necessary, and verified with `gh api --hostname HOST user --jq .login` for the operation.
The broker then restores the account that was active beforehand; a restore refusal is
surfaced as an operation failure. Missing accounts, refused switches, and identity
mismatches stop before release mutation and expose the same-surface account recovery action.

The focused transport, sync, CI-render screen, and backup-run-card suites passed **148/148**;
app and UI typechecks, workspace build, and lint passed in the original repair lane. The
tests use fake process boundaries and did not create a repository, upload release data, or
run the original multi-gigabyte backup again. A genuine fixed-state packaged-app capture
remains open because the required cheap headless route is unavailable; a bridge-injected
image would not prove the repaired runtime seam. Issue #52 therefore remains open until
that capture evidence exists.

The current Worldlens baseline also carries the central `gh` process runner and `runToFile`
boundary (`2a3684f6`, `eb2663e1`), child-process close handling (`4d511d6c`), and cloud-render
restart/recovery integration (`f148a538`). The current default-branch SHA is
`761d9c5be80475908093554da2174a6de13c2c6f`; GitHub Actions run
[`32320134150`](https://github.com/Ding-Ding-Projects/worldlens/actions/runs/32320134150)
completed successfully for that SHA and published non-draft release
[`v1.0.1398`](https://github.com/Ding-Ding-Projects/worldlens/releases/tag/v1.0.1398),
whose six required assets are non-empty. The later GitHub Actions run
[`32320651851`](https://github.com/Ding-Ding-Projects/worldlens/actions/runs/32320651851)
also completed successfully for the same SHA.

### 廣東話同步

而家 Worldlens default branch 係
`761d9c5be80475908093554da2174a6de13c2c6f`；GitHub Actions run `32320134150` 對住同一個
SHA 成功完成，發布咗 non-draft `v1.0.1398`，六件 required assets 全部有非零大小。後續
`32320651851` 亦對住同一個 SHA 成功完成。呢啲只係 release/build record，唔代表 Issue #52
嗰張 genuine packaged fixed-state capture 已經存在。

## Issue #87 — GitHub sign-out and token revocation record (2026-08-19)

The records lane updated [`docs/super-confirmation.md`](docs/super-confirmation.md) with the
acceptance contract for putting GitHub sign-out and attempted grant revocation behind the shared
native two-key/full-slider gate. The record distinguishes local credential removal from remote
revocation refusal, timeout, or unsupported-host outcomes and limits the inventory to mutations the
app actually performs. The `gh` CLI path is local-only: it removes the credential from the CLI
store and does not attempt remote grant revocation.

This is documentation-only evidence. Tests and captures were unrun under ultra-speed mode, and no
packaged-artifact interaction proof exists in this lane. Acceptance remains open until the
implementation supplies the runtime behavior and genuine packaged capture required by issue #87.

## Issue #78 per-project render engine choice — 2026-08-19

Projects persist canonical `typescript` or `upstream-java` intent. The global new-project choice is
now wired through both real creation routes, `ProjectsScreen` and `WorldScreen`, in main commit
[`e3cf7f30`](https://github.com/Ding-Ding-Projects/worldlens/commit/e3cf7f30b40989d83a6b8833b1f42894efa55623);
legacy files preserve their explicit engine intent. The packaged TypeScript staging path carries
and validates its required production dependency closure in main commit
[`80eefd17`](https://github.com/Ding-Ding-Projects/worldlens/commit/80eefd172d35b9329f95b464e20b56d415826025).
The local staging record reported **TypeScript 0.1.0** and **Java 5.22-27**.

The decisive acceptance evidence is still open: no genuine packaged project has been rendered
through both engines with output and provenance compared, and no matching capture evidence is
verified. Runtime routing for local, Docker, CLI, and restart-with-speed requests remains an
explicit boundary where not independently proven. This records reconciliation ran no tests,
builds, packaging, packaged interaction, or captures.

## Issue #65 standalone CLI parity — 2026-08-19

The standalone CLI now uses upstream resource precedence, scans direct mod jars, resolves
`resourceExtensions` in checkout/package/Docker layouts, and selects SQLite, MySQL/MariaDB, or
PostgreSQL without silent file-storage fallback. Generated SQL config parses with zero provisional
warnings. Focused config/storage verification passed 17 tests and the CLI workspace build passed.

Final acceptance evidence is recorded: Docker image `worldlens-cli-issue65:proof` built with
`mysql2`, `pg`, and `sql.js`; a real sql.js WASM query ran; the deployed resource-extension tree
was verified; and the no-action Docker CLI bootstrap exited `1` with zero SQL-field warnings. A
real CLI marker run against throwaway `postgres:17.6` exited `0`, loaded client resources, selected
the packaged resource-extension asset with SHA-256 prefix `e6069b…`, and registered `overworld`.
Readback found six tables, one map, and item payloads of 2 bytes for `bluemap:markers`, 339 bytes
for `settings`, and 1,371,129 bytes for `textures`. The throwaway database container and network
were removed after verification.

## Issue #57 cloud-first configuration — 2026-08-19

The desktop now creates a complete `worldlens.project.json` for cloud rendering before any local
render. The guided UI uses the main-process validation, atomic save and local history path, exposes
bounded cancellation, and returns to the existing preflight with the account/repository/world
request preserved. The app workspace build passed and the focused contract passed 4 files / 134
tests. A real hosted dispatch from this new wizard remains the final issue-specific acceptance step.

## Issue #66 — SQL cross-engine evidence record (2026-08-19)

The durable sanitized matrix report is
[`docs/sql-cross-engine-compatibility.report.json`](docs/sql-cross-engine-compatibility.report.json).
It started at `2026-08-19T12:28:28.726Z`, finished at `2026-08-19T12:30:20.049Z`, used seed `1`,
fixture size `64`, `postgres:17.6`, ran for `111323 ms`, exited `0`, and records tested commit
`f3c94d2ff74d007249996850e32b16b96b268ce5`, Node `v24.19.0`, and Java `25.0.4`.

All four direction rows report 1 hires tile, 9/4/4 lowres tiles, 5 metadata records, 1003 map
ids, 1251 grids, and 0 divergences. Direction 1 compares render-state through `diffRenderState`;
direction 2 records the Java HTTP boundary that exposes tiles and metadata only. Every SQLite and
PostgreSQL direction and incompatible-schema probe records target removal and work-root removal.
The report contains relative paths and no credentials.

## Issue #64 restart recovery acceptance — 2026-08-19

Queue persistence now has a genuine two-process proof: one Node process writes a queued task,
exits, and a fresh process restores the same task from `tasks.dat`. Cloud dispatch now persists
its dispatch timestamp and `dispatched` stage before `workflow_dispatch`; after a crash, a fresh
process adopts the matching GitHub run instead of dispatching a duplicate. Recovery surfaces
separately report restored records, offers safe to resume, already-running exclusions, refusals,
dismissals, and an unknown active-state check.

Focused verification passed **5 files / 122 tests**, including 36 CI-sync cases, 4 server queue
persistence cases, and the recovery UI contracts. Packaged standalone-CLI execution remains a
separate delivery boundary; the process-restart and crash-order contracts themselves are now
exercised rather than inferred.

## Issue #60 — public 1.0 compatibility contract

This lane prepares the public delivery records for a Windows-only 1.0 compatibility contract. The
intended boundary covers the desktop application and `@worldlens/cli` public surfaces: CLI names
and exit codes, configuration/project/history schemas, HTTP/SSE and add-on APIs, workflow
inputs/outputs, environment variables, file layouts, exports, backup pointers, update metadata,
and accessibility-visible commands. Public surfaces must be labelled stable, experimental,
internal, or deprecated; stable changes use semantic versioning, and migrations, rollback,
support boundaries, and intentional 1.0 deferrals must be stated plainly.

The delivery channel remains the versioned `1.0.<run>` Windows release channel. The package shape
is Squirrel.Windows with unsigned `Setup.exe`, `RELEASES`, a full `.nupkg`, and deltas where
produced. SmartScreen or the operating system may show an unknown-publisher warning; that is an
expected consequence of the permanent no-signing policy.

The committed build path `build.bat /s` completed successfully after the initial bootstrap blocker
was resolved: `vendor/BlueMap` was not checked out, so the declared vendor/BlueMap submodule was
initialized before the build could complete. The build used Electron runtime `v37.10.3`.

No installer package, release, or remote verification was performed. Tests, lint, reviews, audits,
accessibility checks, and screenshots remained unrun in this lane. The compatibility contract,
public-surface inventory, reference/migration examples, and directly related site/roadmap records
are now present; executable drift-proof and newcomer/runtime acceptance remain separate follow-up
evidence and are not claimed.

## Issue #71 — JavaScript and ESM add-ons (open, 2026-08-19)

The current product has Java adapter JARs that load Java add-ons, but it does not yet expose an
equivalent JavaScript/ESM add-on runtime for the TypeScript application. This gap is carried from
the imported `material-bluemap` history and its recovered continuation plan; that provenance is
context, not evidence of a shipped runtime. `README.md`, `packages/cli/src/config.ts`, and the
issue #60 compatibility records describe this surface as planned, internal, or otherwise not yet
a 1.0 promise. Issue #60 itself is already closed with its compatibility records and existing
evidence; issue #71 is the separate implementation lane. The public documentation record is
[`docs/compatibility/javascript-esm-add-ons.md`](docs/compatibility/javascript-esm-add-ons.md).

The implementation remains open. Required work includes a versioned public API and types,
lifecycle and compatibility/deprecation rules, searchable add-on management, exact package
provenance, isolated least-privilege execution, explicit capability consent, deterministic load
order, dependency/conflict handling, failure isolation, safe mode, rollback, diagnostics, stable
typed hooks, developer documentation, examples, packaging guidance, and genuine packaged-runtime
evidence. No packaged runtime, capability-consent flow, sandbox, rollback proof, malicious-package
verification, tests, or captures are claimed by this handoff entry.

The issue remains open until the implementation and the evidence matrix are complete.

## Cloud-render restart and UI verification — 2026-08-19

The desktop app now restores persisted terminal cloud-render states, removes terminal rows only
after the complete confirmation flow, and automatically resumes a persisted dispatched run. Resume
is deduplicated in the main process and cannot upload or dispatch again; thrown failures are written
back as terminal records.

End-to-end evidence is GitHub Actions run
[`32229964127`](https://github.com/Ding-Ding-Projects/worldlens-bayville-example/actions/runs/32229964127),
started through the real app UI against generated disposable world data. It completed successfully,
published `rendered-map` (1,865,207 bytes), and the app verified SHA-256
`354d391bc59bcb428c99a92201d2aca1fdff28c38e2829a0fc695b1c8bf9cdc6`. The stored row is
`rendered`; the map record is under the configured map-storage directory and opened in the real
viewer through the low-level hidden-desktop plan.

Focused verification: 210 cloud-render/UI tests passed, the later narrowed reruns passed 119, 45,
38 and 5 tests respectively, both app and UI typechecks passed, both app and UI builds passed, the
36-action Adult/Kid plan passed, the 27-action terminal-row removal plan passed, the real dispatch
plan created the workflow run, and the final 44-action collection/viewer plan passed.

Open evidence boundaries:

- `scripts/check-screenshot-evidence.mjs` remains red because the 117 broad application captures,
  15 map-dependent captures, and committed 17-image low-level group predate the current UI digest.
  Fresh low-level raw captures exist but were not promoted because the stronger receipt contract is
  not yet emitted by the producer.
- The complete workspace build initially found a missing local `vite` link in
  `@worldlens/md3-check`. `pnpm install --frozen-lockfile` restored the declared workspace link
  without lockfile churn, and the subsequent complete build passed all 16 package builds.

## Issue #67 — exact two-wave dispatch record (open, 2026-08-19)

The hosted dispatch `32292039976` completed the two-wave render work: Wave 1 completed
**256/256** shards, Wave 2 completed **105/105** shards, and all **12/12** merge groups
completed successfully. The hosted-runner receipt verifier then failed during job setup because
the configured `actions/setup-node` SHA was invalid. Consequently the final merge verification,
lowres pyramid rebuild, Pages publication, and cleanup steps were skipped. No final map, public
openable result, or hosted-runner disk-ceiling proof is claimed.

The source-only correction removes one stray `e` from that `actions/setup-node` SHA. That historical
run remains a failed receipt setup; the terminal rerun below supplies the receipt evidence. Issue #67
remains open for the still-unverified Pages publication and near-limit refusal boundary.

The corrected rerun `32299613336` completed **361/361** shard jobs and **12/12** merge groups, but
its receipt remained a failure: the downloader collected only the single `rendered-map` artifact.
This multi-group run emits `map-lowres` plus `partial-hires-*`, so the assembled receipt reported
`hiresTileCount=0` and `metadata=false`. The source repair conditionally collects `map-lowres` and
every `partial-hires-*` artifact. Its terminal rerun is [32309098236](https://github.com/Ding-Ding-Projects/worldlens/actions/runs/32309098236),
successful on commit [`82a723bba0fc671e9880334c669086f2e07dc8b2`](https://github.com/Ding-Ding-Projects/worldlens/commit/82a723bba0fc671e9880334c669086f2e07dc8b2).
The receipt verifies **361/361** shards, **12/12** merge groups, `mergedMapVerified=true`,
`lowresRebuilt=true`, `publicResult=openable`, **91,809/91,809** hires tiles, matching metadata,
verified textures, and cleanup with resumable state preserved. Disk evidence records
`5,825,668,056` required bytes, `91,864,993,792` free before fetch, `90,347,483,136` after
join/unpack, `90,250,326,016` at merge peak, and `88,018,407,424` after cleanup/completion;
`enospcObserved=false` and `noReleaseOnFailure=true`. The artifact-only dispatch skipped Pages
publication, so Pages remains unverified. This proves positive fit and cleanup, not a near-limit
refusal test.

This remains a records-only handoff: no tests, captures, build, or packaged interaction was performed
in this lane. The terminal hosted receipt is independently linked above; Issue #67 remains open for
the still-unverified Pages publication and near-limit refusal boundary.

廣東話：Hosted run `32292039976` 完成兩波 render：Wave 1 係 **256/256** 個 shard，Wave 2 係
**105/105** 個，**12/12** 個 merge group 都成功；但 receipt verifier 喺 job setup 因為
`actions/setup-node` SHA 無效而失敗，所以 final merge verification、lowres rebuild、Pages
publication 同 cleanup 全部跳過。Source 只係改走 SHA 入面多咗嗰一個 `e`，要 rerun 真係讀到
receipt 先算 runtime proof；而家唔會扮成 final map、public result 或 disk ceiling proof。
## Linked checkout reconciliation — 2026-09-18

The primary checkout was fetched from `origin` before reconciliation. The inventory found three
clean linked checkouts, each with one committed change and no uncommitted or untracked paths:

| Ref | Commit | Result |
| --- | --- | --- |
| `worktree-wf_bd5cece8-605-87` | `df2392441114e8a6a1d6da5e427f62368106e639` | Preserved remotely and merged as `43868f3730cfbb7b1642c027de1946108ee95e5b` |
| `worktree-wf_bd5cece8-605-91` | `f27ac3bddce8d2cc72ec3b0559f9894b16a20bd2` | Preserved remotely and merged as `48f74d341ec3ff9fee35874df527c0035217efb1` |
| `worktree-wf_bd5cece8-605-98` | `6ff5b62d7d8ef681c45fd96804e0149b1b744552` | Preserved remotely and merged as `6dee01f7d86b3fca5519171c0f76adf4363d22c3` |

The archive-collection merge retained current consent and ownership behavior and adopted
staging-directory archive discovery with the legacy `converted-<id>` fallback. The two private-term
guard merges retained the newer whole-file whitespace-aware scanner and broader fixtures. The
older wrapped-line implementation remains a recorded merge parent; the newer implementation
subsumes its intended behavior without retaining two competing scanners. All conflict markers and
unmerged index entries were removed. The merge commits preserve both parents.

One stash remains from the earlier `worktree-wf_bd5cece8-605-98` WIP state:
`520894a85957a86c24d2ec6ac337dc7bb9d9c78f`. Its payload is limited to the intermediate
`scripts/check-private-terms.mjs` change. It is retained until the external archive is created and
the final `main` content is compared against the stash payload. No active, user-owned,
load-bearing, unmerged, undewed, or ownership-uncertain item is eligible for removal.

External archive creation and linked-checkout removal remain pending. The archive must be created
in the owner's private external archive directory, verified with a
full 7-Zip integrity test, and checked for the expected Git administrative directory and
tracked/untracked inventory before any linked checkout, local ref, or redundant stash is removed.
## Archive and remote proof — 2026-09-18

The required external archive is
`worldlens-20260918T173607Z.7z`, stored in the owner's private external archive directory.
The exact recovery location is retained in the private operational record.
It is 653,390,016 bytes and passed a full 7-Zip integrity test with exit code `0`. The archive
contains 25,055 entries, including the complete `.git` directory, all three `.git/worktrees`
records, and the three linked checkout `.git` pointer files. The input inventory contained 5,134
tracked files and zero nonignored untracked files. The temporary response file used to bound the
7-Zip command could not be removed because the system rejected the deletion command; it remains
outside the repository and is not part of the archive.

The pushed `origin/main` ref at the end of this pass is `7c36a0e819b41576184f93e5e73fd1b87b3ca56c`.
The earlier proof was first recorded at `4f046fc8f51741396817df155e64c06ee73e5778`; the final
documentation and cleanup commit moved the ref forward without changing the ancestry result. Fresh ancestry checks
against that ref returned exit code `0` for `df2392441114e8a6a1d6da5e427f62368106e639`,
`f27ac3bddce8d2cc72ec3b0559f9894b16a20bd2`, and
`6ff5b62d7d8ef681c45fd96804e0149b1b744552`.
## Cleanup result — 2026-09-18

The three task-owned local branches were deleted after the remote ancestry proof, and their three
matching remote refs were deleted successfully. Post-delete `git ls-remote --exit-code` returned
`2` for each ref, confirming that none remains on `origin`.

Git pruned the three linked checkout records, but recursive deletion of the physical directories
was rejected by the system with `Filename too long`. The retained paths are:

- `C:\Users\cntow\Documents\GitHub\worldlens\.claude\worktrees\wf_bd5cece8-605-87`
- `C:\Users\cntow\Documents\GitHub\worldlens\.claude\worktrees\wf_bd5cece8-605-91`
- `C:\Users\cntow\Documents\GitHub\worldlens\.claude\worktrees\wf_bd5cece8-605-98`

They are no longer registered by Git and were clean during the pre-removal inventory. The stash
`520894a85957a86c24d2ec6ac337dc7bb9d9c78f` is retained because byte-for-byte redundancy was not
proven. The temporary archive response file is also retained outside the repository because its
deletion command was rejected. No active, user-owned, load-bearing, unmerged, undewed, or
ownership-uncertain work was removed.

Publication follow-up: the default scan now also includes HANDOFF.md, CLOSEOUT_PROMPT.md, ROADMAP.md and the scanner/regression source. Seven wider-scan matches were individually reviewed as ordinary memory terminology or exact command/historical-ref literals, recorded at exact positions without publishing the private dictionary. The default scan passes over 423 files against 119 externally supplied terms with 146 reviewed occurrences. All 24 focused publication/inventory tests pass. This does not replace the outstanding historical package/privacy audit.

Pending date-localization increment: the caption now formats the same validated update instant independently for English and Cantonese, supplying both named values to existing language-mode templates. Two mounted Cantonese/bilingual regressions reproduced English-date output before repair and pass afterward. All 37 caption/catalogue/voice checks pass. Canonical datetime, origin validation and unavailable behavior remain unchanged. Exact root build and rebuilt GUI acceptance are next; the prior 48-tuple evidence remains bound to e9cad90a and does not prove this newer source.

Verified date-localization increment at e0efd1395eb45341b7c34a494af1b419f920c919: exact root build and fixed-source GUI type check pass; source digest 1d05eeca3f510beeced189aa5ee2fe9a368a5ba2978df5d58ccd063094737678. All 37 caption/catalogue/voice checks pass after two red regressions. All 48 new layout receipts validate and independent pixel review found no caption overflow/occlusion or language-date regression. The promoted bilingual minimum-size capture retains actual source/time/hash and original earlier captures remain historical. A follow-up identity readback proved all four owned processes, listener and desktop absent after normal close. Physical DPI, light first-run, other consumers and broader feature acceptance remain pending. The next bounded source inspection identified stale adoption documentation and potential consent/result-generation gaps; regressions must establish these before repair.

Adoption ownership source increment (2026-10-11): existing App.vue browser/review/backend wiring is preserved. Fresh permissions and RCON input reset on review identity changes; discovery captures its host and invalidates stale requests; adoption/release share a synchronous operation lock and ignore stale view completions. Host-profile loading now handles rejected promises with generation-scoped finalization. All 20 mounted ownership/browser cases pass, including four additional cases observed failing against cf443dec before byte-exact restoration. Exact root build, rebuilt native interaction and isolated-container acceptance remain pending. Documentation now describes the actual wiring and separates renderer proof from live-host proof. The full 105-feature/five-scope inventory remains incomplete.

Adoption GUI type check now passes after the test helper received an explicit VueWrapper annotation. The failed initial type-check receipt remains retained. Root/native/container verification remains pending.

Built adoption observation at26081239: actual navigation and browser opening succeeded on a fresh named hidden desktop, credential-free target and HTTP403 verified, zero observed runtime errors during the plans. Discovery stopped before Docker because production registration omits factory.runner; independent review accepted this separate wiring defect. The existing execFileCommandRunner fallback is now used locally, with three production-shaped tests. Release also requires a matching saved adopted record, since fresh previews already have origin adopted.24 focused checks pass after repairing a misplaced test fixture field; initial failed receipts are retained. The earlier build receipt is5681-5760. Normal close left the recorded root, debugging listener and named desktop absent; complete descendant inventory was not recorded. Newer root/native verification remains pending.

Adoption447b9641 exact root build passed (receipt21604-3860). A fresh native run reached the real unavailable Docker daemon, rather than the missing-runner fallback; actual entry and retry surface were captured at normal and800x600 CSS, with zero observed runtime errors in those plans. All four recorded owned process identities, listener and named desktop were absent after normal close. Minimum-size capture showed modal overlap with the fixed caption, so both adoption dialogs now reserve its measured height and review content scrolls. This newer CSS still requires the identical rebuilt tuple. The feature Markdown companion was independently found stale: five outdated IDs and32 absent mapping summaries. It now derives deterministically from JSON, with correspondence checked by the normal inventory command; missing row, obsolete ID, stale front mapping and exclusion mutations are rejected.26 publication/inventory checks pass. No feature acceptance label was upgraded.

Verified adoption-browser layout increment atdb18561c694015c0be4de15a9867eb4c5d562eab: exact root build passes, source digest146294ec3f2f140aa865f0a455c348456988468a0ab15f1a76f6d485da84e43a. Two version1 layout receipts validate for English/dark unavailable-daemon browser at1280x752 and800x600 CSS, CDP2. Independent review inspected normal/minimum/scrolled captures and accepted caption clearance, visible footer and scrollable complete detail. PNG5523e2c4a3888d60d490e6c1556bf543f91d0b36e28e19ffd9eec2ddf79f1c38 is promoted and registered in README and both inventories. All4 recorded owned processes, listener and desktop are absent after normal close. This does not accept real candidate adoption, review dialog or remaining language/theme/DPI tuples. Generated Markdown correspondence retains105 IDs,5 scopes and495 pending requirements.


## 2026-10-15 CI continuation

CI run `38795524338` at `e9a64e3` passed workspace, container and seven Java-artifact builds, but Windows packaging and test-world generation omitted required submodules and failed before compilation. Their checkouts now fetch pinned submodules at depth 1 with credential persistence disabled. Local workflow integrity and drift checks pass; corrected run 38799594959 succeeded and published v1.0.2073; interactive Windows and deployment-host acceptance remain pending. See `docs/build/maintained-viewer.md`.

Linux continuation: the user selected Linux for current acceptance. Five real loopback SSH backend cases pass with the actual profile/cache/command path; verified fixture teardown is implemented. Deployment-host acceptance, remote installation and invocation-bound console remain incomplete. See docs/server-management/ssh-process-readiness.md and scripts/acceptance/ssh-process/README.md.

CI outcome: run 38799594959 succeeded at 8b6a6a318ad48ce398fd3558b3d31541c00604ec, including Windows installer production, generated-world rendering and release publication. Release v1.0.2073 is published (not draft) from that exact commit. This does not establish interactive Windows acceptance.

Linux wizard acceptance on 2026-10-15 passed in the rebuilt Electron application at 1280×800, English/dark: saved profile selection, eight readiness results, disabled Next, report invalidation after a port edit and occupied-port refusal. This exposed and fixed a profile-loading defect when choosing remote process directly; both remote targets have regression coverage (30 selected UI tests pass). No page exceptions were observed. This is one controlled desktop tuple, not Windows, deployment-host, installation or console acceptance.

2026-10-15 重建 Linux Electron 精靈驗收通過：1280×800 英文深色畫面，可選已儲存主機、顯示八項結果，下一步維持停用，改連接埠會清除舊結果，並拒絕已佔用連接埠。直接選遠端程序時未載入 profile 嘅問題已修正，兩種遠端目標都有回歸測試，30 項介面測試通過，冇觀察到頁面例外。只代表一組受控畫面，唔代表 Windows、部署主機、安裝或者 console 驗收。
# Current render and server repairs, 2026-10-22

The desktop interaction repair, live scheduling bridge, metadata-ready live preview,
visible-tile refresh, configuration guidance and normal-close render protection are
on main. The maintained BlueMap fork is synchronized through upstream `51c05400` and
pinned at `fcfea026`.

WSL rendering and its reviewed cancellation/setup recovery corrections are integrated.
The main resolver forwards the selected distribution's verified Java identity. The
integrated application type check and 80 focused WSL/process/render-state checks passed.
The exact root build and native WSL acceptance are still pending. Adaptive scheduling
and local-server lifecycle repairs remain isolated in active task branches.

## Original-repository preservation closeout, 2026-10-23

The original main contains the unfinished continuation snapshot ff5d17fe627782ef44e7ae7248c6d6c60b07b86b and Linux ZIP extraction repair 149ca9cd80371b5395e2f61a1482d7cdb57e5823, both read back from origin. The maintained viewer is preserved on its original master at cdaccf3653436db8cfc78ece21995b757a731dd8; the parent pin is updated here.

The workspace CI failure used GNU tar for a Windows Node ZIP. The fix uses the existing unzip route for ZIP on Unix and retains native tar elsewhere. Real archive selection/extraction passed; focused hosting tests report 2 passed and 1 optional provenance integration test skipped. Replacement CI, complete root/native/package acceptance and installed update remain unverified.

The current public source snapshot deliberately excludes legacy unpublished checkpoint history. That history remains locally preserved on codex/worldlens-local-recovery-20261023 and the source branches; do not transmit it. All incomplete checkouts and branches remain retained. Only the two previously documented merged integration branches are cleanup candidates after verified archive and remote ancestry proof. See CLOSEOUT_PROMPT.md and issue 186 for the current scope and next steps.

The public evidence gallery serves its existing 15 reviewed images with matching hashes, and README links its exact home. Capture-time and runtime-provenance limitations remain disclosed. No new screenshot or completed-product claim was added.
