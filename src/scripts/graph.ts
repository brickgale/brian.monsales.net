/** Contribution graph rendering, shared by the build (first view) and the browser (switching). */

export type Period = {
  id: string;
  label: string;
  /** First day, YYYY-MM-DD. */
  start: string;
  /** One list per account, one number per day from `start`. */
  counts: number[][];
};

export type Account = { user: string; label: string };

export const number = (n: number) => n.toLocaleString("en-US");
export const contributions = (n: number) => `${number(n)} contribution${n === 1 ? "" : "s"}`;

const monthName = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

export const dateAt = (start: string, index: number) =>
  new Date(Date.parse(start) + index * 86_400_000);

/** Daily numbers for one account, or all of them added together when `account` is -1. */
export const series = ({ counts }: Period, account: number) =>
  account < 0 ? counts[0].map((_, day) => sum(counts.map((list) => list[day]))) : counts[account];

export const totals = (period: Period) => {
  const each = period.counts.map(sum);
  return [sum(each), ...each];
};

export function stats(days: number[]) {
  let streak = 0;
  let longest = 0;
  for (const n of days) {
    streak = n ? streak + 1 : 0;
    longest = Math.max(longest, streak);
  }
  return [days.filter(Boolean).length, longest, Math.max(0, ...days)];
}

export function graphHtml(period: Period, account: number) {
  const days = series(period, account);
  // Rows run Sunday to Saturday, so a year starting midweek leaves a gap at the top.
  const offset = dateAt(period.start, 0).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  const columns = `grid-template-columns: repeat(${weeks}, minmax(10px, 1fr))`;

  // Shade by quartile of the active days, so one very busy day doesn't wash out the rest.
  const active = days.filter(Boolean).sort((a, b) => a - b);
  const [q1, q2, q3] = [0.25, 0.5, 0.75].map((q) => active[Math.floor(active.length * q)] ?? 0);
  const level = (n: number) => (!n ? 0 : n <= q1 ? 1 : n <= q2 ? 2 : n <= q3 ? 3 : 4);

  // One label above the first week of each month, skipping any that would collide.
  const labels: { week: number; text: string }[] = [];
  for (let week = 0; week < weeks; week++) {
    const first = Math.max(0, week * 7 - offset);
    if (first >= days.length) break;
    const text = monthName.format(dateAt(period.start, first));
    if (labels.at(-1)?.text === text) continue;
    if (labels.length && week - labels.at(-1)!.week < 3) labels.pop();
    labels.push({ week, text });
  }

  const months = labels
    .map((m) => `<span class="row-start-1 w-0" style="grid-column:${m.week + 1}">${m.text}</span>`)
    .join("");
  const cells = days
    .map((n, i) => {
      const row = i === 0 ? `;grid-row-start:${offset + 1}` : "";
      const week = Math.floor((i + offset) / 7);
      return `<span class="day" data-day="${i}" data-level="${level(n)}" style="--week:${week}${row}"></span>`;
    })
    .join("");

  return (
    `<div class="mb-2 grid gap-[3px] text-[11px] text-(--muted)" style="${columns}">${months}</div>` +
    `<div class="grid grid-flow-col grid-rows-7 gap-[3px]" style="${columns}">${cells}</div>`
  );
}
