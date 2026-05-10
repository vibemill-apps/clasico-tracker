// Hardcoded data for El Clásico Tracker

export interface Region {
  id: string;
  name: string;
  path: string; // SVG path data
  intensity: number; // 0-100 for color coding
}

export interface Event {
  minute: number;
  type: "goal" | "card" | "substitution" | "foul" | "chance";
  team: "Barcelona" | "Real Madrid";
  description: string;
}

export interface RegionStats {
  regionId: string;
  totalEvents: number;
  goals: number;
  cards: number;
  fouls: number;
  events: Event[];
}

// Stylized map of Spain with 6 regions (simplified polygons)
export const regions: Region[] = [
  {
    id: "catalonia",
    name: "Catalonia",
    path: "M 220 80 L 280 80 L 290 140 L 260 180 L 200 170 L 190 120 Z",
    intensity: 85,
  },
  {
    id: "madrid",
    name: "Madrid",
    path: "M 170 120 L 200 110 L 210 150 L 180 160 Z",
    intensity: 90,
  },
  {
    id: "andalusia",
    name: "Andalusia",
    path: "M 120 200 L 160 190 L 180 230 L 140 250 L 100 230 Z",
    intensity: 30,
  },
  {
    id: "basque",
    name: "Basque Country",
    path: "M 180 60 L 220 50 L 230 90 L 190 100 Z",
    intensity: 45,
  },
  {
    id: "valencia",
    name: "Valencia",
    path: "M 260 150 L 300 140 L 310 190 L 270 200 Z",
    intensity: 60,
  },
  {
    id: "galicia",
    name: "Galicia",
    path: "M 100 60 L 150 50 L 160 100 L 110 110 Z",
    intensity: 25,
  },
];

// Hardcoded events (simulated from live blog context)
const allEvents: Event[] = [
  { minute: 12, type: "goal", team: "Barcelona", description: "Lewandowski opens the scoring with a header from a corner." },
  { minute: 28, type: "card", team: "Real Madrid", description: "Carvajal shown yellow for a late tackle." },
  { minute: 35, type: "chance", team: "Real Madrid", description: "Vinicius Jr. hits the post from outside the box." },
  { minute: 42, type: "goal", team: "Real Madrid", description: "Benzema equalizes with a clinical finish after a through ball from Modric." },
  { minute: 55, type: "foul", team: "Barcelona", description: "Pedri fouled just outside the area – dangerous free kick." },
  { minute: 67, type: "substitution", team: "Barcelona", description: "Ferran Torres replaces Raphinha." },
  { minute: 73, type: "goal", team: "Barcelona", description: "De Jong scores from a rebound after Courtois saves Lewandowski's shot." },
  { minute: 81, type: "card", team: "Barcelona", description: "Araujo gets a yellow for a tactical foul." },
  { minute: 89, type: "chance", team: "Real Madrid", description: "Kroos free kick just over the bar." },
];

// Map events to regions (simplified: assign each event to a region based on team's home)
function assignRegion(event: Event): string {
  if (event.team === "Barcelona") return "catalonia";
  return "madrid";
}

// Compute stats per region
export function getRegionStats(regionId: string): RegionStats {
  const regionEvents = allEvents.filter((e) => assignRegion(e) === regionId);
  return {
    regionId,
    totalEvents: regionEvents.length,
    goals: regionEvents.filter((e) => e.type === "goal").length,
    cards: regionEvents.filter((e) => e.type === "card").length,
    fouls: regionEvents.filter((e) => e.type === "foul").length,
    events: regionEvents.sort((a, b) => a.minute - b.minute),
  };
}

// Helper to get intensity color
export function getIntensityColor(intensity: number): string {
  if (intensity >= 75) return "#ef4444"; // red
  if (intensity >= 50) return "#f59e0b"; // amber
  return "#22c55e"; // green
}
// adjust
// fix later
// trying
