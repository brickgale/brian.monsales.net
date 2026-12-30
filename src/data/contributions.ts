/**
 * Contribution calendars, read from GitHub's public profile pages while the site builds.
 * No token needed, and visitors never call GitHub. Redeploy to refresh the numbers.
 */

export const accounts = [
  { user: "brickgale", label: "Personal" },
  { user: "bmonsales", label: "Work" },
  { user: "bmonsales-rp", label: "Work" },
];

export type Day = { date: string; count: number; level: number };

export type Calendar = {
  id: string;
  label: string;
  user?: string;
  total: number;
  days: Day[];
};

async function fetchCalendar({ user, label }: (typeof accounts)[number]): Promise<Calendar> {
  const res = await fetch(`https://github.com/users/${user}/contributions`, {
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
  const days = [...html.matchAll(/<td[^>]*data-date="[^>]*>/g)]
    .map(([td]) => ({
      date: td.match(/data-date="([^"]+)"/)![1],
      level: Number(td.match(/data-level="(\d)"/)![1]),
      count: counts.get(td.match(/\sid="([^"]+)"/)![1]) ?? 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  // Fail rather than publish an empty graph if GitHub changes its markup.
  if (days.length < 300 || counts.size < 300) {
    throw new Error(`Could not read the contribution graph for ${user}`);
  }
  return { id: user, label, user, days, total: days.reduce((sum, d) => sum + d.count, 0) };
}

function combine(calendars: Calendar[]): Calendar {
  const byDate = new Map<string, number>();
  for (const { days } of calendars) {
    for (const d of days) byDate.set(d.date, (byDate.get(d.date) ?? 0) + d.count);
  }
  const sorted = [...byDate].sort(([a], [b]) => a.localeCompare(b));
  // Shade by quartile of the active days, so one very busy day doesn't wash out the rest.
  const active = sorted.map(([, n]) => n).filter(Boolean);
  active.sort((a, b) => a - b);
  const quartile = (q: number) => active[Math.floor(active.length * q)] ?? 0;
  const [q1, q2, q3] = [quartile(0.25), quartile(0.5), quartile(0.75)];
  const days = sorted.map(([date, count]) => ({
    date,
    count,
    level: !count ? 0 : count <= q1 ? 1 : count <= q2 ? 2 : count <= q3 ? 3 : 4,
  }));
  return { id: "all", label: "All accounts", days, total: active.reduce((a, b) => a + b, 0) };
}

export async function getContributions() {
  const each = await Promise.all(accounts.map(fetchCalendar));
  const all = combine(each);

  let streak = 0;
  let longestStreak = 0;
  for (const day of all.days) {
    streak = day.count ? streak + 1 : 0;
    longestStreak = Math.max(longestStreak, streak);
  }

  return {
    calendars: [all, ...each],
    activeDays: all.days.filter((d) => d.count).length,
    longestStreak,
    busiestDay: Math.max(...all.days.map((d) => d.count)),
  };
}
