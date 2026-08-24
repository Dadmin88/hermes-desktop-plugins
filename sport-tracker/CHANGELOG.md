# Changelog

All notable changes to SportTracker are documented here.

## Unreleased

- Added renderer-compatible live scoreboards for NHL, NFL, NBA, MLB, and MLS with 30-second active-game polling, two-minute idle polling, and focus/reconnect refresh.
- Added sport-aware live, break, delay, overtime, shootout, inning, extra-time, penalties, postponed, canceled, suspended, and final statuses.
- Reconciled refreshed scoreboard scores/statuses into selected-team schedules by stable event ID so Overview, Games, compact panes, tickers, heroes, and status chips share current data.
- Added a versioned `preferences-v2` model that migrates existing NHL and multi-sport settings without resetting default, viewed, followed, open, section, density, or range choices.
- Added strict provider-aware team identity and unique NHL Gamecenter enrichment without mixing official NHL and ESPN ID namespaces.
- Moved NHL standings and roster presentation to renderer-compatible ESPN feeds while retaining the NHL-specific workspace, comparison, schedule, and transaction surfaces.
- Added exact-name, NHL-scoped ESPN player fallback when an official NHL profile request is blocked by renderer CORS; official NHL IDs are never reused as ESPN IDs.
- Kept NHL Overview player actions populated from the renderer-safe roster and added explicit loading/error states for news, standings, and rosters in every generic league workspace.
- Added a versioned, bounded `transaction-graph-v1` data store with deterministic transaction, canonical-team, provider-qualified player, and transaction-local asset nodes plus directional sent/received/contains edges.
- Added idempotent graph hydration, corruption rejection, pruning, and successful-query ingestion for NHL, NFL, NBA, MLB, and MLS movement datasets without fabricating identity nodes for name-only players.
- Made stable-source graph corrections atomically replace obsolete transaction-local assets/edges and changed bounds enforcement to retain only complete indexed transaction components.
- Made graph asset identity independent of the selected-team perspective by deriving it from the absolute sender/receiver route and normalized asset payload; opposite-team ingestion is now idempotent.
- Preserved encoded provider transaction IDs directly, replaced short graph hashes with 128-bit deterministic digests for derived identities, and made same-schema malformed storage fail closed before sorting or rendering.
- Added an accessible transaction graph dialog to NHL and every generic league movement view, with team/league scope, analytics, timeline navigation, directional relationship maps, internal player profiles, safe publisher evidence, and responsive layouts.
- Added fail-closed draft-pick lineage and outcome states: future picks remain pending, completed picks without exact overall identity remain unresolved and transaction-local, and exact historical NHL slots can resolve through official draft records.
- Added bounded progressive graph rendering, pressed-state semantics, and defensive movement labels so full league archives do not create unbounded timeline or pick-outcome work.
- Added deterministic graph-launch focus restoration, single-modal internal player drill-down, and explicit retryable draft-outcome outage states with polite live-region announcements.
- Added a CI-enforced public-release gate and local-source-only private installer while provider endpoint, redistribution, and league/team branding permissions remain unresolved.
- Added a non-GUI full-module runtime smoke that executes plugin registration, repairs malformed durable state, verifies all host contributions, and exercises command/keybind callbacks.
- Added Hermes runtime-loader import scanning to the canonical validator after a quoted `from` field name triggered the loader’s regex despite valid ESM syntax.
- Made every NHL Overview player spotlight a keyboard-accessible internal profile action, including the headshot, identity, position, and profile affordance.
- Promoted safely parsed NHL/AHL package player names from inert unresolved assets to strict same-league identity candidates; ambiguous names still remain unresolved.
- Routed every NHL game surface to a validated Gamecenter URL, with numeric game-ID fallback and no homepage/foreign-origin fallback for incomplete links.
- Made **Trace full deal** open a focused **Full transaction history** dialog in one action, with accessible loading, empty, retry, close, and full ordered-lineage states while keeping evidence separate.
- Added a "My Sports" dialog (bookmark button in the sport switcher) that aggregates every followed team across NHL, NFL, NBA, MLB, and MLS with live scores and next-game context; clicking a card opens that team's full workspace.
- Added a cross-league player search dialog (search button in the sport switcher) that queries ESPN athlete endpoints for NHL, NFL, NBA, MLB, and MLS and opens the selected athlete's internal SportTracker profile.
- Added a followed-team scoreboard strip beneath each league workspace showing only games involving the user's teams, with a live pulse, win/loss contrast, and a per-league "Notify when live" toggle that fires a Hermes notification when a followed team transitions to live on refresh.
- Generalized the news source manager into a per-league `NewsSourceManagerDialog` (NHL and generic leagues), added suggested feeds (The Hockey News, NHL.com, ESPN NHL) for quick one-tap adds, and preserved the renderer-tested add flow with per-source match counts.
- Added copy-link actions to generic news stories and a "Notify when live" control on the followed scoreboard so users get a toast when a followed team goes live.
- Added league-leaders highlights: a division-leaders card on the NHL Overview and a per-league leaders card (ESPN statistics leaders) on every generic league workspace.
- Improved visual polish: scoreboard legibility, live pulse animation, explicit trade-team separation, focused tab states, higher-contrast banner CTA, and per-team accent treatment; added `gcTime` to score/schedule queries so cached data survives view switches.
- Fixed player search: replaced the broken ESPN `athletes?q=` lookup (ESPN returns `invalid URI` for that path) with a search over the rosters of the teams you follow (NHL default team plus each generic league's favorite team), reusing the same proven roster endpoint as the Roster tab. Search is now scoped to followed-team rosters and opens the existing internal player profile.

## 1.0.0 — 2026-07-29

- Renamed the original NHL Center plugin to SportTracker.
- Added first-class NFL, NBA, MLB, and MLS workspaces.
- Added league scoreboards, team schedules, news, standings, and rosters.
- Added independent default, active, and followed teams for every non-NHL league.
- Added matching settings pages for NFL, NBA, MLB, and MLS.
- Added selected-team, completed-only Trades views for NFL, NBA, and MLB from ESPN team transaction ledgers.
- Added an MLS Transfers view with structured club direction, player, and fee/type evidence.
- Added independent `24h`, `7d`, `30d`, `6mo`, and available-archive trade ranges for every generic league.
- Added production classifier fixtures that reject signings, waivers, releases, recalls, assignments, speculation, and other non-trades.
- Added native, clickable player profiles across NHL, NFL, NBA, MLB, and MLS with source-supported biography, current/career tables, expanded metrics, and awards.
- Added trade-player intelligence: current source status/team, side-by-side common metrics, internal full-profile drill-downs, and exact-identity safeguards for source-linked participants.
- Added internal interaction views for trade dates, participating teams, typed player/pick/cash/fee/consideration assets, current status, statistics, and exact evidence/provenance.
- Added keyboard focus return, Escape handling, trapped dialog focus, accessible table captions/scopes, bounded archive rendering/concurrency, and narrow/short-viewport safeguards.
- Kept trade intelligence, nested player profiles, and context-dialog footers inside their modal bounds at narrow widths, short heights, and 200%-zoom-equivalent layouts.
- Hardened cross-source player identity matching so suffixes and diacritics remain significant, and labeled every comparison with its latest-available source season.
- Added deterministic trade-player extraction fixtures covering bilateral, multi-team, pick-only, and structured-transfer records.
- Migrated MLB completed trades from prose-only ESPN classification to official MLB type-`TR` records grouped by stable transaction ID, preserving player IDs, teams, and personless cash/consideration rows.
- Preserved personless MLB considerations as clickable typed assets and prevented date-only transaction records from shifting by one day across time zones.
- Replaced blind custom-news-source saving with renderer-side `Test & add`, exact direct/proxy failures, parsed article counts, and selected-team match counts.
- Preserved NHL scores, schedules, standings, rosters, news aggregation, completed-trade views, draft-pick enrichment, comparison, and optional AHL editorial coverage.
- Added a compact pane, status integration, command-palette actions, and native Hermes navigation.
- Removed the nonportable keyed AHL transaction-feed dependency from the public distribution.
- Added zero-sudo installer, uninstaller, validation scripts, CI, documentation, and MIT licensing.
