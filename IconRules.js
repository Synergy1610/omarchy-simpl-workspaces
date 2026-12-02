.pragma library

// Nerd Font glyph lookup for Hyprland toplevels, matched against the window
// class first and the window title second. Adapted from TheTrueFerret's
// omarchy-decent-workspaces (MIT), itself based on saif.workspaces (MIT).
// ORDER MATTERS: title-specific rules sit above generic browser rules.

var rules = [
  { pattern: "io.github.lgse.Strata|strata",                           icon: "󰝰" },
  { pattern: "ai.opencode.desktop|opencode|rune",                     icon: "" },
  { pattern: "org.jellyfin.JellyfinDesktop|jellyfin",                 icon: "󰼁" },
  { pattern: "chrome-claude.ai__-default|claude",                     icon: "󰭹" },
  { pattern: ".*amazon.*",                                            icon: "󰸩" },
  { pattern: ".*github.*",                                            icon: "󰊤" },
  { pattern: ".*figma.*",                                             icon: "󰣙" },
  { pattern: ".*jira.*",                                              icon: "󰗃" },
  { pattern: ".*youtube.*",                                           icon: "󰗃" },
  { pattern: ".*reddit.*",                                            icon: "󰑍" },
  { pattern: ".*facebook.*",                                          icon: "󰈎" },
  { pattern: ".*messenger.*",                                         icon: "󰈎" },
  { pattern: ".*whatsapp.*",                                          icon: "󰖣" },
  { pattern: ".*zapzap.*",                                            icon: "󰖣" },
  { pattern: ".*gmail.*",                                             icon: "󰊫" },
  { pattern: ".*proton.*mail.*",                                      icon: "󰊫" },
  { pattern: ".*ChatGPT.*",                                           icon: "󰭹" },
  { pattern: ".*deepseek.*",                                          icon: "󰭹" },
  { pattern: ".*qwen.*",                                              icon: "󰭹" },
  { pattern: ".*Monkeytype.*",                                        icon: "󰌌" },
  { pattern: ".*Picture-in-Picture.*",                                icon: "󰐹" },
  { pattern: "twitter-x",                                             icon: "󰕄" },

  // Browsers
  { pattern: "firefox|org.mozilla.firefox|librewolf|floorp|mercury-browser|[Cc]achy-browser", icon: "󰈹" },
  { pattern: "zen",                                                   icon: "󰈹" },
  { pattern: "waterfox|waterfox-bin",                                 icon: "󰈹" },
  { pattern: "microsoft-edge",                                        icon: "󰇩" },
  { pattern: "brave-browser|Brave-browser|Brave|brave",               icon: "" },
  { pattern: "tor browser",                                           icon: "󰖂" },
  { pattern: "Chromium|Thorium|[Cc]hrome",                            icon: "󰊯" },

  // Chat & mail
  { pattern: "signal",                                                icon: "󰍡" },
  { pattern: "[Tt]elegram-desktop|org.telegram.desktop",              icon: "󰘦" },
  { pattern: "discord|[Ww]ebcord|Vesktop",                            icon: "󰙯" },
  { pattern: "slack",                                                 icon: "󰒱" },
  { pattern: "[Tt]hunderbird",                                        icon: "󰇮" },
  { pattern: "Zoom",                                                  icon: "󰕧" },

  // Terminals & editors
  { pattern: "konsole|foot|kitty|alacritty|wezterm|org.omarchy.agent", icon: "󰆍" },
  { pattern: "com.mitchellh.ghostty",                                 icon: "󰊠" },
  { pattern: "VSCode|code-oss|codium|VSCodium|code|Code",             icon: "󰨞" },
  { pattern: "dev.zed.Zed",                                           icon: "󱓞" },
  { pattern: "android-studio",                                        icon: "󰀴" },
  { pattern: "org.gnome.TextEditor|mousepad|ghostwriter",             icon: "󰷈" },

  // Office & docs
  { pattern: "libreoffice-writer",                                    icon: "󰈙" },
  { pattern: "libreoffice-calc",                                      icon: "󰧷" },
  { pattern: "libreoffice-startcenter",                               icon: "󰏆" },
  { pattern: "org.pwmt.zathura|evince|okular",                        icon: "󰈦" },
  { pattern: "org.gnome.Contacts",                                    icon: "󰀉" },

  // Media
  { pattern: "mpv|celluloid",                                         icon: "󰐹" },
  { pattern: "vlc",                                                   icon: "󰕼" },
  { pattern: ".*cmus.*",                                              icon: "󰝚" },
  { pattern: "[Ss]potify",                                            icon: "󰓇" },
  { pattern: "obs|com.obsproject.Studio",                             icon: "󰐍" },
  { pattern: "gimp",                                                  icon: "󰏘" },

  // System & tools
  { pattern: "com.transmissionbt.transmission",                       icon: "󰄠" },
  { pattern: "virt-manager|virtualbox",                               icon: "󰍺" },
  { pattern: "[Pp]avucontrol|Helvum",                                 icon: "󰓃" },
  { pattern: "Gparted",                                               icon: "󰋊" },
  { pattern: "thunar|nemo|nautilus",                                  icon: "󰝰" },
  { pattern: "steam",                                                 icon: "󰓓" },
  { pattern: "emulator|qemu",                                         icon: "󰄭" },
  { pattern: "obsidian",                                              icon: "󰅳" }
]

var fallback = "󰘔"

var compiled = null
function patterns() {
  if (compiled) return compiled
  compiled = []
  for (var i = 0; i < rules.length; i++)
    compiled.push({ re: new RegExp(rules[i].pattern, "i"), icon: rules[i].icon })
  return compiled
}

var cache = {}
var cacheCount = 0
var cacheLimit = 500

function resolve(cls, title) {
  var key = cls + "\u0000" + title
  var hit = cache[key]
  if (hit !== undefined) return hit
  var set = patterns()
  var icon = fallback
  for (var i = 0; i < set.length; i++) {
    if (set[i].re.test(title) || set[i].re.test(cls)) { icon = set[i].icon; break }
  }
  if (cacheCount >= cacheLimit) { cache = {}; cacheCount = 0 }
  cache[key] = icon
  cacheCount++
  return icon
}
