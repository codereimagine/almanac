/**
 * Shared globe state, outside the HoloCanvas component file so that file
 * exports only a component (React fast refresh needs that).
 */
import { createContext } from "react";

/** The active instrument's signature color. When set, the data pips (the ACTIVITY) are drawn
 *  in this color so they MATCH that instrument's flashing dot in the catalog — swiping shows
 *  the dot's color and the globe's activity in the same color. The globe itself stays contract
 *  cyan (no tint); only the pips recolor. No provider => null => each pip keeps its own color. */
export const HoloAccentContext = createContext<string | null>(null);

/** The searched place — a bright white pip every HoloCanvas draws until cleared.
 *  Module scope on purpose: the target survives navigating between instruments.
 *  (No crosshairs/rings — the contract bans targets drawn ON the planet.) */
let TARGET: { lat: number; lon: number } | null = null;
export function setHoloTarget(t: { lat: number; lon: number } | null): void {
  TARGET = t;
}
export function getHoloTarget(): { lat: number; lon: number } | null {
  return TARGET;
}

/** Click-the-planet handler (set by the index, cleared on unmount). The canvas
 *  unprojects the click — orthographic inverse with the live rotation — and
 *  calls back with lat/lon. Clicks off the disc or drags are ignored. */
let PICK: ((lat: number, lon: number) => void) | null = null;
export function setHoloPickHandler(fn: ((lat: number, lon: number) => void) | null): void {
  PICK = fn;
}
export function getHoloPickHandler(): ((lat: number, lon: number) => void) | null {
  return PICK;
}
