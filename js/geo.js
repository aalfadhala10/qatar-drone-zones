// Geometry: is a point inside a zone, how far from the edge, and in which direction.
import { ZONES, ZONE_ORDER } from "../data/zones.js";

export const EARTH_R = 6371000;
const rad = d => d * Math.PI / 180;
const deg = r => r * 180 / Math.PI;

/** Local flat projection in metres around latitude lat0 (fine at zone scale). */
const toXY = (lat, lon, lat0) => [rad(lon) * EARTH_R * Math.cos(rad(lat0)), rad(lat) * EARTH_R];

export function inRing(lat, lon, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [yi, xi] = ring[i], [yj, xj] = ring[j];
    if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Closest point on a ring's edge: distance d (m) plus the vector to it. */
export function nearestOnRing(lat, lon, ring) {
  const [px, py] = toXY(lat, lon, lat);
  let best = { d: Infinity };
  for (let i = 0; i < ring.length - 1; i++) {
    const [ax, ay] = toXY(ring[i][0], ring[i][1], lat);
    const [bx, by] = toXY(ring[i + 1][0], ring[i + 1][1], lat);
    const dx = bx - ax, dy = by - ay;
    const u = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    const qx = ax + u * dx, qy = ay + u * dy, d = Math.hypot(px - qx, py - qy);
    if (d < best.d) best = { d, dx: qx - px, dy: qy - py };
  }
  return best;
}

/** Bearing of a vector as a compass index 0-7. */
export function compassIdx(dx, dy) {
  return Math.round(((deg(Math.atan2(dx, dy)) + 360) % 360) / 45) % 8;
}

/**
 * ok:   inside the safe (buffered) area
 * warn: inside the zone but within 100 m of the edge
 * bad:  outside every zone (returns the nearest one, distance and direction)
 */
export function classify(lat, lon) {
  for (const k of ZONE_ORDER) {
    const z = ZONES[k];
    if (inRing(lat, lon, z.outer)) {
      const safe = z.safe.some(r => inRing(lat, lon, r));
      return { s: safe ? "ok" : "warn", zone: k, d: nearestOnRing(lat, lon, z.outer).d };
    }
  }
  let res = null;
  for (const k of ZONE_ORDER) {
    const n = nearestOnRing(lat, lon, ZONES[k].outer);
    if (!res || n.d < res.d) res = { s: "bad", zone: k, d: n.d, b: compassIdx(n.dx, n.dy) };
  }
  return res;
}

/** Point reached going m metres from lat/lon on bearing brg (degrees). */
export function destination(lat, lon, brg, m) {
  const d = m / EARTH_R, b = rad(brg), p1 = rad(lat), l1 = rad(lon);
  const p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(b));
  const l2 = l1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2));
  return [deg(p2), deg(l2)];
}
