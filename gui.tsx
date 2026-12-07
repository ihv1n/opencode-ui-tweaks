import { Plugin, Theme } from "@opencode/plugin/gui"

// Each theme shows up in Settings › Appearance › Theme, namespaced under this plugin.
const THEMES = [
  {
    $schema: "https://opencode.ai/desktop-theme.json",
    id: "midnight",
    name: "Midnight",
    light: {
      palette: {
        neutral: "#f6f7fb",
        ink: "#1c1f26",
        primary: "#3b6fd4",
        success: "#2f8f5b",
        warning: "#b7791f",
        error: "#c53030",
        info: "#2b7de0",
      },
    },
    dark: {
      palette: {
        neutral: "#0f1117",
        ink: "#e6e8ee",
        primary: "#7aa2f7",
        success: "#9ece6a",
        warning: "#e0af68",
        error: "#f7768e",
        info: "#7dcfff",
      },
    },
  },
  {
    $schema: "https://opencode.ai/desktop-theme.json",
    id: "polar",
    name: "Polar",
    light: {
      palette: {
        neutral: "#eceff4",
        ink: "#2e3440",
        primary: "#5e81ac",
        success: "#7a9e5e",
        warning: "#d08770",
        error: "#bf616a",
        info: "#5e81ac",
      },
    },
    dark: {
      palette: {
        neutral: "#2e3440",
        ink: "#eceff4",
        primary: "#88c0d0",
        success: "#a3be8c",
        warning: "#ebcb8b",
        error: "#bf616a",
        info: "#81a1c1",
      },
    },
  },
  {
    $schema: "https://opencode.ai/desktop-theme.json",
    id: "paper",
    name: "Paper",
    light: {
      palette: {
        neutral: "#f7f3ea",
        ink: "#3b3226",
        primary: "#a0522d",
        success: "#4f7a4f",
        warning: "#b8860b",
        error: "#b04a3a",
        info: "#5a7d8c",
      },
    },
    dark: {
      palette: {
        neutral: "#1c1a16",
        ink: "#ece5d8",
        primary: "#d8a56b",
        success: "#8fae8f",
        warning: "#d8b46b",
        error: "#d47a66",
        info: "#93b3c0",
      },
    },
  },
] as const

export default Plugin.define({
  setup(ctx) {
    for (const theme of THEMES) ctx.add(Theme, theme as never)
  },
})
