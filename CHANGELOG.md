# Changelog

## [7.6.6] - 2026-12-21

These changes merged earlier without release notes. Each is listed with its issue or pull request number and merge date.

### Added

- Add manual project time entries with task and category totals, editable budgets, project categories, and filtered CSV export. (#754, merged 2026-11-08)

### Changed

- The user manual and the operating manual have a troubleshooting entry for a post deleted in Post Bridge. It covers the steps from **Refresh inventory** to **Retire plan** and what each comparison message means. (#713, merged 2026-10-01)
- Applied the shared G.Holmes Designs tokens and component styling across Ads, Signal, Files, Health, Agents, Conversations, and Settings. (#791, merged 2026-11-12)
- Preserved the existing integration actions and status meanings while aligning surfaces, controls, responsive layouts, and keyboard focus. (#791, merged 2026-11-12)

### Fixed

- When **Retire plan** refuses because a provider submission is still live, the message now also says what to do if you deleted the post in Post Bridge itself: refresh the provider inventory, then **Compare with provider** and **Release locally**. (#713, merged 2026-10-01)
- Restored readable labels on filled buttons in dark mode across the core workspace screens. (#799, merged 2026-11-12)
- Two browser checks that failed intermittently on Windows now wait for the client merge to be saved and for the Google Ads settings card to load. Nothing in the app changes. (#820, merged 2026-12-10)

### Breaking changes

None.
## [7.6.5] - 2026-12-16

### Fixed

- The Agent handoffs list check now waits for the handoffs to load, so it no longer fails unrelated pull requests intermittently. Nothing in the app changes.

### Breaking changes

None.
## [7.6.4] - 2026-12-09

### Fixed

- Pull request checks no longer stop during typecheck or build because Node ran out of memory. The app itself is unchanged.

### Security

- Updated the locked `cross-spawn` dependency to 7.1.2, which fixes critical command-injection advisories on Windows. (#817)

### Breaking changes

None.
## [7.6.3] - 2026-11-30

### Fixed

- A change made in a Settings panel, or to publish-preview account choices, the moment it appears is
  no longer undone as the page finishes loading.

### Breaking changes

None.
## [7.6.2] - 2026-11-29

### Fixed

- The automated browser check for the client merge dialog now passes on current Chrome.
  The app itself is unchanged.

### Breaking changes

None.
## [7.6.1] - 2026-11-12

### Fixed

- Keep labels on filled controls readable in both light and dark themes.

### Breaking changes

None.
## [7.6.0] - 2026-11-12

### Changed

- Updated the core workspace screens and shared navigation to use the G.Holmes Designs tokens and components in light and dark themes.

### Breaking changes

None.
## [7.5.4] - 2026-11-12

### Fixed

- Corrected the Command AI icon on its floating launcher so it stays readable in light and dark themes.

### Breaking changes

None.
## [7.5.3] - 2026-11-12

### Changed

- Moved the Settings pages disclosure control onto the Settings navigation item and removed the separate Pages label.

### Breaking changes

None.
## [7.5.2] - 2026-11-12

### Changed

- Start task time tracking directly from task cards or the global header, using the task's project and the work timer's existing behavior.

### Breaking changes

None.
## [7.5.1] - 2026-11-12

### Changed

- Place task time tracking between the checklist and notes in task details.

### Breaking changes

None.
## [7.5.0] - 2026-11-12

### Added

- Link workspace time entries to their tasks and edit an entry directly from the report.

### Breaking changes

None.
## [7.4.2] - 2026-11-11

### Fixed

- Deleting a timer-created time entry now also removes its stop record, so the entry can be deleted without changing the active timer.

### Breaking changes

None.
## [7.4.1] - 2026-11-11

### Added

- Added a read-only MCP tool for agents to list the selectable time categories for a project and use their IDs in manual time entries.

### Breaking changes

None.
## [7.4.0] - 2026-11-11

### Added

- Added scoped MCP tools to list, read, create, and update client contact details. New clients remain pending until an operator provisions Drive.

### Breaking changes

None.
## [7.3.0] - 2026-11-11

### Changed

- Replaced the Command AI control and panel icons with the supplied chevron, spark, and cursor mark, with light and dark variants sized for each control.

### Breaking changes

None.
## [7.2.0] - 2026-11-09

### Changed

- Reorganized sidebar navigation, grouped secondary pages under a keyboard-accessible Settings disclosure, and renamed the task and Pomodoro page to Countdown at `/countdown` while preserving `/tasks` links through redirects.

### Breaking changes

None.
## [7.1.11] - 2026-11-09

## Changed

- Operators can delete individual saved entries from the workspace time report after confirmation. The report totals and CSV update while its filters and active timer remain unchanged.

## Breaking changes

None.
## [7.1.10] - 2026-11-08

### Added

- Show the persistent work timer to the second beside the workspace time report, with a responsive two column layout and clear timer availability states.

### Breaking changes

None.
## [7.1.9] - 2026-11-08

### Added

- MCP agents can read operator-owned project time with `time:read` and create, update, or delete manual entries with `time:write`. Timer controls remain operator-only, and MCP writes retain the agent label in the activity trail.

### Breaking changes

None.
## [7.1.8] - 2026-11-08

### Added

- Add a workspace time report with durable filters, matching-entry CSV export, and weekly logged-time and over-budget figures on the dashboard.

### Breaking changes

None.
## [7.1.7] - 2026-11-08

### Added
- Task details show logged time and budget status, let you set a task budget, and can start or switch the persistent work timer with that task selected. Task cards show logged time and over-budget status.

### Breaking changes
None.
## [7.1.6] - 2026-11-08

### Added

- Added a persistent global work timer that can be paused, resumed, discarded, or saved to project time with an optional task.

### Breaking changes

None.
## [7.1.5] - 2026-10-06

## Changed

- Update production dependencies and refresh vulnerable transitive packages to keep dependency security checks passing.

## Breaking changes

None.
## [7.1.4] - 2026-10-02

### Changed

- The user manual and the operating manual now cover Google Ads: connecting it, approving accounts, mapping them to clients, reading the Ads page and a client's Ads summary, and fixing a failed connection or refresh.

### Breaking changes

None.
## [7.1.3] - 2026-10-02

### Added

- A client's page now has a read-only **Ads summary**: the client's approved Google Ads accounts, the last successful snapshot time, and the provider's totals per currency over the stored 90 days, with an **Open in Ads** link to the Ads page filtered to that client. A client with no mapped account, or an account with no measured days, gets its own empty state instead of zero totals. When Google Ads is disconnected or the latest refresh failed, the last stored figures stay visible beside a notice. Opening the page reads stored data only and never contacts Google.

### Breaking changes

None.
## [7.1.2] - 2026-10-02

### Added

- **Ads** page (`/ads`) shows the Google Ads figures stored by the last refresh: impressions, clicks, cost, and conversions for each approved account's campaigns, grouped by client with **Unassigned** accounts as a group of their own. Each account shows its currency and time zone, and dates are that account's own calendar days within the stored 90-day window.
- Filter by client, account, and date range. The filters live in the address, so they survive a reload and Back/Forward, and a link naming a client, account, or date that no longer exists is ignored with a note instead of failing.
- Totals add only Google's own daily values, with one total per currency and no combined amount. A campaign with no reported day, or a range with no measured day, shows no figures rather than zeros.
- **Refresh from Google** is the only action that contacts Google; opening the page and filtering read stored data only. If a refresh fails, the last good figures stay on screen under a banner that gives the reason and the time of the last successful snapshot. The page also explains the disconnected, empty, not-yet-refreshed, and loading states.

### Breaking changes

None.
## [7.1.1] - 2026-10-02

### Added

- Google Ads performance snapshots. A new **refresh** (`POST /api/ads/performance/refresh`) reads every approved Ads account the connected Google account still reaches and stores its campaigns and the latest 90 days of the account's own figures: impressions, clicks, cost and conversions, exactly as Google reports them. Campaigns with no activity are still listed, and a day Google did not report is left out rather than shown as zero.
- A refresh replaces the stored snapshot all at once or not at all. If any account, stream or row fails, or a limit is hit, the previous figures stay exactly as they were, the failure is recorded in the activity log, and the last-sync state says the figures are from an earlier refresh.
- `GET /api/ads/performance` returns the stored snapshot with each account's currency and time zone beside its figures. It reads only local data and never contacts Google.

### Breaking changes

None.
## [7.1.0] - 2026-10-02

### Added

- **Settings → Ads accounts** lists the Google Ads accounts the connected grant reaches directly. Listing reads nothing about them. You approve one exact serving account, and only then does the app read that account's details. Manager and cancelled accounts are refused as performance targets, and you can withdraw an approval later.
- An approved account can be mapped to a client, reassigned, or unassigned through a preview you confirm. A change to the account or client after the preview makes the confirmation refuse. Unassigned accounts stay listed under their own heading.
- If Google Ads is disconnected, or a later listing no longer reaches an approved account, its last details stay on screen marked stale and nothing is read for it. Reconnecting and listing again clears the mark.

### Changed

- Archiving a client keeps its Ads account links. Merging a client moves its Ads accounts to the surviving client in the same step.

### Breaking changes

None.
## [7.0.14] - 2026-10-02

### Added

- **Settings → Google Ads** connects and disconnects Google Ads as its own grant, separate from Drive. Connect sends you through Google's consent screen; the connection shows as connected only after Google confirms which accounts the grant can reach directly. A refused or failed attempt says why and leaves any existing connection as it was. Disconnect removes only the credential stored here, and the card reminds you to revoke the app in your Google Account.
- Connecting Google Ads does not approve any ad account for reading performance. The refresh token is stored encrypted under its own Ads key, is never shown in the app, and every connect or disconnect outcome appears in Integration activity without it.

### Breaking changes

None.
## [7.0.13] - 2026-10-02

### Added

- Google Ads settings are now recognised in `.env`: `GOOGLE_ADS_CLIENT_ID`, `GOOGLE_ADS_CLIENT_SECRET`, `GOOGLE_ADS_REDIRECT_URI`, `GOOGLE_ADS_TOKEN_ENCRYPTION_KEY`, and an optional `GOOGLE_ADS_LOGIN_CUSTOMER_ID`. All are optional and separate from Drive: leaving them blank changes nothing, and a value that is present but unusable (a wrong callback path, a short key, or a key reused from Drive) stops startup with a message naming the Ads variable. Nothing connects to Google Ads yet.
- The local database gains the tables that will hold Google Ads accounts, campaigns, and daily figures, with approval and client choices kept apart from what Google reports. Existing databases upgrade automatically and keep their data.
- The activity log can now record Google Ads connect, disconnect, and sync events.

### Breaking changes

None.
## [7.0.12] - 2026-10-02

## Added

- Added an owner-run, read-only Google Ads API probe that plans locally by default and requires explicit approval for an account and date range before live requests.
- Added a dated Google Ads API-surface note with documented facts, probe limits, and open verification questions.

## Breaking changes

None.
## [7.0.11] - 2026-10-02

### Fixed

- An MCP client that sends the agent credential as the whole `Authorization` header value — `hcc_mcp_…` with no `Bearer` in front, which is what Codex's static-header setting saves when a credential is pasted into it — now connects. That header used to read as no credential at all, so the server answered with a sign-in challenge and the client reported the Hybrid Command Center tools as unavailable instead of naming the problem. The credential is checked exactly as a `Bearer` one is; any other value without a scheme is still refused.

### Breaking changes

None.
## [7.0.10] - 2026-10-01

### Added

- **What needs attention** now raises **Post gone at provider** when a Post Bridge delivery is still waiting but the last complete **Refresh inventory** no longer lists its post. It opens the post and points you to **Compare with provider**, then **Release locally**. Nothing is asked of Post Bridge when the page loads.

### Changed

- The user manual and README count the new alert, and the troubleshooting entry for a post deleted in Post Bridge mentions it.

### Breaking changes

None.
## [7.0.9] - 2026-10-01

### Added

- Added a housekeeping skill that agents run to tidy a local checkout. It syncs `main`, removes worktrees and branches whose pull requests have merged, clears test output, and reports what needs the owner's decision. It removes only what GitHub can restore. No app behaviour changes.
- Added the Version 6.10.5 implementation brief to the planning documents.

### Changed

- Revised the Google Ads module plan:
  - The first card now separates what Google documents from what a live request proves.
  - Milestone B reads a bounded 90-day snapshot of account-local dates, with no invented zero days.
  - Accounts must be approved before their figures are read.
  - Client merges carry an account's mapping across.

### Breaking changes

None.
## [7.0.8] - 2026-10-01

### Fixed

- Fixed low-contrast project titles and supporting text on Projects grid tiles and list rows in dark mode.

### Breaking changes

None.
## [7.0.7] - 2026-10-01

### Added

- Added per-device System, Light, and Dark appearance choices that follow operating system changes when System is selected.
- Added dark color tokens across the operator interface, with readable text, status, and focus treatments.

### Breaking changes

None.
## [7.0.6] - 2026-10-01

### Fixed

- A Signal plan whose Post Bridge post was deleted in Post Bridge itself can now be released and retired. **Compare with provider** offers **Release locally** when Post Bridge says it has no such post and the last **Refresh inventory**, taken after the post was sent, does not list it. Releasing marks the submission cancelled in Hybrid Command Center, sends nothing to the provider, and records one entry in the integration log. **Retire plan** then works.
- **Refresh delivery** no longer answers "Something went wrong on the server" when Post Bridge refuses the check. A post deleted in Post Bridge is named as gone with a pointer to **Compare with provider**, and any other refusal is shown with its reason, credentials redacted. A refused check still changes nothing.

### Breaking changes

None.
## [7.0.5] - 2026-10-01

## Changed

- Prepared the light theme for future theme choices with semantic color tokens while preserving its current appearance and contrast behavior.

## Breaking changes

None.
## [7.0.4] - 2026-10-01

## Fixed

- Made Command AI settings, live updates, and Files upload checks reliable when their controls update asynchronously.

## Breaking changes

None.
## [7.0.3] - 2026-10-01

## Changed

- Aligned the Add post actions with a document-plus icon and gave the Command AI entry points one consistent glyph.

## Breaking changes

None.
## [7.0.2] - 2026-09-30

## Added

- Signal calendar rows can be resized by dragging or keyboard, with a separate saved height for Today, Week, and Month on this device.

## Breaking changes

None.
## [7.0.1] - 2026-09-30

## Added

- A project summary on Status when one project is selected, with project dates, health, status, categories, and direct Open and Edit actions.

## Changed

- The project detail summary now shows the start date and uses the same status label, icon, and colours as the project list.

## Breaking changes

None.
## [7.0.0] - 2026-09-30

### Fixed

- Projects with assigned Signal posts can now be deleted. The posts remain on the Signal schedule as unassigned posts, and the delete confirmation reports how many will be unassigned.

### Security

- Updated transitive dependency locks to resolve newly reported denial of service advisories and clear the required dependency audit.

### Breaking changes

None.
## [6.10.24] - 2026-09-30

### Changed

- Updated development dependencies (`vite`, `eslint`, `typescript-eslint`, `prettier`, `supertest`, `smol-toml`, `@types/node`) to their latest patch and minor releases. `jsdom` stays at 30.0.x because 30.1 breaks Settings form tests, and `vitest` and its coverage provider stay at 5.0.0 because 5.0.2 drops client branch coverage under its threshold. No change to how the app behaves.

### Breaking changes

None.
## [6.10.23] - 2026-09-30

### Changed

- Updated the CodeQL GitHub Actions to 4.38.2.

### Breaking changes

None.
## [6.10.22] - 2026-09-30

### Changed

- Updated the `lucide-react` dependency to 1.48.0.

### Breaking changes

None.
## [6.10.21] - 2026-09-28

### Changed

- Updated the `dotenv` dependency to 18.0.0.

### Breaking changes

None.
## [6.10.20] - 2026-09-28

### Changed

- Updated the Google APIs client dependency to 182.0.0.

### Breaking changes

None.
## [6.10.19] - 2026-09-28

### Changed

- Updated development dependencies: `eslint-plugin-react-refresh` to 0.5.7 and Prettier to 3.9.8; retained the compatible Vitest and jsdom versions.

### Breaking changes

None.
## [6.10.18] - 2026-09-28

### Changed

- Updated production dependencies: `lucide-react` to 1.47.0, `react-router-dom` to 7.18.4, and `zod` to 4.6.5.

### Breaking changes

None.
## [6.10.17] - 2026-09-18

## Added

- Thread headers on the Conversations page and Command AI drawer show whether registered agent participants are online, using the existing presence directory.
- Agents can signal ephemeral typing in a thread through the `conversation_set_typing` MCP tool; subscribed operators see a live typing indicator that clears when the signal stops or its TTL expires.
- WebSocket `typing` frames carry the non-authoritative indicator to every operator socket subscribed to that conversation.

## Breaking changes

None.
## [6.10.16] - 2026-09-18

## Removed

- The C219 Agent Hub SSE live-tip route (`GET /api/agent-hub/tips`). Live updates now use the WebSocket channel only.

## Breaking changes

None.
## [6.10.15] - 2026-09-17

## Added

- Live coordination wake refreshes handoff chips on open conversation threads without reload when **Live updates** is enabled.
- MCP agents are promoted to conversation participants on their first in-thread post to an active thread.

## Changed

- Command AI drawer, Conversations page, and scoped Discussion panels reread agent messages and linked handoff state from the same live wake feeds.
- In-app help and `docs/mcp-agent-workflow.md` explain chat (`conversation_post_message`) versus handoff (confirmed `@mention` or coordination lifecycle).

## Breaking changes

None.
## [6.10.14] - 2026-09-17

## Added

- Command AI assistant server pipeline: encrypted provider keys, daily usage caps, per-thread turn orchestration with tiered write approvals, streaming WebSocket deltas, and Settings API routes.
- Deterministic stub provider for unit and integration tests covering approval flow, permission parity with MCP scopes, and prompt-injection safety.

## Changed

- Operator messages in agent conversations start an assistant turn when the feature is enabled and a provider key is stored.
- Enabling the Command AI assistant forces Live updates on; disabling it leaves Live updates at the operator's last choice.
- `@command-ai` is excluded from mentionable agent labels.

## Breaking changes

None.
## [6.10.13] - 2026-09-17

## Added

- MCP capability scopes `signal:write`, `settings:write`, `import:write`, and `drive:sync`, split from the former all-in-one `workspace:write` grant so operators can scope Signal, settings, import, and Drive sync separately.
- Command AI assistant credential issuance on **Agents**, bound to the reserved `command-ai` identity with operator-chosen scopes (default read + workspace write).
- Trusted `sender_kind` on conversation messages (`operator`, `agent`, `assistant`) with migration backfill for existing rows.

## Changed

- Existing MCP credentials that held `workspace:write` automatically receive the four new write scopes so no connected agent loses access.
- MCP tool registry `requiredScope` values now map Signal, settings, import, and Drive sync tools to their dedicated scopes.

## Breaking changes

None.
## [6.10.12] - 2026-09-17

## Added

- Command AI drawer synchronization for client, project, and task threads alongside freeform conversations, including canonical thread resolution, secondary thread badges, and a scope-change prompt when page context differs from the selected thread.
- Scoped conversation resolution and promote-to-canonical API routes backed by an additive `is_canonical` column and partial unique index.

## Changed

- The conversation selection bridge now treats active scoped threads as drawer-eligible instead of freeform-only.
- Conversations and Command AI help copy now describe canonical versus secondary scoped threads and the scope-change prompt.

## Breaking changes

None.
## [6.10.11] - 2026-09-17

## Changed

- Live update tips is now **Live updates**. It keeps open conversations and notifications current without requiring a reload.
- The shell uses an authenticated WebSocket live channel when Live updates is enabled. Wake frames trigger the same debounced HTTP reread as before; the C219 SSE route remains available as a fallback for one release.

## Breaking changes

None.
## [6.10.10] - 2026-09-17

### Fixed

- Stabilize the intermittent conversation-sync e2e spec: open the Command AI drawer through its own control instead of writing the app's stored open preference and reloading, which raced the app's own persistence as it mounted. The later reload now proves the app keeps the drawer open by itself. No product behaviour changes.

### Breaking changes

None.
## [6.10.9] - 2026-09-17

### Changed

- Updated the CodeQL security-scanning workflow to `github/codeql-action` 4.38.0 (from 4.37.9).
  No change to the app itself.

### Breaking changes

None.
## [6.10.8] - 2026-09-17

### Changed

- Bumped `googleapis` 178.0.0 → 180.0.0.

### Breaking changes

None.
## [6.10.7] - 2026-09-17

### Changed

- Bumped development dependencies: `@types/node` 26.4.1 → 26.6.1, `typescript-eslint` 8.69.0 →
  8.70.0, `vite` 8.2.2 → 8.3.0.

### Breaking changes

None.
## [6.10.6] - 2026-09-17

### Changed

- Bumped production dependencies: `lucide-react` 1.41.0 → 1.45.0, `react` and `react-dom`
  19.2.8 → 19.3.0 (with matching `@types/react` and `@types/react-dom`), `zod` 4.5.4 → 4.6.2.

### Breaking changes

None.
## [6.10.5] - 2026-09-14

## Added

- User manual and in-app help now explain that the Command AI drawer and Conversations full page are synchronized views of one thread, not two separate chat clients.
- Help text covers **Open full view** preserving the selected thread, @mention handoffs opening only after confirmation, and the drawer explaining rather than substituting when it cannot represent a scoped, archived, or missing selection.

## Breaking changes

None.
## [6.10.4] - 2026-09-14

## Added

- End-to-end coverage for Wave 39 conversation synchronization: the Command AI drawer and full Conversations view share one selected freeform thread across selection, send, reload, browser history, missing IDs, and unsupported scoped threads.

## Breaking changes

None.
## [6.10.3] - 2026-09-14

## Added

- Command AI shows **Current page context** on workspace pages as a labelled, ephemeral attachment — it is included with your next message only and is not saved to the thread unless you send.
- Navigating from a workspace page to Conversations promotes the drawer’s selected thread into the `open` query parameter so the same conversation stays selected.

## Changed

- Conversation identity no longer drops when opening the full Conversations page from another route without an explicit deep link.

## Breaking changes

None.
## [6.10.2] - 2026-09-14

## Added

- Live update tips now reread the selected conversation in both the Command AI drawer and the full Conversations page, so a reply appears in both surfaces without a full-page reload.
- Tips for another conversation refresh the conversation list but leave the selected thread and its messages unchanged.

## Breaking changes

None.
## [6.10.1] - 2026-09-14

## Added

- The Command AI drawer and full Conversations page now stay on the same selected thread: choosing a thread in either surface updates the other, and **Open full view** keeps the thread you were reading.
- When the drawer cannot show the selected thread (scoped, archived, or missing), it explains why and links to the full Conversations view instead of showing a different thread.

## Breaking changes

None.
## [6.10.0] - 2026-09-14

## Added

- A shared conversation selection bridge that keeps one selected conversation id observable across the Command AI drawer and full Conversations page, with explicit selection sources and loop protection.
- Fail-closed drawer states for missing, scoped, and archived threads so an unsupported selection is explained rather than replaced with another thread.

## Breaking changes

None.
## [6.9.10] - 2026-09-14

### Changed

- Align Signal Client, Project, and Campaign filtering with the shared multi-select control used by Kanban and Tasks.
- Add Escape and outside-click dismissal with focus returning to the filter summary, while keeping Signal filter dimensions URL-durable and search transient.
- Keep Unbound client and No campaign available even when there are no named options.

### Breaking changes

None.

## [6.9.9] - 2026-09-14

### Changed

- Align the Conversations detail header, controls, messages, reply composer, and Send action to one consistent content width across wide and narrow screens.
- Preserve readable wrapping and spacing for operator replies and thread messages.

### Breaking changes

None.
## [6.9.8] - 2026-09-13

### Added

- Integration activity spike (`docs/iterations/W40_E_INTEGRATION_ACTIVITY_SPIKE.md`): producer inventory, credential safety review, Q8 surface decision (shared panel on Import and Health), Q9 retention finding (200 rows, no pagination), UI state spec, and W40-E2 follow-on recommendation.

### Breaking changes

None.
## [6.9.7] - 2026-09-13

### Fixed

- Timer notifications settings show **Allow notifications** first, with notification options listed below.
- Notification permission status updates immediately after the browser prompt and when returning to the tab.

### Breaking changes

None.
## [6.9.6] - 2026-09-13

### Fixed

- Tasks now asks before Start, Reset, or task selection would discard a Pomodoro session on another task or reset the clock on the current one.
- When a different task is selected while a timer runs elsewhere, the Pomodoro card shows that task's idle clock and a status line naming the running task and its remaining time.

### Breaking changes

None.
## [6.9.5] - 2026-09-13

## Added

- **Start Task** in the global top bar and on every Project Status card opens Tasks with that task selected without starting the Pomodoro timer; press **Start** in Tasks to begin.
- The global **Start Task** button resolves the open task detail modal, a `/tasks/:id` page, or the saved timer session, and stays disabled when nothing resolves or the task is unavailable.
- Tasks remembers the selected task in `?task=` so reload and browser Back/Forward restore it.

## Breaking changes

None.
## [6.9.4] - 2026-09-13

### Changed

- Remap project status colours: Planning is blue, Building is ochre yellow, On hold is muted brick red, and Complete is purple; Active and Archived are unchanged. Status chips, tiles, filters, and detail views all read from the same palette.

### Breaking changes

None.
## [6.9.3] - 2026-09-13

### Fixed

- Stop the Command AI drawer from re-fetching in a loop when a freeform thread stays selected, so **New** and **← New chat** reliably return to an empty compose state.
- Ignore stale message responses that arrive after the operator starts a new chat.

### Breaking changes

None.
## [6.9.2] - 2026-09-13

### Fixed

- Stabilize intermittent e2e specs: wait for font-settled layout before Settings column geometry is measured, wait for merge preview reads to finish before confirming import-identity merge choices, and scope the health dashboard status assertion away from unrelated toast notifications.
- Unit-test the new merge-preview helpers in `e2e/ready.ts` so the `{server,e2e}/**` function-coverage gate stays above 95%.

### Changed

- Add `e2e/README.md` documenting per-spec data isolation and why the suite keeps `workers: 1` and `retries: 0`.

### Breaking changes

None.
## [6.9.1] - 2026-09-13

### Added

- `npm run version:next` and `npm run finalize:card` for atomic release finalization (version, branding, manual stamps, changelog) without partial-finalize mistakes.
- Pull-request merge-protocol comment workflow and `no-version-bump` label support for docs-only batches.

### Changed

- `AGENTS.md`, wave docs, and the HCC Cursor skill now require one implementing pull request at a time and forbid pre-assigned version numbers in plans.

### Breaking changes

None.
## [6.9.0] - 2026-09-12

### Changed

- Lower the `client/src/**` function-coverage gate from 81% to 80% so run-to-run variation no longer fails unrelated work when the tree measures 80.99–81.0%.

### Breaking changes

None.

## [6.8.10] - 2026-09-12

### Changed

- Planning docs only: Wave 40 cards filed as #629–#638 under the Wave 40 milestone, and W40-I
  added to triage three intermittent e2e specs. No product behaviour changes.

### Breaking changes

None.

## [6.8.9] - 2026-09-12

### Changed

- Planning docs only: every open decision in the Wave 39 and Wave 40 studies is recorded, the
  Wave 40 status palette is measured against the contrast checks, W40-C is split into C1 and C2,
  and the 6.8.7 brief is marked superseded for execution. No product behaviour changes.

### Breaking changes

None.

## [6.8.8] - 2026-09-12

### Fixed

- `changePassword` no longer returns success while leaving the old password valid when
  `OPERATOR_PASSWORD_HASH` is configured via environment — it now refuses with a 409 instead.

### Breaking changes

None.

## [6.8.7] - 2026-09-11

### Added

- Live update tips for conversations and notifications (optional setting).

### Breaking changes

None.

## [6.8.6] - 2026-09-11

### Added

- In-app notification when an @mention handoff is confirmed.

### Breaking changes

None.

## [6.8.5] - 2026-09-11

### Added

- Provider-reported agent usage snapshots on the Agents page, with manual refresh, provenance disclaimer, and append-only storage of the provider’s own figures.

### Breaking changes

None.

## [6.8.4] - 2026-09-11

### Changed

- Documented a message-count-triggered thread rollup direction with operator confirmation, visible evidence, and source-message preservation.

### Breaking changes

None.

## [6.8.3] - 2026-09-11

### Added

- Scheduled agent runs that create deduplicated handoffs, with pause, run-now, failure policy, and last-outcome visibility on Agents.

### Breaking changes

None.

## [6.8.2] - 2026-09-11

### Fixed

- Corrected the hosted manual's release version stamps to match the application release.

### Breaking changes

None.

## [6.8.1] - 2026-09-11

### Added

- **Command AI** — a collapsible right-side assistant panel (collapsed by default) with History, New chat, linked conversation IDs, agent badges, thought summaries, and a compose field; freeform threads also remain available on the full Conversations page and scoped discussion panels.

### Breaking changes

None.

## [6.8.0] - 2026-09-11

### Added

- Added an operator confirmation queue for agent-initiated Signal publishing, with preview hashes,
  stale-request refusal, expiry, approval/denial audit events, and agent attribution.

### Breaking changes

None.

## [6.7.1] - 2026-09-11

### Added

- Decision tagging and optional outcomes on conversation threads, with operator controls, a decisions filter, and scoped discussion badges.

### Breaking changes

None.

## [6.7.0] - 2026-09-11

### Added

- Optional descriptive charter text can be saved and displayed for registered agents in the directory.
- Read-only MCP directory access includes each agent's charter.

### Breaking changes

None.

## [6.6.5] - 2026-09-10

### Added

- Confirmed @mention handoffs from conversation threads: recognized agent labels offer a per-recipient confirmation before post, then create linked handoffs, participant access, and bidirectional thread navigation in one transaction.

### Breaking changes

None.

## [6.6.4] - 2026-09-10

### Added

- Discussion panels on project, client, and task detail pages with scoped thread creation, inline replies, related handoffs, and links to a scoped full conversation view.
- Server-side conversation scope filtering before pagination for isolated detail discussions.

### Breaking changes

None.

## [6.6.3] - 2026-09-10

### Added

- Added reload-stable task detail pages at `/tasks/:id`, with contextual breadcrumbs and a readable missing-task state.

### Breaking changes

None.

## [6.6.2] - 2026-09-10

### Added

- Operators can see a cross-source “Waiting on you” inbox on Agents and Dashboard.

### Breaking changes

None.

## [6.6.1] - 2026-09-10

### Added

- Operators can send confirmed, idempotent responses to live agent work sessions waiting for input or blocked.

### Breaking changes

None.

## [6.6.0] - 2026-09-10

### Added

- Live work-session reads now expose valid-lease operator waits and record when a session entered its waiting state.

### Breaking changes

None.

All notable changes to Hybrid Command Center are recorded here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this
project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). 

Releases before 3.0.0 were not recorded in this file; `git log` is authoritative for them.
The version a card ships as is decided at merge time — see the bump rule in `AGENTS.md`.

## [6.5.1] - 2026-09-10

### Added

- Live agent presence and current activity summaries on the Agents page, including stale and unknown states, evidence, filtering, and manual re-checking.

### Breaking changes

None.

## [6.5.0] - 2026-09-10

### Added

- Added the Agents memory review queue with suggested-by-default filtering, scope/state filters, provenance, unchanged approval, correction, archive, and confirmed deletion.
- Added the unchanged approval HTTP route and full memory MCP lifecycle tools.

### Breaking changes

None.

## [6.4.14] - 2026-09-10

### Added

- Added an operator Conversations page with active and archived filters, reverse paging, replies, archive controls, and frozen message provenance badges.
- Added conversation MCP tools for listing, creating, reading, paging, posting, and archiving threads.

### Breaking changes

None.

## [6.4.13] - 2026-09-10

### Added

- Added a committed Cloud Agent development environment (Node 24 toolchain, dependency install, and local database initialization) so the project boots ready to run in one step.

### Breaking changes

None.

## [6.4.12] - 2026-09-09

### Added

- Added a reviewed, repeatable Signal client and project assignment backfill with a default dry run, explicit untagged-post decisions, and guarded commit mode.

### Breaking changes

None.

## [6.4.11] - 2026-09-09

### Added

- Added a confirmed MCP operation to assign a bounded batch of existing Signal posts to a client and project, with dry-run previews and per-post refusal results.

### Breaking changes

None.

## [6.4.10] - 2026-09-09

### Added

- Signal MCP create and update operations can assign posts to a client and project with relationship validation, revision protection, idempotency, and explicit clearing.

### Breaking changes

None.

## [6.4.9] - 2026-09-09

### Added

- Agent health, presence, summaries, and notifications are now available through MCP tools.

### Breaking changes

None.

## [6.4.8] - 2026-09-09

### Added

- Signal MCP reads now include client and project identity, and Signal post lists can be filtered by client.

### Breaking changes

None.

## [6.4.7] - 2026-09-09

### Changed

- Removed a stale changelog fragment left over from an earlier release; its content was already recorded under 5.13.12.

### Breaking changes

None.

## [6.4.6] - 2026-09-09

### Fixed

- Merge modal field choices now keep each radio control aligned with the value it selects, including blank and wrapped values at narrow widths.

### Breaking changes

None.

## [6.4.5] - 2026-09-09

### Added

- MCP connection diagnostics now show the endpoint base URL and the SQLite store ID used by the connection. A disconnected Drive Files result includes the same evidence, so operators can reconnect Drive on the store the agent actually consulted.

### Breaking changes

None.

## [6.4.4] - 2026-09-09

### Added

- Added a connection and efficiency guide for Cursor IDE and Cloud agents, covering store identity before coordination writes, HTTPS prod as the authoritative inbox, shell and localhost API bypass risks, separate labels per surface, and the same resource and prompt patterns as the Claude chat guide.

### Changed

- Updated the Cursor skill wrapper to point at the new guide and to route setup through Cursor Settings rather than tracked stdio configuration.
- Updated the MCP workflow skill packages table to list both Cursor and Claude chat surface guides.

### Breaking changes

None.

## [6.4.3] - 2026-09-09

### Changed

- Removed a stale changelog fragment left over from an earlier release; its content was already recorded under 6.3.0.

### Breaking changes

None.

## [6.4.2] - 2026-09-09

### Added

- Added an authenticated Application Health dashboard with separate process, database, historical agent activity, and active remote-agent verification signals, including freshness and a manual re-check.

### Breaking changes

None.

## [6.4.1] - 2026-09-09

### Added

- Added permission-aware task timer notifications, configurable notification settings, and single-tab timer ownership with confirmation before switching tasks.

### Breaking changes

None.

## [6.4.0] - 2026-09-09

### Added

- Persist the selected task's local Pomodoro session across refreshes and background suspension, deriving remaining time from the wall clock.

### Breaking changes

None.

## [6.3.2] - 2026-09-09

### Added

- Added deterministic agent summaries with generation timestamps and evidence references, explicit presence state, and bounded deduplicated operator notifications.

### Breaking changes

None.

## [6.3.1] - 2026-09-08

### Added

- Added bounded, provenance-aware agent memory with workspace, client, project, and task scopes.
- Added operator correction, approval, archive, deletion, retention expiry, and secret rejection.

### Breaking changes

None.

## [6.3.0] - 2026-09-08

### Added

- Added scoped agent conversation threads with bounded, resumable message history and operator archive controls.

### Breaking changes

None.

## [6.2.0] - 2026-09-08

### Added

- Added an operator-facing agent directory with human-readable profiles, declared capabilities, trust state, and current versus historical availability.

### Breaking changes

None.

## [6.1.3] - 2026-09-08

### Added

- Added the Project Status task filters to the Tasks work-session page, with shareable URL state, dependent client/project options, tag and search filtering, and an accurate filtered task count.

### Breaking changes

None.

## [6.1.2] - 2026-09-08

### Changed

- Signal now respects saved client defaults and keeps inactive clients and projects out of the planner until explicitly shown.

### Breaking changes

None.

## [6.1.0] - 2026-09-08

### Added

- Saved task filter presets with shared and operator-specific scopes, URL-authoritative restoration, and server-side filtering across clients, projects, priorities, task types, focus, tags, deadlines, and search.

### Breaking changes

None.

## [6.0.1] - 2026-09-07

### Fixed

- The Tasks page's timer no longer auto-selects a replacement task, and no longer resets the
  clock, when the task it was timing leaves the active list (completed, deleted, or reassigned
  elsewhere). It now stops, preserves the elapsed time, and requires the operator to choose a
  task explicitly to resume — matching the approved timer contract in
  `docs/version-5.13.26-feasibility-report.md`. The prior fix (#548) correctly stopped the
  session but still auto-picked a different task and reset the clock to a fresh 25:00.

### Breaking changes

None.

## [6.0.0] - 2026-09-07

### Changed

- Bumped `vitest` and `@vitest/coverage-v8` from 4.1.11 to 5.0.0. These two packages carry a
  hard peer dependency on each other's major version, so they land together as one change
  rather than as the two separate dependency PRs Dependabot opened; merging either alone would
  leave `npm install` unresolvable.
- Raised the timeout on two `server/publish/publish.test.ts` end-to-end HTTP tests to 15s. Both
  do several sequential requests through a real Express app and run in well under a second in
  isolation, but can brush the previous 5s default under `@vitest/coverage-v8` 5's heavier
  instrumentation plus full-suite worker contention. No test behavior changed.

### Breaking changes

- None for the application itself. The version reflects the test-tooling major upgrade
  (`vitest`/`@vitest/coverage-v8` 4 → 5), not an application-facing breaking change.

## [5.13.31] - 2026-09-07

### Changed

- Bumped development dependencies: `@playwright/test` 1.62.1 → 1.63.0, `@types/node` 26.4.0 →
  26.4.1, `@types/react-dom` 19.2.5 → 19.2.7, `eslint` 10.9.1 → 10.10.0,
  `eslint-plugin-react-refresh` 0.5.5 → 0.5.6, `typescript-eslint` 8.68.0 → 8.69.0.

### Breaking changes

None.

## [5.13.30] - 2026-09-07

### Changed

- Bumped `googleapis` from 176.0.0 to 178.0.0.

### Breaking changes

None.

## [5.13.29] - 2026-09-07

### Changed

- Bumped production dependencies: `express-rate-limit` 8.6.2 → 8.7.0, `lucide-react` 1.35.0 →
  1.41.0, `zod` 4.5.1 → 4.5.4.

### Breaking changes

None.

## [5.13.28] - 2026-09-07

### Fixed

- The Tasks page's Pomodoro timer no longer silently reassigns a running session to a
  different task when the timed task leaves the active list (completed, deleted, or moved
  elsewhere). The session now stops and resets to a fresh work phase instead of continuing
  the countdown relabeled under whichever task fills in next.

### Breaking changes

None.

## [5.13.27] - 2026-09-07

### Added

- Added a Tasks page at `/tasks` with a Pomodoro focus timer linked to active Project tasks.
- Added Tasks to the sidebar directly below Status.

### Breaking changes

None.

## [5.13.26] - 2026-09-06

### Fixed

- The MCP OAuth connector registration endpoint (`POST /register`) no longer rejects a client that
  requests `refresh_token` grant support or a `token` response type alongside the ones this server
  actually implements. Claude chat, Cowork, and desktop request `refresh_token` support
  unconditionally during registration, which previously failed the whole registration with
  `400 invalid_client_metadata` and surfaced to operators as "Couldn't register with Hybrid Command
  Center's sign-in service." Registration now succeeds and reports back only the grant and response
  types this server grants (`authorization_code`, `code`), unchanged.
- Required Windows browser checks retain every flow and assertion while allowing enough bounded
  time for slower hosted runners to finish, avoiding unrelated timeout failures near the end of the
  suite.

### Breaking changes

None.

## [5.13.25] - 2026-09-05

### Changed

- Signal's planner now filters and searches the grid and the unscheduled queue by client, project,
  and campaign, plus a transient copy search, with several selections within one dimension read as
  OR and every dimension combined with AND. Client and project filters, plus a reserved value for
  unbound posts and for posts carrying no campaign, apply in SQL before the 500-row range limit, so
  the grid, the queue, the truncation notice, and the delivery snapshot always agree on scope. Copy
  search is transient per `docs/view-state-convention.md` and never reaches the address bar.

### Breaking changes

None.

## [5.13.24] - 2026-09-05

### Added

- Complete the Signal month grid with the adjacent-month days, posts, delivery summaries, and Add
  post actions needed to fill every Sunday-through-Saturday week.

### Breaking changes

None.

## [5.13.23] - 2026-09-05

### Added

- Projects now carry an optional **Planned launch date** (`YYYY-MM-DD`), independent of Start date
  and Target deadline. Create and edit forms, project detail, HTTP and MCP workspace writes,
  backup/restore, and campaign playbook import all preserve it. Existing databases migrate with a
  null launch date on every project.

### Breaking changes

None.

## [5.13.22] - 2026-09-04

### Added

- Added Building as a distinct project workflow status across project forms, status filters,
  imports, workspace writes, and project presentation.

### Breaking changes

None.

## [5.13.21] - 2026-09-04

### Added

- Show each scheduled Signal post's owning client on Calendar using the same name, initials, and
  accessible branding palette as Signal.

### Breaking changes

None.

## [5.13.20] - 2026-09-04

### Changed

- Reordered Settings into the requested label and workspace-module stacks, keeping the desktop,
  narrow-screen, keyboard, and screen-reader reading order consistent.

### Breaking changes

None.

## [5.13.19] - 2026-09-04

### Changed

- The sidebar brand mark keeps its company website link without showing a decorative new-tab icon.

### Breaking changes

None.

## [5.13.18] - 2026-09-04

### Fixed

- Buffer now refuses Drive media before submission and explains how to complete the post through a
  supported route.

### Breaking changes

None.

## [5.13.17] - 2026-09-04

### Added

- Login now provides an accessible show-password toggle that keeps the password hidden by
  default and announces its current visibility state.

### Breaking changes

None.

## [5.13.16] - 2026-09-04

### Fixed

- Brought the hosted manual back in sync with the current Files, Agents, MCP, Drive-write, backup,
  and operations workflows, and restored its full presentation under the production security
  policy.

### Breaking changes

None.

## [5.13.15] - 2026-09-03

### Changed

- Agent Drive write requests now expire after 24 hours, stay within global 20-request and 50 MiB
  pending limits, and use a one-hour execution lease.
- Terminal request rows retain decision metadata without retaining upload payloads. Provider-
  uncertain outcomes are non-retryable until an operator reconciles Drive, with queue metrics and
  procedures documented for operators.

### Breaking changes

None.

## [5.13.14] - 2026-09-03

### Changed

- Added a dated security and operating-cost review for the project-scoped, operator-approved
  Drive-write boundary. The review records its conditional-acceptance decision, current limits,
  evidence, abuse cases, and required retention and volume follow-up.

### Breaking changes

None.

## [5.13.13] - 2026-09-03

### Fixed

- Bound production shutdown to a five-second HTTP drain so an abandoned MCP SSE connection can no longer prevent SQLite from closing and the process from exiting.

### Breaking changes

None.

## [5.13.12] - 2026-09-03

### Changed

- Authenticated MCP requests now debounce last-used tracking for 30 seconds, reducing write
  contention during request bursts while retaining an immediate update when the caller origin
  changes.

### Breaking changes

None.

## [5.13.11] - 2026-09-03

### Changed

- MCP credential failures now identify authentication problems and document the required
  credential reissue after `SESSION_SECRET` rotation.

### Breaking changes

None.

## [5.13.10] - 2026-09-03

### Fixed

- Send the opened Signal post revision when marking it published, so the action succeeds without weakening stale-edit protection.

### Breaking changes

None.

## [5.13.9] - 2026-09-03

### Changed

- Added regression coverage that records how production shutdown behaves while an authenticated MCP SSE connection remains open.

### Breaking changes

None.

## [5.13.8] - 2026-09-02

### Fixed

- Distinguish operator-bootstrap identity assertions from scoped-credential-verified authorship throughout coordination records and the operator inbox, while marking older records as having unknown provenance.

### Breaking changes

None.

## [5.13.7] - 2026-09-02

### Fixed

- Bounded coordination handoff listings with explicit pagination metadata while keeping older history reachable through limit and offset.

### Breaking changes

- Coordination handoff list responses now return a pagination envelope containing `handoffs`, `limit`, `offset`, and `truncated` instead of a bare array.

## [5.13.6] - 2026-09-02

### Fixed

- Paginated MCP workspace task, dashboard, and Signal queue reads now fetch only the requested page and batch-load related records, avoiding work proportional to the entire workspace.

### Breaking changes

None.

## [5.13.5] - 2026-09-02

### Changed

- Documented the server `LOG_LEVEL` path for operator debug and trace diagnostics and hardened request/error logging so credential-bearing data is never serialized.

### Breaking changes

None.

## [5.13.4] - 2026-09-02

### Added

- Added the Reports v1 plan, defining a shareable read-only Reports route, local SQLite aggregate
  questions, and performance and implementation boundaries for a future Reports feature.

### Breaking changes

None.

## [5.13.3] - 2026-09-02

### Added

- Added project-scoped, human-confirmed Google Drive folder creation and file uploads from Files.
- Drive write previews name the exact action and target, reject stale confirmations, and record
  successful or failed attempts in Integration activity. Agent Drive write requests are now
  persisted and appear in Agents for human approval; the separate grant remains disabled by
  default. This capability shipped across two pull requests, #499 for operator writes and #500
  for agent requests and approval.

### Breaking changes

None.

## [5.13.2] - 2026-09-02

### Added

- Documented that successful delivery checks show a delivery summary without automatically
  changing a post's planning status to `PUBLISHED`; the operator's explicit status action remains
  authoritative.

### Breaking changes

None.

## [5.13.1] - 2026-09-02

### Added

- Documented the Calendar-to-Signal deep-link decision, including safe handling for stale or
  unknown post links while keeping Calendar read-only and Signal's editor singular.

### Breaking changes

None.

## [5.13.0] - 2026-09-02

### Added

- Signal posts now show the client they reach through their project, with accessible initials and
  validated client colour cues. Unassigned posts remain fully visible without a client brand.

### Breaking changes

None.

## [5.12.6] - 2026-09-01

### Added

- Clients can store an optional HTTPS logo and two-colour palette, with WCAG contrast validation
  and a clear fallback to the global branding.
- Client editing explains that logos are loaded by the browser and are never fetched by the server.

### Breaking changes

None.

## [5.12.5] - 2026-09-01

### Changed

- Rewired new TikTok and YouTube publishing previews to their current Post Bridge-owned accounts.
- Kept historical Buffer publications provider-qualified and refused Buffer account fallback.

### Breaking changes

None.

## [5.12.4] - 2026-09-01

### Changed

- Recorded that TikTok and YouTube are currently Post Bridge-owned, including fail-closed routing,
  mixed-provider, and migration rules for future implementation work.

### Breaking changes

None.

## [5.12.3] - 2026-09-01

### Added

- The read-only `signal_list_posts` MCP tool now accepts optional project and campaign filters
  while preserving its inclusive date-window behavior.

### Breaking changes

None.

## [5.12.2] - 2026-09-01

### Added

- Added a Grid or List presentation choice to Projects default-view settings while keeping explicit shared links authoritative.

### Breaking changes

None.

## [5.12.1] - 2026-09-01

### Added

- The Import page now offers the canonical Signal import sample workbook for download, with the
  playbook and Signal import actions arranged in a responsive quadrant.

### Breaking changes

None.

## [5.12.0] - 2026-09-01

### Changed

- The Import page now keeps its guidance full width and presents import receipts in two equal, independently scrolling columns that collapse cleanly on narrow screens.

### Breaking changes

None.

## [5.11.9] - 2026-09-01

### Added

- Added a version-matched User manual link to Settings, served locally without exposing manual files through Files.

### Breaking changes

None.

## [5.11.8] - 2026-09-01

### Added

- The sidebar brand mark now links to gholmesdesigns.com and clearly indicates that it opens in a new tab.

### Breaking changes

None.

## [5.11.7] - 2026-09-01

### Changed

- Reordered Settings into independent Categories and Tags columns on the left and Defaults, Branding, Drive, Timezones, Calendar, and Campaigns on the right; the Agents navigation and ownership remain unchanged.

### Breaking changes

None.

## [5.11.6] - 2026-09-01

### Changed

- Added a behavior-based testing procedure and PR evidence template covering persistence,
  refusal and failure checks, fault experiments, coverage review, and verification limits.
- Strengthened MCP write persistence checks and removed transport cases that could pass without
  exercising the behavior under test.
- Added Vitest safeguards against focused tests and assertion-free cases where the project can
  reliably enforce them.

### Breaking changes

None.

## [5.11.5] - 2026-08-31

### Fixed

- Added visible spacing below the Google Drive Picker control in Settings.

### Breaking changes

None.

## [5.11.4] - 2026-08-31

### Fixed

- Dropping a task into an empty Status column now targets the full column body and persists the new status.

### Breaking changes

None.

## [5.11.3] - 2026-08-31

### Added

- Added credential ID, issue time, and expiry to operator MCP health diagnostics so connection
  results can be correlated with the credential being configured without exposing secret material.

### Breaking changes

None.

## [5.11.2] - 2026-08-31

### Fixed

- Renamed the workspace MCP permission options so operators can tell that they grant access to
  workspace and Signal data.

### Breaking changes

None.

## [5.11.1] - 2026-08-31

### Added

- Added dated MCP client-parity verification for Codex, ChatGPT Chat, and ChatGPT Work, separating
  authenticated discovery/read evidence, fixture-only write validation, OAuth assessment, and
  hosted deployment lag.

### Breaking changes

None.

## [5.11.0] - 2026-08-31

### Added

- Credential-specific MCP verification stays pending until the replacement credential makes a
  successful target-client call, and shows the credential ID and store ID without exposing token
  material.

### Changed

- The operator-only MCP diagnostic is labelled as server health so it cannot be mistaken for client
  connection proof.

### Breaking changes

None.

## [5.10.3] - 2026-08-31

### Fixed

- Generated Cursor, Claude Code, and Codex HTTPS MCP configurations now use the credential's agent identity without a redundant label header. Setup guidance explains that the label header must not be added by hand.

### Breaking changes

None.

## [5.10.2] - 2026-08-31

### Fixed

- Codex hosted HTTPS setup now generates TOML for the config.toml file it names, retaining the bearer authorization prefix and agent label. Cursor and Claude Code keep their JSON configurations, and Claude Desktop keeps its connector fields.

### Breaking changes

None.

## [5.10.1] - 2026-08-31

### Fixed

- Rotating an MCP agent credential preserves its original lifetime independently of the issue form. Confirmation shows the exact new expiry, and the credential list displays expiry in UTC.

### Breaking changes

None.

## [5.10.0] - 2026-08-31

### Added

- MCP OAuth for Claude chat and Cowork: protected-resource and authorization-server discovery,
  dynamic client registration, browser sign-in and approval, and token exchange that issues the
  same scoped `hcc_mcp_` credentials as Agents → Agent connection setup. Unauthenticated MCP
  requests now return `WWW-Authenticate` with a resource metadata URL so name-and-URL-only
  connectors can authenticate without editing JSON or pasting a bearer into claude.ai settings.

### Changed

- Agents connection setup and the Claude chat/Cowork guide now describe the OAuth connector flow
  (server URL only, approve once in the browser) instead of a non-existent Authorization field.
- Approving a connector is now a form submission from the approval screen rather than a link. An
  approval that cannot prove it came from that screen is refused, so following a link can no longer
  connect a connector on your behalf without the screen ever being shown.
- A connector no longer gets to pick which agent it connects as. Its label is derived from the
  connector name *and* its registration — `claude-oauth-<name>-<client-id>` — so approving one can
  only ever replace that same connector's earlier credential. Previously a connector that named
  itself after one of your agents took that agent's name and revoked its credentials on approval.
  Nothing needs pre-registering any more, and agents you registered yourself are left alone.
- A connector that asks for a capability this server does not offer is now turned away, naming the
  capability. It used to be granted every capability instead.
- Signing out now takes effect immediately on a connection you approved but Claude has not finished
  setting up. The approval stayed redeemable for its full ten minutes after sign-out, which is the
  window you would be trying to close if you had just realised an approval was not yours.

### Breaking changes

None.

## [5.9.7] - 2026-08-30

### Added

- Added a connection and efficiency guide for Claude chat and Claude Cowork, covering connector
  setup on those surfaces, the store-identity check before coordination writes, and how to read the
  workspace efficiently.

### Changed

- Updated the Version 5b feasibility report: the guided MCP credential flow is recorded as shipped,
  with post-implementation findings and a full-repository review of the current code.

### Breaking changes

None.

## [5.9.6] - 2026-08-30

### Added

- Added **Claude Desktop / claude.ai** as a client option in Agents → Agent connection setup, with
  steps for adding a custom connector in claude.ai settings. Claude Desktop, claude.ai chat, and
  Cowork use account-level connectors rather than per-project configuration, and previously the only
  Claude option described Claude Code's setup instead.

### Fixed

- The copied HTTPS setup is now a complete configuration document rather than a fragment, so it is
  valid where the guide says to paste it.
- The Claude Desktop / claude.ai steps offer the server URL and credential as separate values,
  matching a connector form that asks for each field on its own, and no longer suggest pasting a
  configuration blob into a field expecting a URL.
- The connection steps for connector-based clients no longer instruct operators to send an
  `x-agent-label` header. The agent label travels inside the credential, and a header that disagrees
  with it is rejected.

### Breaking changes

None.

## [5.9.5] - 2026-08-30

### Added

- Added an **Agents** page in the sidebar for connection setup, connection health, and agent handoffs.
- Added a guided HTTPS credential flow with client-specific steps, one-click ready-to-paste setup, and in-app **Rotate** — no PowerShell or hand-edited config files required.

### Changed

- Moved Agent connection setup, Connection health, and Agent handoffs out of Settings onto the Agents page.

### Breaking changes

None.

## [5.9.4] - 2026-08-29

### Fixed

- `system_connection_status` now returns a `storeId` that stays stable across restarts and differs
  between independent SQLite files, so an agent (or the operator's Settings diagnostic) can tell a
  local stdio MCP connection apart from the hosted production HTTPS connection even when the agent
  label, tool list, and capability version all match. Previously the two could look identical while
  silently backed by two unsynced coordination stores, so a claim/complete made through one endpoint
  could report success while the other endpoint — and the operator's live inbox — still showed the
  handoff open.
- `docs/agent-coordination-plan.md` now states plainly that the hosted HTTPS origin is the sole
  authoritative store for the shared agent coordination inbox and that local stdio is
  workstation-local only.
- `docs/mcp-agent-workflow.md` and the Cursor/Claude skill wrappers now tell agents to compare
  `storeId` across connections and route coordination writes through HTTPS prod.
- Settings connection diagnostics (Agent connection setup and Connection health) now show the store
  id beside capability version so operators can tell two connections apart at a glance.

### Breaking changes

None.

## [5.9.3] - 2026-08-29

### Added

- Deterministic MCP agent evaluation suite on a non-production fixture database, covering claim
  workflows, idempotent retries, stale revisions, leased work sessions, approval boundaries,
  dual-agent identity, revocation, rate-limit persistence, and change-cursor recovery after
  restart — scored on success, evidence, latency, and approximate token use.
- Owner-run read-only production MCP smoke (`npm run eval:mcp-smoke`) that plans by default and,
  with `--live`, runs the operator connection diagnostic and asserts workspace checksums do not
  move.
- Dated evaluation matrix in `docs/mcp-agent-evaluation.md` (transcript never committed).

### Breaking changes

None.

## [5.9.2] - 2026-08-29

### Added

- Streamable HTTP MCP lifecycle on `/api/mcp`: session id on initialize, GET SSE listen,
  DELETE teardown, progress notifications, resource subscriptions, and cancellation that does
  not leave a partial write.
- A protocol conformance suite that runs the same cases over stdio and HTTP.

### Changed

- `initialize` advertises `resources.subscribe`. Resource-update tips are an optimization on top
  of C132 change-feed cursors — an agent that ignores every notification still converges by
  cursor.

### Breaking changes

None.

## [5.9.1] - 2026-08-29

### Fixed

- Re-issuing an MCP agent credential after revoke no longer fails when you reuse the same agent
  name. Settings kept the registration row for audit, which blocked the unique label; issue now
  reuses that registration when nothing active still holds the name, and refuses a clear conflict
  when one does.

### Breaking changes

None.

## [5.9.0] - 2026-08-29

### Added

- Cursor-based MCP change feeds at `hcc://coordination/changes` and `hcc://workspace/changes`, so an
  agent that disconnects can resume from an opaque cursor instead of re-reading the whole inbox.
  Cursors survive process restart, replay is gap-free within retention, and an expired cursor returns
  an explicit reload-snapshot result rather than a silent partial feed.

### Breaking changes

None.

## [5.8.2] - 2026-08-29

### Added

- MCP tools for campaign playbook and Signal import preview/commit, client merge preview/commit,
  Drive media resolve and recheck, project-scoped Files browse, integration activity listing, Drive
  sync, and provider inventory / analytics window / Buffer account refreshes.
- A separate rolling 6-per-minute budget for MCP integration writes, independent of the existing
  coordination write budget.

### Breaking changes

None.

## [5.8.1] - 2026-08-29

### Added

- Agents with `workspace:write` can create and update tasks (including checklist and
  dependencies), projects, Signal drafts (slot, variants, targets, duplicate), acknowledge
  queue alerts, and update branding and view defaults over MCP — each write carries an
  idempotency key, a revision where the entity has one, and a before/after summary.
- Destructive MCP deletes for tasks and projects refuse unless `confirm: true` and a matching
  typed id are supplied. Compound Signal variant and target writes support a dry-run preview.
- MCP Signal creates stay Class-L: Drive media resolve and provider publish remain unavailable.

### Breaking changes

None.

## [5.8.0] - 2026-08-29

### Added

- Added optimistic revision preconditions to workspace and Signal mutations so concurrent UI and agent edits are refused with the current revision and changed fields instead of silently overwriting newer work.

### Breaking changes

- Existing HTTP update clients must include the latest positive integer `revision` returned by the corresponding read. Missing revisions are refused.

## [5.7.3] - 2026-08-29

### Added

- Added leased agent work sessions with heartbeats, checkpoints, resumable context, explicit release, and operator reclaim of expired work.
- Added MCP work-session tools and persistence with one-live-lease protection.

### Breaking changes

None.

## [5.7.2] - 2026-08-28

### Added

- Canonical MCP agent workflow document at `docs/mcp-agent-workflow.md` — the single source for the
  claim → work → prove loop, approval boundaries, and when to stop for the operator.
- Thin skill wrappers for Cursor (`.cursor/skills`), Claude Code (`.claude/skills`), and Codex
  (`.codex-plugin/`) that point at the workflow document without restating policy.
- **Settings → Agent connection setup** guided flow: register an agent, issue a scoped credential
  once, generate copy-ready client configuration for Cursor, Claude Code, or Codex, run the
  read-only connection diagnostic, and see the agent's last successful connection.

### Breaking changes

None.

## [5.7.1] - 2026-08-28

### Added

- Added five MCP workflow prompts for claiming work, reviewing project status, preparing handoffs,
  verifying completion evidence, and triaging the Signal queue over both stdio and HTTP.

### Breaking changes

None.

## [5.7.0] - 2026-08-28

### Added

- Handoff completion now records a required result summary, a machine-readable outcome, and optional changed paths, references, validation results, and remaining risks in the operator inbox and MCP health panel.

### Breaking changes

- MCP callers of `coordination_complete_handoff` must now provide `resultSummary` and `outcome`.

## [5.6.11] - 2026-08-28

### Added

- **`system_connection_status` MCP tool** — read-only diagnostic covering authentication context, `tools/list`, `resources/list`, one bounded resource read, server version, capability version, and server clock without creating a handoff.
- **Settings → Connection health panel** — shows recently active agents, last success and failure, request and refusal counts, rate-limit events, a bounded error-code summary, and stale handoffs past the coordination TTL.
- **Test connection action** — runs the diagnostic from Settings without a workspace write.

### Breaking changes

None.

## [5.6.10] - 2026-08-28

### Added

- MCP tools `workspace_get_subject_context` and `workspace_search`, gated on `workspace:read`, so an agent can resolve a claimed handoff subject in one call or find a subject by name without list-and-filter loops.
- Server-side result caps declared in each payload, structured not-found responses for unknown subjects, and redaction on both tool results.

### Changed

- `tools/list` now generates sixteen tools from the registry (seven coordination, eight workspace and Signal reads, plus `system_capabilities`).

### Breaking changes

None.

## [5.6.9] - 2026-08-28

### Added

- MCP read tools over stdio and HTTP: `workspace_dashboard_summary`, `workspace_list_tasks`,
  `signal_list_posts`, `signal_queue_snapshot`, `signal_queue_health`, and `signal_publish_preview`.
- An async tool dispatcher and registry entries for the six reads, gated on `workspace:read` with a
  structured refusal when the credential lacks that scope.

### Changed

- `tools/list` now generates fourteen tools from the registry (seven coordination, six workspace and
  Signal reads, plus `system_capabilities`).

### Breaking changes

None.

## [5.6.8] - 2026-08-28

### Changed

None. This card is an internal refactor only: dashboard summary logic moves from the route
handler into `server/domain/dashboard.ts` with no change to what `GET /api/dashboard` returns.

### Breaking changes

None.

## [5.6.7] - 2026-08-28

### Added

- `hcc://workspace/context` — a bounded MCP resource snapshot with app and capability versions,
  active workspace counts, open handoffs, queue-health headline, tools generated from the MCP tool
  registry (with required scopes and availability for the calling credential), and approval
  boundaries for operations that are never available over MCP.
- `system_capabilities` — the same descriptor as a tool call for clients with weak resource support.
- Section and include filters on the resource URI, plus declared truncation when the response would
  exceed the byte ceiling.

### Breaking changes

None.

## [5.6.6] - 2026-08-28

### Changed

- Reconciled the MCP decision record, coordination plan, and `AGENTS.md` with what shipped:
  coordination MCP (C111), operator inbox (C112), and network MCP (C113) are live; workspace and
  Signal MCP tools (MCP-C106–C108) remain unbuilt.
- Committed the three MCP capability reports and a current `docs/work-summary.md` production
  baseline.
- Recorded §9 catalog corrections: `workspace_dashboard_summary` awaits C121's dashboard module;
  `signal_publish_preview` awaits C122's async dispatch path.
- Added `docs/mcp-capability-plan.md` to the decision and coordination cross-reference lists.

### Breaking changes

None.

## [5.6.5] - 2026-08-28

### Added

- Added server-bound MCP agent identities with scoped, independently expiring and revocable
  credentials, plus a Settings panel that displays each secret only once.

### Fixed

- Refused and audited attempts to impersonate another MCP agent by changing `x-agent-label`.

### Breaking changes

None. Existing operator-session MCP bearers remain supported.

## [5.6.4] - 2026-08-28

### Added

- `npm run check:manual-version` fails when the operating manual's current-version stamps
  disagree with `package.json` — the same drift that let the manual sit at 5.4.0 through four
  releases with nothing catching it. It checks the rail footer, the masthead release badge, the
  stats block, and the colophon: four locations with no historical reading at all, each anchored
  to markup that exists for exactly one purpose. Wired into the quality gates alongside
  `check:version-bump`, under the same condition — only once a version claim is real (on `main`,
  or once a pull request leaves draft), so a draft branch legitimately holding the last-released
  version never fails it.
- A fifth candidate stamp — the sentence describing what the MCP surface currently offers — is
  deliberately not checked. Nearby prose in the exact same shape ("5.5.0 makes the write budget
  per credential...") is a historical attribution that must never move, and nothing short of
  reading a sentence for meaning reliably tells the two apart. A narrower gate that is always
  right was chosen over a broader one that would eventually cry wolf.

### Breaking changes

None.

## [5.6.3] - 2026-08-28

### Added

- Three multi-agent MCP capability reports — Claude Code, Codex, and Cursor's independent reviews
  of the MCP surface at 5.4.2 — and the consolidating `docs/mcp-capability-plan.md` that governs
  the defects and cards they found, are now tracked at `docs/`.
- Claude Code's and Cursor's own project MCP configuration (`.mcp.json`, `.cursor/mcp.json`) are
  now tracked, so opening this repository in either tool auto-configures its connection to this
  project's own MCP server. Claude Code's dev-server launch config (`.claude/launch.json`) is
  tracked for the same reason.

### Changed

- `.gitignore` now excludes `.claude/scheduled_tasks.lock` (a live runtime lock, not app state),
  `.cursor/mcp.json.portable-backup` (a redundant duplicate of the tracked config), and
  `data/.fuse_hidden*` (interrupted-write artifacts from a FUSE-backed filesystem, not app data).

### Breaking changes

None.

## [5.6.2] - 2026-08-28

### Changed

- The completed Version 4 and Version 5 planning reports (`VERSION_4_FEASIBILITY_REPORT.md`,
  `VERSION_5_CARDS.md`, `VERSION_5_FEASIBILITY_REPORT.md`) move from the repository root to
  `docs/iterations/`, alongside newer planning material already gathered there. Every card those
  reports describe (C31–C48) has already shipped; nothing in the app or its build depends on their
  root-level path.
- `docs/iterations/` also now tracks `VERSION_5B_FEASIBILITY_REPORT.md` (C85-era, baseline #259)
  and `VERSION_5_ADDITIONS_PHASE_PLAN.md` (C56–C71, filed as #183–#198) — the same class of
  already-shipped planning history as the three reports above. The raw `.docx` source behind one
  of them is left untracked; it's a binary export superseded by its own Markdown conversion.

### Breaking changes

None. This is a documentation relocation only.

## [5.6.1] - 2026-08-28

### Fixed

- MCP coordination note, complete, and cancel tools accept optional `clientRequestId` idempotency keys; an exact retry returns the first outcome and writes nothing further.
- Every coordination tool refusal and failure now carries structured error data (`code`, `retryable`, and when relevant `retryAfterMs`, `currentState`, and `requiredAction`) beside the existing plain-language error string.

### Breaking changes

None.

## [5.6.0] - 2026-08-28

### Fixed

- The operating manual is brought current to 5.5.0. It had been written against 5.4.0 and then
  edited in place for 5.4.2 without being committed, so it no longer matched the app.
- Corrected: authentication is gated by the completed production checklist, not by the bind
  address. The manual said a loopback bind is never authenticated, which is wrong for the
  supported shape where `HOST` stays `127.0.0.1` behind Caddy and login is still enforced.
- Corrected: the coordination write budget is enforced per credential and persists across
  requests. The manual described the earlier per-session limiter, which no longer reflects how
  the network transport enforces the budget.

### Added

- The manual now documents `retryAfterMs` on a write-budget refusal, and the guard that reverts a
  pull request marked ready before finalization back to draft.

### Breaking changes

None. This is a documentation-only change.

## [5.5.2] - 2026-08-28

### Fixed

- Operating manual current-version stamps now agree with the application version after the 5.5.1
  release.

### Changed

- Ignore superseded `.docx` sources under `docs/iterations/` in version control.

### Breaking changes

None.

## [5.5.1] - 2026-08-27

### Fixed

- Operator authentication now turns on when the production checklist is complete, including the
  loopback-behind-Caddy shape (`HOST=127.0.0.1`). Leaving loopback is no longer what gates login;
  local `npm run dev` without the checklist stays passwordless.

### Breaking changes

None.

## [5.5.0] - 2026-08-27

### Fixed

- The network MCP coordination write rate limit (10 per rolling minute) now actually persists
  across `POST /api/mcp` requests instead of resetting on every call, closing a gap reproduced live
  against production. The budget is enforced per credential (bearer or session), and no
  `x-agent-label` value can widen it — a nested per-label budget still applies inside that ceiling.
  Refusals report how long to wait before retrying.

### Breaking changes

None.

## [5.4.3] - 2026-08-27

### Fixed

- Marking a draft pull request ready for review before finalization (per `AGENTS.md`) now
  self-heals instead of leaving a red, unexplained check: CI converts the pull request back to
  draft and comments with the finalize checklist, rather than only failing `check:version-bump`
  with no next step spelled out.

### Breaking changes

None. Nothing in the running application changed; this is a contributor workflow change.

## [5.4.2] - 2026-08-27

### Changed

- The cutover runbook now has an explicit **production** column (C115) beside disposable staging
  (C55): SSM secrets, public HTTPS origin / Wix DNS, restore, second-device login, Drive reconnect,
  and declaring the host authoritative. README, USER_MANUAL, hosting, and deploy docs point at that
  checklist. The supported public origin is named in those docs only after the operator completes
  cutover — this release does not invent a live hostname.

### Breaking changes

None.

## [5.4.1] - 2026-08-27

### Security

- The guarantee that a loopback bind exposes no network MCP surface is now pinned by tests. On the
  passwordless loopback default, `POST /api/mcp` is unreachable and no operator bearer can be
  issued — behaviour that was already correct but that nothing verified, so a later change could
  have published an unauthenticated JSON-RPC endpoint on the app's own origin without a gate
  turning red.

### Breaking changes

None.

## [5.4.0] - 2026-08-26

### Added

- Network MCP (C113): streamable HTTP MCP at `/api/mcp` on the same origin as the API, gated by
  operator session or a server-issued bearer bound to that session, CSRF on cookie mutations, and
  the `x-agent-label` header on every call — the same coordination tool surface as local stdio, with
  bearer revocation on logout, password change, and restore.

### Breaking changes

None.

## [5.3.5] - 2026-08-26

### Added

- A cloud cutover rehearsal runbook at `docs/cloud-cutover-rehearsal.md` with the forward migration
  checklist, rollback rehearsal (freeze writes, restore a fresh hosted snapshot), failure decision
  table, and monitoring confirmation aligned with `docs/cloud-hosting.md` §8.
- `npm run cutover:rehearse` orchestrates disposable backup/restore rehearsal and optional
  frozen-write rollback verification; `--plan` prints the operator sequence without touching data.
- End-to-end coverage in `e2e/cloud-cutover-rehearsal.spec.ts` for login, authenticated workspace
  use, Drive mock reconnect, restart persistence, backup, rollback, and post-restore verification.

### Changed

- README, USER_MANUAL, and `docs/cloud-hosting.md` now describe the same supported AWS deployment
  path and distinguish **rehearsal proven on staging** from **production cutover** (operator-owned).

### Breaking changes

None.

## [5.3.4] - 2026-08-26

### Added

- Automated encrypted off-site backup transfer, safe 14-snapshot retention, scheduled restore
  rehearsals, and redacted operational health signals for the AWS host.

### Breaking changes

None.

## [5.3.3] - 2026-08-26

### Added

- Package an AWS EC2 production runtime with same-origin Caddy proxying, persistent SQLite volume
  wiring, deliberate migrations, single-writer enforcement, health checks, and fail-closed startup
  validation.
- Document a staging verification path for restart persistence, readiness, graceful shutdown,
  responsive layouts, and secret-free artifacts.

### Breaking changes

None.

## [5.3.2] - 2026-08-26

### Changed

- Drive OAuth now requests only `drive.file`. Existing folders are granted through Google
  Picker in Settings (stable Drive ids), not by pasting a URL alone.
- Pending OAuth state is stored as independent, expiring, single-use rows bound to the
  operator session that started them, so concurrent devices no longer overwrite each other.
- Disconnect and cutover guidance state clearly that Google Account revocation is separate
  from removing local credentials — required when leaving the old full-Drive grant.

### Breaking changes

- Full `https://www.googleapis.com/auth/drive` is no longer requested. Operators must revoke
  the previous grant in Google Account permissions and reconnect; restoring an old token
  ciphertext is not a scope migration.
- Root-folder selection requires Google Picker (`GOOGLE_API_KEY` and `GOOGLE_APP_ID`) instead
  of pasting a folder URL as the only path.

## [5.3.1] - 2026-08-26

### Added

- Single-operator authentication (C51): Argon2id password, HttpOnly session cookie, CSRF on
  mutations, login rate limits, bootstrap CLI (`npm run auth:bootstrap`), and a fail-closed
  non-loopback bind gate that opens only when the §5.1 checklist is complete. Loopback stays
  passwordless.

### Breaking changes

None.

## [5.3.0] - 2026-08-26

### Changed

- Cloud hosting (C50): chose **AWS** as the production target and settled the runtime contract in
  `docs/cloud-hosting.md` §11 — EC2 + Caddy (loopback `HOST`), `TRUSTED_PROXY_HOPS=1`, EBS
  `DATABASE_PATH`, SSM secret names, S3 backups, health/alerts, cost ceiling, RPO/RTO — and staged
  the inert account prerequisites in §12 / `docs/aws/c50-account-prerequisites.yaml` (IAM role,
  SSM sentinels, backup bucket, SNS, $20 budget; no compute attached). README and the user manual
  point at the decided contract; the app stays loopback-only.

### Breaking changes

None.

## [5.2.2] - 2026-08-25

### Added

- **Multi-agent MCP decision record** ([`docs/multi-agent-mcp-decision.md`](docs/multi-agent-mcp-decision.md))
  chooses local stdio Signal-over-MCP, rejects consuming provider MCP servers, and defers network MCP
  until operator authentication (C51). Follow-up implementation is split into Waves 22–24 without
  reopening the trust model.
- **Agent coordination hub plan** ([`docs/agent-coordination-plan.md`](docs/agent-coordination-plan.md))
  adds handoff-based coordination between IDE agents (C109–C112) and network MCP (C113), with wave
  milestones, time estimates, and GitHub issues #336–#340.

### Breaking changes

None.

## [5.2.1] - 2026-08-25

### Added

- **Publish now** is a separate, irreversible action from scheduled publishing: its own no-write
  preview and confirmation name the provider, accounts, effective content, media, delivery mode,
  and the absence of a scheduled instant. Post Bridge sends `scheduled_at: null` only on this path;
  Buffer stays refused until its immediate-create contract is verified. Production remains
  evidence-gated until the owner-run probe records a dated §14 result.

### Breaking changes

None.

## [5.2.0] - 2026-08-25

### Added

- After **Show preview**, public image and video addresses stay as labelled text until you choose
  **Show public media previews**. The panel says that loading a remote preview shares your IP with
  that host, and **Show text only** returns to addresses alone. Drive files, PDFs, unknown kinds,
  and signed or expiring addresses never embed; failed loads stay isolated; at most eight public
  items load in one panel at a constrained size. The browser loads those URLs directly — the server
  still fetches, proxies, and stores no preview bytes.

### Breaking changes

None.

## [5.1.2] - 2026-08-25

### Fixed

- Live Projects now lists only clients with projects matching the selected visibility. Stale
  client filters resolve to All clients instead of retaining a hidden selection, while Archived
  and All views continue to expose their appropriate choices.

### Breaking changes

None.

## [5.1.1] - 2026-08-25

### Added

- Project-filtered Status views now show their route back through Projects and the named live
  project while retaining the current Status filters. Missing, stale, archived, or merged project
  contexts keep the ordinary top-level Status breadcrumb without exposing an unrelated name.

### Breaking changes

None.

## [5.1.0] - 2026-08-25

### Added

- Signal planner cards now show **planning status** and **delivery status** as two separately named
  indicators. Delivery is derived from stored publication and target rows in one bounded local
  batch when the planner opens — no provider call, and no request per card. Cards distinguish not
  submitted, in progress, delivered, partly delivered, not delivered, unconfirmed, and finish by
  hand, with text and iconography rather than colour alone. Partial and unconfirmed answers stay
  visible instead of collapsing into scheduled or failed. The calendar remains read-only, and
  provider results still never write a post's planning status.

### Breaking changes

None.

## [5.0.1] - 2026-08-25

### Fixed

- The server no longer refuses to start once a Buffer account has been used as an explicit
  publish target or given an account-level variant. `backfillProviderAccounts` was treating any
  referenced numeric id as needing a legacy Post Bridge identity, with no exception for a modern
  account (Buffer, or a Post Bridge account resolved with a non-numeric reference) already sitting
  there — the designed, expected shape of a shared provider-neutral surrogate id space, not a
  conflict. Only a genuinely inconsistent legacy row is refused now.

### Breaking changes

None.

## [5.0.0] - 2026-08-25

Version 5.0 turns Signal into a fuller planning and publishing workspace. It brings provider-aware
publishing, richer delivery oversight, campaign figures, safer imports, more useful calendar and
Status views, and a collection of workflow and accessibility improvements into one release —
closing out every change fragment recorded since 4.0.0 (C40 onward) in one consolidated entry.

### Publish through the right provider

- Signal can route publishing accounts explicitly instead of assuming every account belongs to one
  provider. Existing Post Bridge history remains intact, while TikTok and YouTube can use Buffer
  without automatic fallback, dual submission, or first-matching account behavior.
- Publishing previews identify the provider account selected for each channel and explain whether
  the target is ready, blocked, or unavailable.
- Buffer account discovery is read-only, server-side, and limited to explicitly mapped TikTok and
  YouTube channels.
- Buffer and Post Bridge identities stay separate all the way through planning, delivery,
  inventory, and reconciliation.
- Media and platform checks are specific to the chosen provider and post shape. Unsupported
  combinations are refused before confirmation.
- A confirmed Buffer submission records each target's own remote post identity and reports
  complete, partial, failed, or unconfirmed outcomes without silently retrying an ambiguous write.
- Threads joins Signal's supported channels, wired to Post Bridge's existing capability.
- What the publishing integration deliberately does not build is recorded, with the reason and the
  concrete thing that would reopen each item.

### Keep published work under control

- Compare a submitted post with what its provider currently holds.
- Confirm separate actions to update content, update the schedule, cancel a scheduled provider
  post, or restore from Signal and resubmit.
- See provider inventory, including posts the provider holds that Signal did not create, without
  adopting or modifying them.
- Review **What needs attention** for failed, partial, unconfirmed, overdue, manually finished,
  stale, or under-covered deliveries. Acknowledging an alert never changes the underlying post.

### Understand performance in context

- **Figures** shows provider-reported views, likes, comments, and shares per delivery, plus daily
  gains where the provider supplies them.
- Signal campaigns group posts with reusable labels and aggregate the provider's own delivery
  figures.
- Campaign filters and date ranges remain bookmarkable, and **No campaign** remains visible rather
  than hiding uncategorized work.
- Refreshes are always initiated by a person. A failed refresh preserves the last complete
  known-good snapshot.

### Plan and navigate more easily

- Calendar and Signal now offer linkable Today, Week, and Month views.
- Project tasks can be reordered with drag-and-drop or an accessible position control, and the
  same order appears on the Status board.
- Status filters support multiple clients, projects, priorities, task types, and focus values,
  with selections preserved in the URL.
- Projects open on live work by recent activity and preserve filter and sort choices in browser
  history.
- Project status, Signal channels, notes, categories, and responsive Settings layouts are clearer
  and easier to scan.
- Task cards show their internal working notes separately from the client-facing description,
  clamped so a long note cannot take over the card.
- Signal editors include reusable channel presets while keeping every final channel choice
  editable.

### Import and organize with safer identities

- Signal's workbook format supports a preview-first, confirmed import of campaign content into the
  local schedule.
- A post's import identity survives edits to its copy, allowing a later import to update the
  intended post instead of creating a duplicate.
- Drive media references are resolved as metadata during preview and written with the post only
  after confirmation; preview does not read file bytes.
- Client imports can match a durable external identity instead of relying on a changeable name.
- Client merges can choose the surviving value field by field while preserving projects, aliases,
  Drive boundaries, and audit-safe confirmation.
- What Signal import deliberately leaves unbuilt is recorded, with why and the concrete thing that
  would reopen each item.

### Fixes and refinements

- The first **Show preview** action behaves consistently instead of requiring a second attempt.
- Publishing account controls remain aligned with the account names and state text they label.
- **Confirm and submit** preserves provider-specific failure and ambiguous-result handling while
  allowing valid confirmed submissions to complete.
- Signal warns about full URLs, `www.` addresses, and bare domains that X removes from post text.
- Google Drive share links are refused as public media URLs instead of being accepted as though
  they were direct media.
- Failed deliveries are no longer described as awaiting figures.
- Scheduling no longer rebuilds timezone rules for every candidate instant.
- Several layout, spacing, contrast, keyboard-focus, and production-startup defects have been
  corrected.

### Safety and privacy

- Publishing remains preview-first and explicitly confirmed.
- A failed provider never falls through to another provider.
- Ambiguous writes are not retried automatically; Signal records what is known and asks for
  reconciliation.
- Provider credentials remain server-only, and automated tests use mocked providers.
- Signal stores references and metadata, not media files. Drive viewer links are never treated as
  direct media, and preview does not fetch private Drive bytes.
- Analytics, inventory, calendar, and provider-comparison paths remain read-only.

### Configuration notes

- Post Bridge publishing continues to use `POST_BRIDGE_API_KEY` and the configured publishing
  timezone.
- Buffer uses server-only `BUFFER_API_KEY`. `BUFFER_ORGANIZATION_ID` is required only when the
  connected Buffer account exposes more than one organization.
- Buffer is an explicit route for supported accounts, not a fallback for Post Bridge.

### Breaking changes

The Signal API now represents campaigns as a list. Responses from Signal post, queue, and calendar
routes return `campaigns: { id, name }[]` instead of one `campaign` string, and Signal write routes
accept an array of campaign names. The application migrates existing campaign values automatically
without deleting the legacy stored column. Only private scripts or bookmarklets that consume the
old API field need updating.

## [4.8.6] - 2026-08-25

### Fixed

- **Confirm and submit** no longer appears ready for a Buffer plan while production Buffer writes
  stay evidence-gated. The same fail-closed reason is shown on the preview, so Confirm stays
  disabled until writes are enabled, and a Post Bridge plan still confirms when Buffer writes are
  closed.

### Added

- **Drive override for Buffer media.** Buffer refused any Drive-sourced media outright, because a
  Drive share link is an HTML viewer page even when "anyone with the link" makes the file public —
  Buffer's fetcher can never use it as-is. A channel tab now offers an explicit, per-send override
  that converts the link to Drive's direct-download address instead of refusing, with a warning
  that the conversion can fail silently at publish time: Drive interstitials larger files with a
  virus-scan page instead of the bytes, unpredictably, and Buffer fetches hours or days after the
  post is scheduled. The override is not persisted — it is threaded into the plan hash so toggling
  it invalidates a stale confirmation, and every send has to accept the risk again.

### Breaking changes

None.

## [4.8.5] - 2026-08-24

### Changed

- Update the CodeQL GitHub Actions to 4.37.8.

### Breaking changes

- None.

## [4.8.4] - 2026-08-24

### Changed

- Update the Google APIs Node.js client to 176.0.0.

### Breaking changes

- None.

## [4.8.3] - 2026-08-24

### Changed

- Update the development toolchain dependencies, including Vite, Vitest, ESLint, and the React Vite plugin.

### Breaking changes

- None.

## [4.8.2] - 2026-08-24

### Changed

- Update the production Lucide icon dependency to 1.33.0.

### Breaking changes

- None.

## [4.8.1] - 2026-08-23

### Added

- Provider-specific publish capabilities for Buffer by platform and scheduling type, separate from the Post Bridge table.
- Buffer media rules: Drive references refuse before confirmation; notification scheduling sends no media from this app; automatic TikTok may carry a direct public HTTPS URL where C83 verified create.
- Composer hint before choosing a Buffer account explaining TikTok and YouTube media limits.
- Preview shows the exact Buffer payload (`bufferWire`), delivery mode, refusals, and warnings without contacting Buffer or fetching media.

### Changed

- Mixed Post Bridge and Buffer targets in one submission refuse rather than splitting implicitly.

### Breaking changes

- None.

## [4.8.0] - 2026-08-23

### Changed

- Document the explicit Buffer route for TikTok and YouTube, and add an inert-by-default owner-run
  contract probe with guarded cleanup.

### Breaking changes

- None.

## [4.7.5] - 2026-08-23

### Fixed

- The finalization gate now actually runs. Marking a pull request ready for review triggers the
  version check, which had been unreachable: the workflow listened for pushes and openings but not
  for the moment a draft stops being a draft, so the check that only applies to a ready pull request
  was never reached in that state. A card marked ready without its version bump now fails instead of
  merging quietly.

### Changed

- Marking a pull request ready re-runs only the fast checks — audit, typecheck, lint, formatting, and
  the version rule. The test, coverage, build, and browser suites are skipped for that event, because
  it changes no file and the tree was already tested on the last push. No paid Windows run is spent
  re-proving a commit that has not moved.

### Breaking changes

- None.

## [4.7.4] - 2026-08-23

### Fixed

- Settings layout browser tests now state both Google Drive credential states explicitly, so a
  developer's local Google credentials cannot change their result.

### Breaking changes

- None.

## [4.7.3] - 2026-08-23

### Fixed

- **A change you make no longer disappears when the page finishes loading.** Two panels threw away
  what you had just done if a background request happened to answer a moment later. In **Settings**,
  pressing **Reset to defaults** could silently snap back to the palette you were replacing — and on
  the other side of a save, the sidebar could repaint itself in the old colours *after* the app had
  already told you the branding was saved. In the publishing preview, ticking an account could
  quietly untick itself while the preview settled. In both places your edit now stands, and the page
  only takes the server's version again once you have saved.

### Changed

- Browser tests wait for the page's web fonts to finish loading before clicking or measuring
  anything. The studio's two typefaces are fetched over the network and swapped in when they
  arrive, which re-lays out the page underneath a test that had already been told it was ready —
  three separate intermittent failures, all of them timing rather than a fault in the app.

### Breaking changes

- None.

## [4.7.2] - 2026-08-22

### Changed

- The quality gates run once per commit instead of twice. A commit pushed to a card branch with an
  open pull request used to trigger the whole gate on the push and again on the pull request,
  testing the same tree twice; the push trigger is now limited to `main`. What is checked is
  unchanged — every pull request still gates the merge result on Linux and Windows, and every merge
  to `main` still gates itself — and a superseded commit is now cancelled by its successor without a
  second trigger racing it.

### Breaking changes

- None. Nothing in the running application changed; this is a contributor workflow change. One
  consequence is worth knowing: a branch pushed before its pull request exists no longer runs a
  gate, so open the draft pull request with the first push, as `AGENTS.md` already asks.

## [4.7.1] - 2026-08-22

### Notes

- **Nothing in the application changed here.** This corrects what the publisher's research notes
  claim about eight open questions, and names the constraint behind them.
- **The publisher will not hold every account at once.** TikTok and YouTube cannot be connected at
  the same time as the five accounts this studio posts from — connecting them on 22 August dropped
  Facebook, Instagram, LinkedIn, Threads, and Bluesky from the list. So TikTok and YouTube post
  through Buffer, and that is a standing arrangement rather than a passing one. The notes now say
  so, with the day's account readings as the evidence.
- **Three of the eight questions cannot be answered from here at all.** They need TikTok or YouTube
  connected to the publisher that measures them, and the cap will not release the slot. Running the
  owner-only test command again would answer none of them, whatever arguments it were given. The
  notes now say that plainly, and say what the trade would cost: those three answers in exchange for
  the five accounts the studio actually posts from, which is no trade at all.
- **The other five were recorded as unanswerable and are not.** An Instagram account *is* connected,
  and Instagram is one of the platforms the publisher measures, so those five are ordinary pending
  work — waiting on a post that goes out and gets counted, not on a connection. The earlier draft of
  this correction swept all eight together; the notes now separate them and say what each half is
  waiting for.
- **Figures, media roles, and disclosure toggles are the work this touches.** The cards depending on
  those answers now each say which half they are in, so a card that can proceed is not held back and
  a card that cannot is not planned around a test run that would not help.
- **The match-quality work already shipped is unaffected**, because it was deliberately built not to
  depend on the answer.

### Breaking changes

None.

## [4.7.0] - 2026-08-22

### Added

- **Figures now say how the provider matched them.** Where Post Bridge tells this app how confident
  it is that an analytics record is about a particular piece of content on the platform, the Figures
  panel shows it below the counts as **Provider match**, beside the platform's own **Platform post**
  identifier. Both are stored with the figures, so they are there the next time the post is opened
  without asking the provider anything.
- **It is provenance, not a caveat on the numbers.** The panel prints one sentence beside the match
  saying that match quality does not qualify or discount the counts — those are the platform's own.
  The word "confidence" appears nowhere near a figure.
- **A value the app has no words for stays the provider's.** A match the app recognises reads
  *Provider match: Exact*; anything else reads *Provider value:* followed by the provider's own
  word, with its own icon. An unfamiliar value can never appear as **Exact**.
- **A delivery the provider said nothing about shows nothing.** No default, no blank line, and no
  placeholder — an absent claim is left absent. Figures stored before this release are unchanged and
  simply carry no match line.

### Changed

- The platform identifier is shown as text and is never turned into a link. The provider's own
  **Open it on …** address is still the one link on the row.
- A match value that arrives in a shape this app will not store is dropped rather than reshaped, the
  four counts are still saved, and the reason is recorded on the synchronisation's activity-log row.

### Breaking changes

None. The two new columns are nullable and added additively, so existing figures read exactly as
they did.

## [4.6.1] - 2026-08-22

### Added

- **Two accounts about to receive the same words now get a remark before you send.** Where two
  pages on one platform are given captions that match once capitalization, spacing, punctuation, and
  emoji are set aside, and the same pictures, the publishing preview says so, names the two pages,
  and asks whether it was deliberate. Nothing is blocked and **Confirm and submit** stays live —
  sometimes two audiences that barely overlap should hear the same thing, and only you know that.
  Until now anything short of a byte-for-byte match passed without comment, so a caption changed by
  one full stop read as two different posts.
- There is deliberately no similarity score behind it. Two captions either say the same words or
  they do not; "different enough" is a judgement about who reads both pages, and the app has no
  honest way to put a number on it.

### Changed

- **The refusal for identical content no longer says the publisher's guidance forbids it.** It
  says this app will not do it, which is the truth. The refusal itself is unchanged: two pages on
  one platform given exactly the same caption and pictures are still stopped before anything is
  sent, still named individually, and still offered the same two fixes — write each one its own
  content, or send to one of them.

### Notes

- Why the wording changed: the 4.6.0 note said the publisher's "own guidance restricts it". That
  restriction was never anywhere to be read. It came from how these platforms are known to behave,
  which is a good reason to refuse and a bad thing to attribute to somebody else. The rule stays
  because posting the same thing to two of your own pages is a real risk to your accounts; the
  claim that a vendor said so is gone. `docs/post-bridge-api-surface.md` §14 carries the full
  correction, and the publisher was re-checked as accepting duplicates without a word of complaint.
- Pictures and words are still judged together, in both the refusal and the new remark. Two pages
  given the same caption with different pictures are genuinely different posts and neither stops
  nor warns.
- Facebook is still the only platform that sends a caption written for one account to that account
  alone, because it is still the only one the live check could ask about. A second LinkedIn page is
  now available to ask with, and §14 records what would have to be run.

### Breaking changes

None. A post nobody has chosen accounts for is unaffected in every respect, and a post that already
sends two accounts distinct content sees no new refusal — only, where the two are very close, a
remark it can be sent straight past.

## [4.6.0] - 2026-08-21

### Added

- **One post can now go to two accounts on the same platform, each with its own wording.** Open the
  publishing preview and every channel shows the accounts connected for it, with a box beside each
  one. Tick the accounts this post should reach, press **Save accounts**, and the preview reloads
  showing what each of them would receive. Until now a channel resolved to exactly one account and
  refused if it found none or several, which is still what happens when you tick nothing.
- **Each chosen account gets its own verdict.** The preview lists them one by one — the caption that
  account would receive, and any reason it cannot be sent to — instead of one sentence about the
  platform. Two accounts can fail for two different reasons, and being told "Facebook is blocked"
  does not tell you which page to go and fix.
- **A caption written for one account is now actually sent to that account**, on Facebook. Every
  other platform still sends one set of content per platform, because that is the only place the
  publisher's behaviour has been verified — not a guess about the others.
- **An account can be given its own images**, as long as they are Drive files and the whole post
  uses Drive files. Each account's files are sent fresh with the post.

### Changed

- **Sending the same words to two accounts on one platform is refused before anything goes out.**
  The publisher itself will accept it without complaint — that was tested against the live API — but
  its own guidance restricts it, and the account that would pay for the difference is yours. The
  refusal names the two pages that clashed and offers the two real fixes: write each one its own
  content, or send to one of them. It will not suggest renaming a file or nudging some punctuation
  to slip past a check, because that changes nothing about what the two audiences actually see.
- **A page you tick is a page you meant.** Choosing accounts explicitly replaces the older rule that
  picked `G.Holmes Designs` on Facebook and refused anything ambiguous, so a page that rule would
  never have chosen is now reachable by naming it. A post where you tick nothing behaves exactly as
  it always has.
- **A channel with one unusable account sends to none of them.** If a page you chose has been
  disconnected since, the whole channel stops and says which page — rather than quietly going out to
  the ones that still work.
- **Choosing accounts, or editing what one of them receives, makes an open confirmation stale.** The
  preview has to be taken again before you can send, the same way editing a caption already worked.

### Notes

- **Only Facebook carries per-account content**, because Facebook was the only platform with two
  accounts connected when the publisher's API was tested. It is not a statement that other platforms
  cannot; it is that nobody has been able to ask them yet. Connect a second account somewhere else
  and the question can be put again.
- Titles, first comments, post shapes, and cover images stay per platform even on Facebook. Setting
  one against a single account now says plainly that its value reaches every account on that
  platform.
- An account given a public web address for its own images is refused rather than quietly falling
  back to the post's images. Per-account images work only with Drive files.
- Records of past sends written before this release do not say what each account received, and are
  left saying nothing rather than being read as "nothing was tailored" — the two are different, and
  only one of them can honestly be compared against what you have now.

### Breaking changes

None. A post where you choose no accounts plans, previews, and sends exactly as it did before,
including the confirmation fingerprint it is checked against.

## [4.5.5] - 2026-08-21

### Notes

- **Nothing in the application changed here.** This records a second run of the owner-only command
  that asks the publisher's API what it really does, and what that run saw.
- **The question that has been blocking per-account wording is now answered.** The first run, on 20
  August, could not ask it: only one account was connected on any platform, so there was no pair to
  test with. This run named two Facebook pages and asked properly. The publisher does accept a
  separate caption for each of two accounts on the same platform in a single scheduled post, and
  those captions survive being read back and edited.
- **That does not mean the feature exists yet.** Sending different wording to two accounts on one
  platform is still not something this app offers; what changed is that it is now known to be
  possible, on Facebook, so the work can be built rather than guessed at. Every other platform is
  unaffected, because no other platform has two accounts connected to test with.
- **One caution is recorded alongside the result.** The publisher's API raised no objection to two
  materially different captions going to two pages at once — but the publisher's own support
  material restricts that, and an API that accepts a request is not a platform that permits the
  post. The refusal will live in this app rather than being left to the publisher to enforce.
- The run left nothing behind: three scheduled posts and three uploaded files were created and all
  six deleted again, with a full inventory read afterwards confirming none remained. Nothing was
  published to either page.
- One earlier finding is now known to disagree between the two runs — how the publisher's post list
  filters by status — and it is written down as unsettled rather than quietly resolved in favour of
  the newer run, because the work that depends on it has not started.

### Breaking changes

None. No screen, stored record, publishing behaviour, or published post is affected.

## [4.5.4] - 2026-08-21

### Notes

- **Nothing in the application changed here.** Sending one post to two accounts on the same platform,
  each with its own wording, is still not something this app offers — and this card is the written
  reason rather than the change. The work was conditional from the day it was planned: it could only
  be built if the owner-run probe of the publisher's API first established that the publisher really
  does store a separate caption per account, and on what terms it allows two accounts on one platform
  to post at once.
- **The probe never got to ask.** When it ran on 20 August it had only one account named on any
  platform, so there was no same-platform pair to test with, and it recorded the four questions as
  unanswered rather than guessing. An unanswered question is not a "no": the publisher did not refuse
  anything. It also is not a "yes", which is why nothing was built on it.
- **So the existing behaviour stands, unchanged and for the same reason as before.** Each channel
  still resolves to exactly one account and refuses if it finds none or several; content is still
  tailored per platform; and tailoring written against a single account is still sent as that
  platform's content, with the preview saying so on the target it applies to.
- What would change the answer is a second approved account on one platform and another run of the
  probe. Until that happens the card stays open and blocked rather than being closed — the
  distinction between "we asked and were told no" and "we have not been able to ask yet" is worth
  keeping, because only one of them is settled.

### Breaking changes

None. No screen, stored record, publishing behaviour, or published post is affected.

## [4.5.3] - 2026-08-21

### Notes

- **Nothing in the application changed in this release.** The notes for 4.5.2 were incomplete: two
  cards had been merged without their entries being written, so the release that first carried
  publishing straight from Drive, and the owner-run command that probes the publisher's API,
  described neither. Both are now recorded under 4.5.2, which is the release they actually shipped
  in — rather than being given release numbers of their own that were never issued.

### Breaking changes

None.

## [4.5.2] - 2026-08-21

### Added

- **A Drive file you attach to a post is now actually published.** Until this release a Drive
  reference could be recorded and previewed but never sent; confirming a submit now streams that
  exact file straight from Drive to the publisher, and the same happens when you update or resubmit
  one. The file is re-checked against the version you approved immediately before it goes, so a file
  whose contents changed since the preview stops the send rather than going out unnoticed. Nothing is
  copied, cached, or kept here, and the publisher's own copy is temporary and made fresh every time.
- Each send now records which Drive file it used and the temporary publisher references it created,
  so a later comparison against the publisher reads what was actually sent rather than re-deriving it
  from a post that has since been edited.
- **A send that cannot be completed cleanly is refused rather than half-made**, and says which case
  it hit: media that mixes Drive files with public addresses, a file that changed after the preview,
  one past the size or length the publisher accepts, a transfer that redirected, timed out, or
  stopped part-way. Where something did land before the stop, the count of what landed is reported
  instead of being left for you to find.
- **A cover image and a thumbnail can now be a file in the connected Drive rather than a pasted
  address.** Each one is stored per platform — and per account where you tailor one — with the file's
  name, type, size, and version, the same evidence a post's own media has carried since the last
  wave. Pick one from a Drive link or type a public address; **Recheck** asks Drive again on purpose,
  and a file whose contents changed since you approved a send makes the open confirmation stale
  rather than going out quietly.
- The publishing preview now names each target's cover or thumbnail, and says plainly whether the
  publisher will carry it.
- **An owner-run command that establishes what the publisher's API actually does, before anything is
  built on it.** `npm run probe:post-bridge` asks the seven questions the media and analytics work
  depends on — whether a post can carry a different caption per account, what the upload flow really
  requires, whether a YouTube thumbnail or an Instagram cover is accepted, how the post list pages,
  what an analytics window means, and whether the disclosure fields stick — and writes down what it
  saw.
- Because it is a write against real connected accounts, it refuses to run without every one of: the
  API key in the environment rather than on the command line, `--yes`, an explicit statement that the
  accounts are disposable or approved, a send time at least 48 hours away, a label nothing in the
  publisher is already using, every account named by its own id, and the label typed back at a
  prompt. There is no default account and nothing is chosen for you. Run without `--live` it contacts
  nothing at all and just prints what it would do.
- Everything it creates is deleted when it finishes, including if it stops early, and then it re-reads
  the whole list of scheduled posts to prove they are gone rather than assuming it. Anything the
  publisher will not let it delete is listed by id with what to do about it.
- It uploads three committed files and nothing else — two flat-colour images and a one-line PDF, all
  small enough to read in a diff — or a disposable video you point it at. It never touches a campaign
  asset, and it records each file's fingerprint rather than its contents.

### Changed

- **The publisher's own cover and thumbnail fields are still not used, and now the app says exactly
  why.** The live probe could not establish that Post Bridge accepts either one, and its current
  support material says custom external YouTube thumbnails are unavailable — so nothing is sent for
  either role. You can still choose one where the publisher names the field at all (an Instagram
  cover, a YouTube thumbnail): it is stored and version-checked, and every place it appears says it
  is held rather than delivered. It will go out when the behaviour has actually been verified, with
  no second setup on your part.
- A cover or a thumbnail is refused rather than warned about when the publisher would reject it
  outright: it has to be a still image, and at most 8 MB.
- A **LinkedIn PDF publishes as a document post with its title**, end to end — the one media
  behaviour the live probe did verify. This is the ordinary Drive media path plus the title the
  editor already collected; nothing new to fill in.
- The research note `docs/post-bridge-api-surface.md` now records the first owner-run live session:
  29 bounded requests, three posts and three provider assets created and deleted, an independent
  inventory proving the posts absent, and no leftovers. Its dated matrix separates the upload,
  listing, PDF, and Facebook behavior the provider verified from the lifecycle, platform, and
  analytics questions that remain unresolved.

### Fixed

- A media address that is not an address at all is refused with a reason instead of failing as a
  server error.

### Notes

- Covers and thumbnails you had saved as plain addresses are carried over automatically the first
  time the app starts, and the old columns they lived in are left empty for good, so there is one
  place a cover lives rather than two.
- TikTok's and Pinterest's cover fields are untouched; they belong to platforms whose other settings
  are not built yet.
- The probe command changes nothing about how the app publishes. It adds a command you run yourself
  and a document section; no publishing rule, capability, or limit moved because of it, and none will
  until the probe actually establishes something.
- A still-unverified claim still leaves the work that depends on it blocked. The live evidence unlocks
  only the behaviors it actually observed; it does not turn a successful cleanup into proof of
  24-hour expiry, invent analytics rows, or infer behavior for accounts and media not supplied.

### Breaking changes

None.

## [4.5.1] - 2026-08-20

### Added

- A Signal post's media can now be a **file in your connected Drive**, not only a public address.
  Open a post, paste a Drive share link under **Add a Drive file by link**, and the file is checked
  straight away: the composer shows its name, type, size, and when it was last checked, and links
  out to Drive for anything else. Nothing is uploaded, downloaded, or copied — the app records what
  the file is, not the file.
- **Recheck Drive file** confirms a reference against Drive again whenever you want to know it is
  still what you planned. It records what came back and moves the post, so a publish preview taken
  before the change stops matching and has to be looked at again. A recheck that fails leaves the
  reference and its last known details exactly where they are and says why underneath them — it
  never removes or silently rewrites your media.

### Changed

- A Drive video, image, or PDF is now recognised for what it is when a post is previewed, because
  the type comes from what Drive reported rather than from a share link that carries no file
  extension. Preview still contacts nothing: no Drive call, no provider call, no bytes.
- A Drive link that cannot be used says exactly why rather than failing vaguely — a folder, a
  shortcut that does not lead to one file, a Google Doc or Sheet with nothing to publish, a type the
  publisher will not take, a file with no size, or one over the size this app will bind to. A link
  from anywhere other than Drive is refused before anything is looked up.
- Editing a post no longer risks disturbing its Drive references: an ordinary save keeps each one
  exactly as it was last checked, and only a recheck replaces it.
- Fixed alongside: a partial edit sent to the API — one naming only the text, say — no longer
  cleared the fields it did not mention. Channels, media, campaigns, and the scheduled date now stay
  as they were, which is what a partial edit always claimed to do.

### Breaking changes

None. Every existing media reference is a public address and stays one, with nothing to change and
nothing to re-enter.

## [4.5.0] - 2026-08-20

### Changed

- **The rule about media has been narrowed, and nothing in the app behaves differently yet.** The
  older claim — Command Center never uploads, downloads, or proxies media — has been replaced
  everywhere it appeared with the claim that is actually being kept: **this app stores no media
  files, serves no media bytes, and holds no media bytes at rest.** Referencing, storing, and
  serving are still refused.
- One narrow exception has been decided and is **not built**: when you confirm a submit, the server
  may stream a single media file you selected from Drive straight to the publisher, keeping no copy
  and writing nothing back to Drive. Until that work lands there is no path in this app that moves
  a media file at all.
- **Files has not changed and is not part of that exception.** Drive browsing stays read-only and
  scoped to a project's own folders, with no upload, download, move, rename, or delete — exactly as
  before.
- The Signal composer's media hint now reads "Signal stores the references, not the files", and the
  user manual says the file is never copied here rather than promising it will never be read.
  Previewing a post still contacts nothing: the preview has never fetched a media file on the
  server and that does not change.

### Added

- Two documents behind the publishing work now live in the repository:
  `docs/post-bridge-api-surface.md`, a dated research note recording what the provider's API
  actually offers, and `docs/post-bridge-integrations-plan.md`, the reviewed sequencing for what to
  do about it. `docs/publishing-integration.md` links both and remains the record that decides how
  publishing behaves.
- The decision record now states plainly that a publisher-side media id is temporary — recreated
  every time a post is submitted, updated, or resubmitted, never a lasting reference — and that the
  vendor's expiry timing is documented but has not been verified against the live service.
- Every other capability the research note found is recorded as unverified, so the publishing
  capability table keeps refusing what it refuses today until each one is checked in turn.

### Breaking changes

None. No feature, screen, endpoint, stored value, or publishing capability changed in this release.

## [4.4.0] - 2026-08-18

### Added

- The Signal editor now shows **Delivery** beside the planning status, with one row for every
  account a post was sent to. Each row says how that delivery gets there — automatic publishing, a
  provider draft, a finish you have to do in the platform's own app, or nothing at all because no
  provider reaches that channel — and how far it actually got, in words rather than stored codes.
  When two accounts go out and one of them fails, both say so and the failure names its reason
  beside the account it belongs to.
- A delivery that needs you to finish it somewhere else now says which application to open and what
  is waiting in it, and **Mark … finished** records that you did. That records the delivery only:
  it never touches the post's own status.
- Blog now appears in Delivery instead of being left out, saying plainly that nothing was sent and
  pointing at **Mark published**, which is still the way to record that you posted it yourself.

### Changed

- The editor's **Status** field is now labelled **Planning status**. The three values are unchanged
  and it is still yours alone: nothing the provider reports has ever written it, and now the page
  says so.
- Delivery is checked with the provider on its own once a post's scheduled time has passed, waiting
  longer between each check and stopping after six rather than asking for ever. The section shows
  when it last checked and when it will next, and **Refresh delivery** still asks immediately —
  including after the automatic checks have stopped.

### Breaking changes

None. Existing publication records keep their delivery route recorded as automatic publishing,
which is what every connected platform does today, and no post's status changes.

## [4.3.2] - 2026-08-18

### Added

- Signal post editors now offer **Duplicate to unscheduled queue**. The copy keeps the original
  content, media, campaign, channels, format, CTA, and posting time, and lands in the queue as a
  new draft with no date. Publication and delivery history stay on the original.
- **Suggest next open slot** reads the Signal schedule and proposes the next date at that post's
  time that no other post already occupies. The suggestion is shown until you confirm it; occupancy
  is checked again at that moment, and a taken cell is refused rather than double-booked.

### Breaking changes

None.

## [4.3.1] - 2026-08-18

### Added

- **One post can now read differently on every channel.** Signal's editor has a **Per-platform
  content** section with a panel for each platform the post's channels reach. A platform starts from
  the post and keeps only what you change: a short caption for X with the link as a first comment, a
  longer one for LinkedIn, a real title for YouTube instead of the caption standing in for it. An
  account override can sit over a platform's, edited from that account's own preview tab. Clearing a
  field restores the post's own content rather than sending nothing.
- **You are offered only the fields the provider will actually carry.** X has a first comment,
  YouTube has a title, Instagram and Facebook have a story placement, and no platform offers a chosen
  cover image or thumbnail because none accepts one. The same rule that hides a control refuses it if
  it arrives another way, so the form and the API never disagree about what is possible.
- **Per-platform media selection**, chosen from the media the post already carries and in the post's
  order. Choosing none is allowed: that is a platform that receives the text alone.
- **A synthetic-media disclosure** you can turn on per platform. No platform gives this provider a
  disclosure field, so the disclosure is written into the caption — and the character count and the
  caption limit are both measured against the caption you will actually send, so a disclosure that
  pushes X past 280 characters is refused before the send rather than after.
- **A preview that shows each target separately, and only when you ask for it.** **Show preview** is
  the only thing that loads anything from the internet or contacts the provider. It opens with every
  channel's verdict in one list, then one tab per target account: the exact text that account
  receives, a note beside any value an override decided, the title and first comment, the media in
  that target's order, the post's date and time in the configured zone beside the instant the
  provider is given, whether the provider sends it or hands it to the platform's app to finish, and
  that target's own warnings and refusals.
- Preview media is shown small, because a preview is for checking the order and the crop. **A video
  never starts on its own** — it takes a second, deliberate press and then arrives with ordinary
  controls. Media that cannot be shown says so and still offers its address, rather than leaving a
  gap.

### Changed

- Two limits the provider imposes are now stated as refusals rather than discovered afterwards. It
  sends one set of media per submission, so channels given different media are refused and named;
  and it carries one set of content per platform, so an account override is delivered as its
  platform's content, which the preview says on the target it applies to.
- A caption limit, a media count, and a post shape are now checked against what a platform will
  actually receive rather than against the post, so an override that breaks a limit is caught in the
  preview.
- Media selected for a platform that the post no longer carries is left out and reported, never
  silently sent.
- Previewing is held back until per-platform content is saved, the same way it already waited for the
  post itself. **Preview publishing** is now called **Show preview**.
- Editing a platform's content between previewing and confirming refuses the confirmation, exactly as
  editing the post already did.
- The publishing preview renders media in your browser, so production responses now allow media from
  an `https:` host — the same allowance a sidebar logo already had for images. Nothing is fetched by
  the server: Command Center still never uploads, downloads, or proxies a media file, and responses
  carry `Referrer-Policy: no-referrer` so a media host is never told which page asked for it.

### Breaking changes

None. A post with no per-platform content is planned, previewed, and submitted exactly as before.

## [4.3.0] - 2026-08-16

### Added

- **Merge one client into another.** When the same client ended up in the list twice, **Merge
  client** on the duplicate's page moves every one of its projects — with their tasks,
  checklists, dependencies, categories, ordering, dates, and Drive links unchanged — to the
  client you are keeping, in one all-or-nothing step. A summary names both clients and lists
  every project that will move, including archived and completed ones, before anything is
  written; if that summary goes out of date while it is on screen, the merge is refused and the
  current one is shown to confirm again.
- The duplicate is archived and records where its work went, rather than being deleted. Its own
  contact details and notes stay readable on it and are never combined with the client you kept,
  whose details win. Its client page links to the survivor, and its card in the Clients list
  shows a merged badge in place of the Unarchive button.
- A merged client's name becomes an alias: a later campaign playbook naming it attaches to the
  client its work went to, instead of recreating projects beneath the archived duplicate. A
  client of that name that was never merged still wins, and the import preview names which rule
  matched.

### Changed

- Google Drive is untouched by a merge — no folder is moved, renamed, created, or deleted, so
  every project's files still open where they always did and the duplicate's own client folder
  stays in Drive. A later **Sync to Folder** will create a folder for a project that never had
  one under the client you kept.
- A merged client can no longer be unarchived, chosen as the destination of another merge, or
  handed a project back by editing one — any of those would quietly undo the merge. Editing a
  project's client is now held to the same rule as creating one: the client has to be active.
- There is no undo. Recover from a database backup if a merge was a mistake.

### Breaking changes

- None.

## [4.2.2] - 2026-08-14

### Added

- Add an explicit preview-and-confirm Post Bridge publishing flow for scheduled Signal posts, with configured-timezone conversion, account and media preflight, durable per-target delivery records, and safe handling of ambiguous submissions.

### Breaking changes

- None.

## [4.2.1] - 2026-08-13

### Added

- Signal posts can now keep, reorder, and display ordered public media URL references without
  uploading, downloading, or storing the files themselves.

### Breaking changes

- None.

## [4.2.0] - 2026-08-13

### Changed

- Reconciled the publishing decision record with the proven social-media publisher, including the
  seven-channel media prerequisite, provider boundaries, preflight rules, and account safety rule.

### Breaking changes

- None.

## [4.1.10] - 2026-08-13

### Changed

- Contributors no longer claim a version number while a card is under review. A branch keeps its
  pull request in draft and describes what it changed in `changes/<issue>.md`; the person merging
  it assigns the version and folds that text into this file at merge time, when the number is
  finally knowable. Concurrent cards stop colliding over the same four release files, and no card
  needs a follow-up commit to renegotiate a number another card took first.
- The version-bump check runs on `main` and on pull requests that are ready for review. Draft pull
  requests are exempt by design, which is what lets a card defer its number. Every other quality
  gate runs exactly as it did.
- Dependency-update branches follow the same path. They no longer need a hand-added bump commit to
  go green.

### Breaking changes

- None. Nothing in the running application changed; this is a contributor workflow change.

## [4.1.9] - 2026-08-13

### Changed

- The Status board now lives at `/status`. The nav item, breadcrumb, dashboard tiles, and every
  in-app link that opened the board point there. `/kanban` still works: it redirects to `/status`
  and keeps whatever query string it had, so an old bookmark filtered to today still opens today's
  board.

### Fixed

- Calendar links to a task's board no longer append a `task` query parameter the board never
  read. They keep the project filter only. Opening a specific task from the calendar is left for
  a later card rather than half-wired through a dead parameter.

### Notes

- CSS class names (`.kanban-board`, `.kanban-column`, `.kanban-card`) stay as they are. Renaming
  them would double the diff and churn e2e selectors without changing anything a user sees.

### Breaking changes

None. `/kanban` remains as a redirect.

## [4.1.8] - 2026-08-13

### Fixed

- The version-bump gate's own test no longer times out under a full suite run. Each case now
  has a file-scoped budget that matches starting a real Git repository and a real Node child,
  and the shared initial commit is copied per case instead of rebuilt ten times. The suite-wide
  default timeout is unchanged.

### Breaking changes

None.

## [4.1.7] - 2026-08-13

### Fixed

- A Signal day cell no longer grows to fit the longest post in it. Every cell in the month is
  one height, so a thousand-character campaign post can no longer stretch its day and the whole
  of that week's row with it. A cell holding more than fits scrolls on its own.

### Added

- A post longer than its cell shows its opening, ending in an ellipsis, with **Show more**
  underneath. **Show more** opens the rest of that post where it sits and moves nothing else on
  the page; **Show less** puts the opening back. It is a separate control from the post itself,
  reachable and labelled on its own, so revealing the text and opening the editor can no longer
  be mistaken for each other. Queue items are still shown whole — the queue is a column of its
  own with no day beside it to stretch.

### Breaking changes

None.

## [4.1.6] - 2026-08-13

### Added

- The client and project named on a task's detail panel are now links to those detail pages.
  Following one closes the task panel and moves focus to the heading of the page it opened, so
  the journey from a task to the work around it no longer means closing the panel and finding
  the record by hand. A name whose record no longer exists stays plain text rather than
  offering a link that would lead nowhere.

### Breaking changes

None.

## [4.1.5] - 2026-08-13

### Added

- The Import page offers the sample playbook. **Download sample playbook**, beside **Import a
  playbook** at the top of the page, saves the filled-in workbook — every tab, in order, with its
  columns already named — so a first import starts from a working file instead of from a column
  list. Until now that workbook shipped with the application but nothing served it, and the page
  could only name the folder it was in.

### Changed

- The Import page's note about the format now points at the download rather than only at the
  format document.

### Breaking changes

None.

## [4.1.4] - 2026-08-13

### Changed

- Task details now presents Checklist, Notes, Tags, and Dependencies in that order, putting
  progress and working text ahead of labels while keeping Dependencies last. The sections'
  content and behaviour are unchanged.

### Breaking changes

None.

## [4.1.3] - 2026-08-13

### Added

- The Status board filters by task type. The new control offers every type, plus **No type** for
  the tasks that carry none — untyped work predates the field and is normal, so it is findable
  rather than merely not excluded. The type narrows the board alongside the client, project,
  priority, focus, tag, and search filters rather than replacing any of them.

### Changed

- The task type and priority selections are now carried in the page address, as the client,
  project, focus, and tag selections already were. Priority was the last filter that reset on a
  reload; a filtered board now reloads and shares as a link exactly as it was left. The filter
  bar also wraps onto a second line at narrow widths instead of running off the side of its card.

### Breaking changes

None.

## [4.1.2] - 2026-08-13

### Added

- Tasks can now be classified as Dev Work from the task form. The type appears on task cards
  and task details, is accepted by campaign playbook imports, and does not add a default
  checklist because development workflows vary by task. Existing typed and untyped tasks are
  unchanged.

### Breaking changes

None.

## [4.1.1] - 2026-08-13

### Fixed

- The Google Drive card on Settings no longer runs on into several hundred pixels of blank
  white space. It was being stretched to the height of the two cards beside it, so it stood
  more than a thousand pixels taller than the content it held; it now ends where its content
  ends, in every Drive state — credentials missing, disconnected, connected without a root
  folder, and connected with one set. Every other Settings card sizes to its content in the
  same way, which also closes the shorter gap that sat under Local timezone. Settings is
  around 400px shorter to scroll at desktop width, and the single-column layout below 1100px
  is unchanged.

### Breaking changes

None.

## [4.1.0] - 2026-08-13

### Fixed

- The Description and Notes labels on Task details no longer sit flush against the box you
  type into. Both inline editors now leave 10px between the label and its textarea, so the
  field reads as a labelled field rather than as one block of text. Every other form in the
  app — Settings, Task, Project, Client, and the Signal editor — is unchanged.

### Breaking changes

None.

## [4.0.0] - 2026-08-13

A version-only major bump. The application code, HTTP API, database schema, and
configuration are byte-for-byte unchanged from 3.1.3.

### Changed

- `package.json`, both `package-lock.json` version fields, and `APP_VERSION` in
  `shared/branding.ts` moved to `4.0.0`. `server/version-consistency.test.ts` holds all
  four to the same value, and `npm run check:version-bump` gates the result in CI.
- The version the sidebar foot, the Settings pane, and `GET /api/branding` report now reads
  `v4.0.0`.

### Added

- This changelog.

### Breaking changes

None. Nothing was removed, renamed, or given different behaviour, so no upgrade step
applies: the major digit was raised on request rather than to signal an incompatibility.
Semantic Versioning reserves the major position for incompatible API changes, so a future
reader should not infer one from this release.

## [3.1.3] - 2026-08-12

### Fixed

- The server refuses a non-loopback bind while nothing authenticates, rather than exposing
  an unauthenticated instance by a `HOST` change alone.

## [3.1.2]

### Changed

- The import and Drive routes carry request budgets.

## [3.1.1]

### Added

- CI measures coverage and holds each project to its own floor.
- Drive scope exposure and revocation are documented.

## [3.1.0]

### Added

- A private single-instance cloud shape is recommended for Infra 2, in `docs/cloud-hosting.md`.

## [3.0.3]

### Added

- Backups carry a retention count, and the restore rehearsal carries a schedule.

## [3.0.2]

### Added

- Supply-chain gates in CI.

## [3.0.1]

### Fixed

- The branding reset waits to reach the form before it resolves.

## [3.0.0]

### Added

- The Signal planner: `signal_posts` is the only store of planned content, read through
  `SignalProvider`, which has no write method by construction.
## [6.1.1] - 2026-09-08

### Added

- Client assignment in the Signal editor, with project choices constrained to the selected client and stored client/project selections restored when editing.
- Save-time validation for incompatible client and project assignments while preserving explicit no-client and no-project states.

### Breaking changes

None.
## [6.5.2] - 2026-09-10

### Added

- In-app agent notifications with exact unread counts, mark-all read, paging, and typed destination links.

### Breaking changes

None.
