// Drone sizes for the wind check. kmh = the maker's "max wind speed resistance", rounded.
// Typical DJI figures: Mini 3/4 Pro 10.7 m/s (about 38 km/h); Air 3 and Mavic 3 12 m/s (about 43 km/h).
// Other brands differ, so the page also offers a custom value from the drone's manual.
export const DRONES = [
  { id: "mini", kmh: 38, ar: "صغير: Mini وأقل من 250 غرام", en: "Small: Mini, under 250 g" },
  { id: "mid", kmh: 43, ar: "متوسط: Air أو Mavic", en: "Mid-size: Air or Mavic" },
  { id: "custom", kmh: null, ar: "رقم من دليل درونك", en: "From my drone's manual" }
];

// Warn when wind or gusts reach this share of the drone's limit.
export const WARN_SHARE = 0.75;
