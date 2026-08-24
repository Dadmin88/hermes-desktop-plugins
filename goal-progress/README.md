# Goal Progress for Hermes Desktop

A compact draggable pane for the focused chat's standing Hermes goal.

- Starts as a 72 px-high pane below the conversation and can be dragged to any dock target.
- Offers persisted **Pane**, **Left**, and **Right** placement controls; status-bar mode removes the pane entirely.
- Clicking the status-bar widget opens the placement dialog so it can be moved again.
- Reads `/goal status` through the gateway `slash.exec` RPC.
- Refreshes on goal events and every five seconds as a safety net.
- Uses turns consumed / maximum turns as an approximate progress signal.
- Shows a quiet empty track when the focused chat has no standing goal.

The progress bar is intentionally approximate: Hermes goals expose status and turn-budget consumption, not a semantic completion percentage. A goal can finish before the bar reaches 100%.

## Development

```bash
npm run check
```

The source of truth is this directory. The installed copy lives under the active profile's `desktop-plugins/goal-progress/` folder.

## Manual placement verification

Start with an active standing goal so the track has a value, for example:

```text
/goal Verify Goal Progress placement
```

Then verify each mode:

1. **Pane** — choose **Pane** in the Goal Progress controls. Confirm the titled pane appears below the conversation, then drag its tab to another dock target and back.
2. **Left** — choose **Left**. Confirm the pane is removed and the compact track appears in the status bar's left cluster.
3. **Right** — click the status-bar track to open the placement dialog, choose **Right**, and confirm the same track moves to the right cluster.
4. Run **Reload desktop plugins** from `Ctrl+K`. Confirm the last selected mode is restored and only one Goal Progress contribution is visible.
5. Run `/goal status` and confirm its `used/max turns` value matches the widget's numeric label. A completed goal should render a full track even when it finishes before using the full turn budget.
