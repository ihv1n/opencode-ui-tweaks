import assert from "node:assert/strict"
import test from "node:test"
import {
  DEFAULT_SETTINGS,
  SEGMENTS,
  formatClock,
  formatCost,
  nextSettings,
} from "./core.ts"

test("toggle flips exactly one segment", () => {
  const next = nextSettings(DEFAULT_SETTINGS, "toggle:agent")
  assert.equal(next.agent, true)
  for (const key of SEGMENTS) {
    if (key !== "agent") assert.equal(next[key], DEFAULT_SETTINGS[key])
  }
})

test("presets and reset produce known states", () => {
  assert.deepEqual(nextSettings(DEFAULT_SETTINGS, "preset:full"), {
    branch: true,
    model: true,
    agent: true,
    cost: true,
    clock: true,
  })
  assert.deepEqual(nextSettings(DEFAULT_SETTINGS, "preset:hidden"), {
    branch: false,
    model: false,
    agent: false,
    cost: false,
    clock: false,
  })
  assert.deepEqual(nextSettings(nextSettings(DEFAULT_SETTINGS, "preset:full"), "reset"), DEFAULT_SETTINGS)
})

test("formatCost keeps small amounts visible", () => {
  assert.equal(formatCost(0), "$0")
  assert.equal(formatCost(0.0123), "$0.012")
  assert.equal(formatCost(1.5), "$1.50")
})

test("formatClock pads hours and minutes", () => {
  assert.equal(formatClock(new Date(2026, 0, 1, 9, 5).getTime()), "09:05")
  assert.equal(formatClock(new Date(2026, 0, 1, 23, 59).getTime()), "23:59")
})
