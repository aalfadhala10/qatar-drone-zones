// Shared state for the checked location, plus a tiny event bus.
//   "point"  the location changed       "wx"   weather finished loading
//   "lang"   the language changed       "tick" periodic refresh
export const state = {
  point: null,   // [lat, lon] or null
  src: null,     // "gps" | "tap" | "paste"
  acc: null,     // GPS accuracy in metres
  tapMode: false
};

const handlers = {};
export function on(event, fn) { (handlers[event] ||= []).push(fn); }
export function emit(event, data) { (handlers[event] || []).forEach(fn => fn(data)); }

export function setPoint(point, src, acc = null) {
  state.point = point;
  state.src = src;
  state.acc = acc;
  emit("point", point);
}
