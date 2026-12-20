import { formatDuration } from "../../lib/experience";

/** Marks the role I'm in now. */
export function CurrentBadge({ className = "" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
      Current
    </span>
  );
}

/**
 * Stands in for a section with nothing in it yet, so a new role reads as
 * in progress rather than empty.
 */
export function Placeholder({ exp, children }) {
  const since = formatDuration(exp.duration).split(" – ")[0];
  return (
    <p className="rounded-xl border border-dashed border-rule px-5 py-4 text-[0.95rem] leading-relaxed text-muted">
      {children ?? `Still being written. I started this role in ${since}.`}
    </p>
  );
}

/** Badge images only, for the compact preview. */
export function CredentialStrip({ credentials }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {credentials.map((c) => (
        <li key={c.name}>
          <a
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            title={c.name}
            className="block rounded-lg p-1 transition-colors hover:bg-paper"
          >
            <img
              src={c.image}
              alt={c.name}
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 object-contain"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Badge, name and issue date, for the role's own page. */
export function CredentialList({ credentials }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {credentials.map((c) => (
        <li key={c.name}>
          <a
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full items-center gap-4 rounded-xl border border-rule p-4 transition-colors hover:border-accent"
          >
            <img
              src={c.image}
              alt=""
              width={56}
              height={56}
              loading="lazy"
              className="h-14 w-14 shrink-0 object-contain"
            />
            <span className="min-w-0">
              <span className="block text-[0.95rem] font-medium leading-snug">
                {c.name}
              </span>
              <span className="mt-0.5 block text-sm text-muted">
                {c.issuer},{" "}
                <span className="whitespace-nowrap">{c.issued}</span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
