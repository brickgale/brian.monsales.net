/**
 * Contribution calendars, read from GitHub's public profile pages while the site builds.
 * No token needed, and visitors never call GitHub. Redeploy to refresh the numbers.
 */

import type { Period } from "../scripts/graph";

export const accounts = [
  { user: "brickgale", label: "Personal" },
  { user: "bmonsales", label: "Work" },
  { user: "bmonsales-rp", label: "Work" },
];

/** Oldest year offered: when the first of these accounts was opened. */
const firstYear = 2014;

type Calendar = Map<string, number>;

async function fetchCalendar(user: string, year?: number, attempt = 1): Promise<Calendar> {
  const range = year ? `?from=${year}-01-01&to=${year}-12-31` : "";
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions${range}`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`GitHub returned ${res.status} for ${user}`);
    const html = await res.text();

    const counts = new Map(
      [...html.matchAll(/<tool-tip[^>]*?\sfor="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g)].map(
        ([, id, n]) => [id, n === "No" ? 0 : Number(n.replaceAll(",", ""))]
      )
    );
    const days = [...html.matchAll(/<td[^>]*data-date="[^>]*>/g)].map(([td]) => ({
      date: td.match(/data-date="([^"]+)"/)![1],
      id: td.match(/\sid="([^"]+)"/)![1],
    }));

    // Fail rather than publish an empty graph if GitHub changes its markup.
    if (!days.length || (!year && days.length < 300) || !days.every((d) => counts.has(d.id))) {
      throw new Error(`Could not read the contribution graph for ${user} (${year ?? "latest"})`);
    }
    return new Map(days.map((d) => [d.date, counts.get(d.id)!]));
  } catch (error) {
    if (attempt >= 3) throw error;
    await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
    return fetchCalendar(user, year, attempt + 1);
  }
}

// One period at a time, so GitHub only sees a few requests at once.
async function fetchPeriod(year?: number): Promise<Period> {
  const calendars = await Promise.all(accounts.map(({ user }) => fetchCalendar(user, year)));
  const today = new Date().toISOString().slice(0, 10);
  const dates = [...calendars[0].keys()].filter((date) => date <= today).sort();
  return {
    id: year ? String(year) : "latest",
    label: year ? String(year) : "Last 12 months",
    start: dates[0],
    counts: calendars.map((c) => dates.map((date) => c.get(date) ?? 0)),
  };
}

async function load() {
  const periods = [await fetchPeriod()];
  for (let year = new Date().getUTCFullYear(); year >= firstYear; year--) {
    const period = await fetchPeriod(year);
    // Skip years with nothing to show.
    if (period.counts.some((list) => list.some(Boolean))) periods.push(period);
  }
  return periods;
}

// Kept for the life of the process, so the dev server doesn't refetch on every page load.
let cached: Promise<Period[]> | undefined;

export function getContributions() {
  cached ??= load().catch((error) => {
    cached = undefined;
    throw error;
  });
  return cached;
}
