type DateInput = string | number | Date;

const toDate = (d: DateInput) => (d instanceof Date ? d : new Date(d));

/** Date and time in the user's language ("2 de dez. de 2026, 14:05"); `long` adds seconds and time zone (audit). "" for an invalid date. */
export function formatDateTime(date: DateInput, locale: string, opts: { long?: boolean } = {}): string {
  const d = toDate(date);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString(locale, { dateStyle: "medium", timeStyle: opts.long ? "long" : "short" });
}

const STEPS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60],
];

/** "há 3 horas", "em 2 semanas"; under a minute it is "agora". Pure: pass `now` to pin the clock. "" for an invalid date. */
export function relativeTime(date: DateInput, locale: string, now: number = Date.now()): string {
  const t = toDate(date).getTime();
  if (Number.isNaN(t)) return "";
  const secs = (t - now) / 1000;
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const step = STEPS.find(([, s]) => Math.abs(secs) >= s);
  return step ? rtf.format(Math.round(secs / step[1]), step[0]) : rtf.format(0, "second");
}

const BYTE_UNITS = ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte"];

/** 1536 → "1,5 kB" (binary steps, at most one decimal). */
export function formatBytes(n: number, locale: string): string {
  let i = 0;
  while (Math.abs(n) >= 1024 && i < BYTE_UNITS.length - 1) { n /= 1024; i++; }
  return new Intl.NumberFormat(locale, { style: "unit", unit: BYTE_UNITS[i], unitDisplay: "short", maximumFractionDigits: i ? 1 : 0 }).format(n);
}

const DURATION_UNITS: [string, number][] = [["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]];

/** 3725 → "1 h 2 min": the two largest non-zero units, rounded to whole seconds. */
export function formatDuration(seconds: number, locale: string): string {
  let rest = Math.max(0, Math.round(seconds));
  const parts: string[] = [];
  for (const [unit, size] of DURATION_UNITS) {
    const n = Math.floor(rest / size);
    rest -= n * size;
    if (n && parts.length < 2) parts.push(new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "short" }).format(n));
    else if (parts.length) break; // keep the units adjacent: "1 h 2 min", never "1 h 5 s"
  }
  return parts.join(" ") || new Intl.NumberFormat(locale, { style: "unit", unit: "second", unitDisplay: "short" }).format(0);
}
