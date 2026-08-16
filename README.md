# Hermes Desktop Plugins

Standalone plugins for Hermes Desktop.

## Plugins

### Plugin Diagnostics

`plugin-diagnostics/`

Provides quick access to Hermes Desktop plugin diagnostics, including loader health, errors, duplicate detection, contribution inventory, and bounded recovery actions.

### Sport Tracker

`sport-tracker/`

A sports workspace for Hermes Desktop with team, game, news, trade, roster, standings, and sports intelligence views.

## Installation

Copy the plugin directory you want to install into the Hermes Desktop plugin directory:

```text
~/.hermes/desktop-plugins/<plugin-name>/
```

The plugin entry point should be available at:

```text
~/.hermes/desktop-plugins/<plugin-name>/plugin.js
```

Reload or restart Hermes Desktop after installing or updating a plugin.

## Repository structure

```text
plugin-diagnostics/
└── plugin.js

sport-tracker/
└── plugin.js
```

## Development

The plugins in this repository are shipped as plain ESM `plugin.js` bundles and use the Hermes Desktop plugin SDK.

Keep commits focused on source files required to run the plugin. Do not commit local profile state, secrets, dependency caches, generated build output, temporary files, or backup copies.
