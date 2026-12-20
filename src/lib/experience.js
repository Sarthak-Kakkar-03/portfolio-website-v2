import certifications from "../data/certifications.json";
import experience from "../data/experience/experience.json";

export const EXPERIENCE = experience;

const MONTHS = {
  january: "Jan",
  february: "Feb",
  march: "Mar",
  april: "Apr",
  may: "May",
  june: "Jun",
  july: "Jul",
  august: "Aug",
  september: "Sep",
  october: "Oct",
  november: "Nov",
  december: "Dec",
};

const shortMonth = (part) =>
  part.trim().replace(/^([A-Za-z]+)/, (m) => MONTHS[m.toLowerCase()] ?? m);

/** "January 2026 - June 2026" → "Jan 2026 – Jun 2026" */
export function formatDuration(duration) {
  return duration
    .split(/\s+-\s+/)
    .map(shortMonth)
    .join(" – ");
}

/** The year a role started, for compact lists. */
export function startYear(duration) {
  const match = duration.match(/\d{4}/);
  return match ? match[0] : "";
}

/**
 * Opening sentences of a recommendation, kept under roughly `max` characters,
 * for previews. The full text is shown on the role's own page.
 */
export function excerpt(text, max = 220) {
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  let out = "";
  for (const s of sentences) {
    if (out && (out + s).length > max) break;
    out += s;
  }
  out = out.trim();
  return out.length < text.trim().length ? out.replace(/[.!?]$/, "…") : out;
}

/** The recommendation with the most quotable opening, if any. */
export function featuredRecommendation(exp) {
  const recs = exp.recommendations ?? [];
  if (!recs.length) return null;
  const firstLen = (r) =>
    (r.content.match(/^[^.!?]+[.!?]/)?.[0] ?? r.content).length;
  return [...recs].sort((a, b) => firstLen(a) - firstLen(b))[0];
}

/** Neighbouring roles in the list (which is ordered newest first). */
export function neighbours(id) {
  const i = EXPERIENCE.findIndex((e) => e.id === id);
  return {
    newer: i > 0 ? EXPERIENCE[i - 1] : null,
    older: i >= 0 && i < EXPERIENCE.length - 1 ? EXPERIENCE[i + 1] : null,
  };
}

/** "Momentuum blue at Coforge", or just the company when there is no team. */
export function companyLine(exp) {
  return exp.team ? `${exp.team} at ${exp.companyName}` : exp.companyName;
}

const MONTH_INDEX = Object.values(MONTHS);

/** "Nov 2026" or "November 2026" → a sortable number, or NaN. */
function monthValue(text) {
  const [month, year] = shortMonth(text).split(/\s+/);
  const m = MONTH_INDEX.indexOf(month);
  return m < 0 || !year ? NaN : Number(year) * 12 + m;
}

/**
 * Certifications issued while a current role has been running, matched by
 * date alone. Past roles return none.
 */
export function credentialsDuring(exp) {
  if (!exp.current) return [];
  const start = monthValue(exp.duration.split(/\s+-\s+/)[0]);
  return certifications.filter((c) => monthValue(c.issued) >= start);
}

/** The role marked `"current": true` in experience.json, if any. */
export const CURRENT_ROLE = EXPERIENCE.find((e) => e.current) ?? null;

/** "October 2026 - Present" → "Oct 2026" */
export function startLabel(exp) {
  return formatDuration(exp.duration).split(" – ")[0];
}
