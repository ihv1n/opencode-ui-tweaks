export const SEGMENTS = ["branch", "model", "agent", "cost", "clock"] as const
export type Segment = (typeof SEGMENTS)[number]
export type Settings = Record<Segment, boolean>

export const LABELS: Record<Segment, string> = {
  branch: "Branch",
  model: "Model",
  agent: "Agent",
  cost: "Cost",
  clock: "Clock",
}

export const DEFAULT_SETTINGS: Settings = {
  branch: true,
  model: true,
  agent: false,
  cost: true,
  clock: false,
}

export const PRESETS: Record<"minimal" | "full" | "hidden", Settings> = {
  minimal: { branch: true, model: true, agent: false, cost: false, clock: false },
  full: { branch: true, model: true, agent: true, cost: true, clock: true },
  hidden: { branch: false, model: false, agent: false, cost: false, clock: false },
}

export type Action = `toggle:${Segment}` | `preset:${keyof typeof PRESETS}` | "reset"

export function nextSettings(current: Settings, action: Action): Settings {
  if (action === "reset") return { ...DEFAULT_SETTINGS }
  if (action.startsWith("toggle:")) {
    const key = action.slice("toggle:".length) as Segment
    return { ...current, [key]: !current[key] }
  }
  return { ...PRESETS[action.slice("preset:".length) as keyof typeof PRESETS] }
}

export function formatCost(usd: number): string {
  if (!Number.isFinite(usd) || usd <= 0) return "$0"
  return usd >= 1 ? `$${usd.toFixed(2)}` : `$${usd.toFixed(3)}`
}

export function formatClock(at: number): string {
  const date = new Date(at)
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`
}
