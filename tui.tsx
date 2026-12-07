import { Plugin, usePlugin } from "@opencode/plugin/tui"
import { Show, createSignal, onCleanup } from "solid-js"
import {
  DEFAULT_SETTINGS,
  LABELS,
  SEGMENTS,
  formatClock,
  formatCost,
  nextSettings,
  type Action,
  type Settings,
} from "./core.ts"

function Status(props: { settings: Settings; sessionID?: string }) {
  const context = usePlugin()
  const [now, setNow] = createSignal(Date.now())
  const timer = setInterval(() => setNow(Date.now()), 1000)
  onCleanup(() => clearInterval(timer))

  const line = () => {
    const enabled = props.settings
    const parts: string[] = []
    if (enabled.branch) {
      const branch = context.data.location.vcs.info(context.location)?.branch?.current
      if (branch) parts.push(branch)
    }
    if (enabled.model) {
      const model = context.ui.model.current()
      if (model) parts.push(model.modelID)
    }
    if (enabled.agent && props.sessionID) {
      const agent = context.data.session.get(props.sessionID)?.agent
      if (agent) parts.push(String(agent))
    }
    if (enabled.cost && props.sessionID) {
      parts.push(formatCost(context.data.session.cost(props.sessionID)))
    }
    if (enabled.clock) parts.push(formatClock(now()))
    return parts.join(" · ")
  }

  return (
    <Show when={line()}>
      {(text) => <text fg={context.theme.text.muted}>{text()}</text>}
    </Show>
  )
}

export default Plugin.define({
  id: "local.ui-tweaks",
  setup(context) {
    const [settings, update] = context.storage.store("settings", {
      initial: DEFAULT_SETTINGS,
    })

    async function openPanel() {
      while (true) {
        const action = await context.ui.dialog.select<Action>({
          title: "Status bar",
          options: [
            ...SEGMENTS.map((key) => ({
              title: `${LABELS[key]}: ${settings[key] ? "on" : "off"}`,
              value: `toggle:${key}` as Action,
            })),
            { title: "Preset: minimal", value: "preset:minimal" as Action },
            { title: "Preset: full", value: "preset:full" as Action },
            { title: "Hide status line", value: "preset:hidden" as Action },
            { title: "Reset to defaults", value: "reset" as Action },
          ],
        })
        if (!action) return
        const next = nextSettings({ ...settings }, action)
        await update((draft) => {
          for (const key of SEGMENTS) draft[key] = next[key]
        })
      }
    }

    context.keymap.layer(() => ({
      mode: "global",
      commands: [
        {
          id: "local.ui-tweaks.panel",
          title: "UI: status bar",
          description: "Choose what the footer status line shows",
          group: "UI",
          palette: true,
          slash: { name: "ui" },
          run: openPanel,
        },
      ],
      bindings: [],
    }))

    const unregisterPrompt = context.ui.slot({
      append: "prompt.footer.status",
      render: (input) => <Status settings={settings} sessionID={input.sessionID} />,
    })
    const unregisterHome = context.ui.slot({
      append: "home.footer.status",
      render: () => <Status settings={settings} />,
    })

    return () => {
      unregisterPrompt()
      unregisterHome()
    }
  },
})
