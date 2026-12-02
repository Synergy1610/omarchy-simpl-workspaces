# Simpl Workspaces

An Omarchy bar widget that combines workspace indicators with the open apps of
the active workspace — one widget, no separate taskbar.

![Simpl Workspaces in the Omarchy bar](screenshots/bar-with-apps.png)

## Features

- Per-monitor workspace numbers (follows Omarchy's per-monitor workspace blocks).
- Only occupied workspaces plus the home slot are shown; empty ones stay hidden.
- The focused workspace shows its layout glyph (dwindle / scrolling / floating).
- A `|` separator followed by a Nerd Font glyph for each open window on the
  active workspace.
- Glyphs are matched against the window title first, then the class, so a
  YouTube tab in a browser shows the YouTube glyph.
- Click a workspace to focus it; click the focused workspace's layout glyph to
  cycle its layout; click an app glyph to focus that window.
- Hover an app glyph for its window title.

![Full desktop with several apps open](screenshots/desktop-apps.png)

## Install

```sh
omarchy plugin add https://github.com/Synergy1610/omarchy-simpl-workspaces.git --enable
```

Then place it on the bar:

```sh
omarchy bar put soorya.simpl-workspaces --section left --index 1
```

## Dependencies

- Omarchy 4.5 / 4.6+ with the Quickshell-based bar (`omarchy-shell`).
- Hyprland 0.56+ (the widget reads window and workspace state from Hyprland).
- A Nerd Font installed — `"JetBrainsMono Nerd Font"` is used for the app glyphs
  (included by default in Omarchy). To use a different one, change the
  `font.family` of the glyph `Text` in `Workspaces.qml`.
- No extra packages, services, or root privileges.

## Removal

Stored on the widget's entry in `~/.config/omarchy/shell.json`:

| Key | Default | Meaning |
| --- | --- | --- |
| `showWindowIcons` | `true` | Show a glyph per window on the active workspace. |
| `showSeparator` | `true` | Draw the `|` between workspace numbers and app glyphs. |

```sh
omarchy bar set soorya.simpl-workspaces showWindowIcons false --json
```

To remove the plugin entirely:

```sh
omarchy plugin disable soorya.simpl-workspaces
omarchy plugin remove soorya.simpl-workspaces --yes
```

## Adding an app glyph

Edit `IconRules.js`: add `{ pattern: "<regex>", icon: "<glyph>" }` to `rules`.
Patterns are matched against the title first, then the class; first match wins,
so specific rules go above generic browser rules. Restart the shell after
editing (`omarchy restart shell`) — hot reload does not rebuild bar widgets.

## Credits

Workspace widget based on Omarchy's built-in `omarchy.workspaces` (MIT).
Glyph map adapted from `omarchy-decent-workspaces` by TheTrueFerret (MIT),
itself based on `saif.workspaces` (MIT).

## License

MIT
