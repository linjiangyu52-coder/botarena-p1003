// BotArena bidding strategy — "Density Ladder" bidder.
//
// Short note on how it chooses a bid:
// The price ceiling divided by the order size is the order's value density:
// how many points of ceiling each capacity unit carries. A dense order (a
// high ceiling for few units) is worth winning, so the bid sits low in the
// room between cost and ceiling and still keeps a healthy margin. A thin
// order (ceiling barely above cost) is only worth taking at a good price,
// so the bid climbs toward the ceiling and happily loses to anyone cheaper.
// The share of the room the bid claims slides smoothly down a ladder of
// density rungs instead of jumping between steps, so two orders of nearly
// equal density never get wildly different treatment. Bigger orders tie up
// more of the 24 units, so each extra unit adds a small premium to the
// share; in the last five orders, leftover capacity is about to expire, so
// the share drops and the bot bids to spend units rather than strand them.
// Seat 2 loses ties, so it shaves one point off; seat 1 keeps the point.
// The bot passes whenever no valid bid exists: the ceiling is not above the
// cost of 3 points per unit, or the order is larger than the capacity left.
// Everything is a pure function of the moment's five numbers — no clock, no
// randomness — so two runs on the same input write identical bytes.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

interface Moment {
  order: number;
  size: number;
  ceiling: number;
  capacity: number;
  seat: number;
}

const COST_PER_UNIT = 3;
const TOTAL_ORDERS = 30;

// Ladder rungs: [density, share of the room the bid claims]. Between rungs
// the share is interpolated linearly; outside them it holds the end value.
const LADDER: Array<[number, number]> = [
  [3.2, 0.78],
  [3.6, 0.6],
  [4.2, 0.44],
  [5.0, 0.3],
  [6.0, 0.18],
  [8.0, 0.1],
];

function roomShare(density: number): number {
  if (density <= LADDER[0][0]) return LADDER[0][1];
  for (let i = 1; i < LADDER.length; i++) {
    const [d1, s1] = LADDER[i];
    if (density <= d1) {
      const [d0, s0] = LADDER[i - 1];
      const t = (density - d0) / (d1 - d0);
      return s0 + t * (s1 - s0);
    }
  }
  return LADDER[LADDER.length - 1][1];
}

function decide(m: Moment): string {
  const cost = COST_PER_UNIT * m.size;
  if (m.size > m.capacity) return "pass";
  if (m.ceiling <= cost) return "pass";

  const floor = cost + 1;
  const room = m.ceiling - cost;
  const density = m.ceiling / m.size;

  let share = roomShare(density);
  // Each unit beyond the first locks up more of the 24: charge for it.
  share += 0.035 * (m.size - 1);
  // Endgame: capacity left after order 30 is worthless, so bid to spend it.
  const ordersLeft = TOTAL_ORDERS - m.order + 1;
  if (ordersLeft <= 5 && m.capacity > m.size) {
    share -= 0.06 * (6 - ordersLeft);
  }
  if (share < 0.05) share = 0.05;
  if (share > 0.92) share = 0.92;

  let bid = cost + Math.max(1, Math.round(room * share));

  // Seat 2 loses equal bids, so undercut by one point where there is slack.
  if (m.seat === 2 && bid > floor) bid -= 1;

  if (bid < floor) bid = floor;
  if (bid > m.ceiling) bid = m.ceiling;
  return String(bid);
}

function parseMoments(text: string): Moment[] {
  const lines = text.split("\n").filter((line) => line.trim().length > 0);
  const count = Number(lines[0]);
  const moments: Moment[] = [];
  for (let i = 1; i <= count; i++) {
    const parts = lines[i].trim().split(/\s+/).map(Number);
    moments.push({
      order: parts[0],
      size: parts[1],
      ceiling: parts[2],
      capacity: parts[3],
      seat: parts[4],
    });
  }
  return moments;
}

function main(): void {
  const inputDir = "/input";
  const outputDir = "/output";
  const files = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  mkdirSync(outputDir, { recursive: true });
  for (const file of files) {
    const text = readFileSync(`${inputDir}/${file}`, "utf8");
    const answers = parseMoments(text).map(decide);
    const outName = file.replace(/\.in$/, ".out");
    writeFileSync(`${outputDir}/${outName}`, answers.join("\n") + "\n");
  }
}

main();
