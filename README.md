# Hermes Desktop Plugins

A collection of small standalone Hermes Desktop plugins, experiments, and utilities built for my Hermes setup.

This repository is intentionally for the smaller plugins. Larger projects that happen to expose a Hermes Desktop plugin, such as Hermes Fleet and Hermes Bot Mode, stay in their own dedicated repositories.

## Plugins

### Plugin Diagnostics

`plugin-diagnostics/`

A lightweight Desktop launcher for the live plugin diagnostics experience, including plugin-loader health, errors, duplicates, contribution inventory, and bounded recovery actions.

Source provenance: canonical installed Desktop bundle from `~/.hermes/desktop-plugins/plugin-diagnostics/plugin.js`.

### Sport Tracker

`sport-tracker/`

A full Hermes Desktop sports workspace with team/game/news/trade/roster views and related sports intelligence features.

Source provenance: canonical installed Desktop bundle from `~/.hermes/desktop-plugins/sport-tracker/plugin.js`. Historical `.bak` copies were intentionally excluded from this repository.

### Theme Picker

`theme-picker/`

A self-contained full-page Hermes skin picker. It embeds its scene data, applies themes immediately, persists the selected skin/mode, and contributes its themes back into Hermes' appearance system.

Source provenance: canonical installed Desktop bundle from `~/.hermes/desktop-plugins/theme-picker/plugin.js`.

### Theme Switcher

`theme-switcher/`

A Hermes Desktop theme browser with search/filtering, previews, apply/undo/random actions, theme installation support, and an active-theme status surface.

This plugin has two pieces:

- `theme-switcher/plugin.js` — Desktop UI plugin
- `theme-switcher/backend/` — Hermes backend plugin used for skin discovery/application

Source provenance:

- Desktop bundle: `~/.hermes/desktop-plugins/theme-switcher/plugin.js`
- Backend: `~/.hermes/profiles/katana/plugins/theme-switcher/`

Python bytecode caches were intentionally excluded.

## Installation

For a Desktop-only plugin, copy its directory into Hermes' Desktop plugin directory so the bundle lands at:

```text
~/.hermes/desktop-plugins/<plugin-name>/plugin.js
```

For Theme Switcher, also install the backend directory for the target Hermes profile so it lands at:

```text
~/.hermes/profiles/<profile>/plugins/theme-switcher/
```

Then enable/reload the plugin using the normal Hermes plugin workflow for that installation.

## Deliberately not included

The following installed Desktop plugins were discovered during the repository audit but are not duplicated here:

- **Hermes Fleet** — belongs to the standalone Hermes Fleet project/repository.
- **Hermes Bot Mode / `hermes-bots`** — source is maintained in dedicated Hermes Bot Mode repositories and is large enough to remain its own project.

## Repository policy

Keep this repo focused on small, independently useful Hermes Desktop plugins. Do not commit secrets, local profile state, `node_modules`, Python bytecode, generated build output, temporary files, or backup copies.
