/**
 * Tiny event bridge so any component can open the Sara widget without the
 * widget's open-state being lifted into a global provider. Deliberately a
 * DOM CustomEvent — no state library, no context, no prop drilling.
 */
export const SARA_OPEN_EVENT = "sara:open";

export function openSara() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(SARA_OPEN_EVENT));
}

export function onSaraOpen(handler: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(SARA_OPEN_EVENT, handler);
  return () => window.removeEventListener(SARA_OPEN_EVENT, handler);
}
