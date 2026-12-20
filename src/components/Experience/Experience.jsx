import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  EXPERIENCE,
  companyLine,
  credentialsDuring,
  excerpt,
  featuredRecommendation,
  formatDuration,
  startYear,
} from "../../lib/experience";
import { ArrowRightIcon } from "../ui/icons";
import CompanyLogo from "./CompanyLogo";
import { CredentialStrip, CurrentBadge, Placeholder } from "./CurrentRole";

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

function Preview({ exp }) {
  const rec = featuredRecommendation(exp);
  const highlights = exp.achievements.slice(0, 3);
  const credentials = credentialsDuring(exp);

  return (
    <div className="panel-in flex h-full flex-col">
      <div className="flex items-start gap-4">
        <CompanyLogo src={exp.logoPath} />
        <div className="min-w-0">
          <h3 className="text-2xl font-semibold leading-tight tracking-heading">
            {exp.position}
          </h3>
          <p className="mt-1 text-ink/80">{companyLine(exp)}</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm tabular-nums text-muted">
            {formatDuration(exp.duration)}
            {exp.current && <CurrentBadge />}
          </p>
        </div>
      </div>

      <p className="mt-6 leading-relaxed">{exp.description}</p>

      <h4 className="mt-7 text-sm font-semibold text-accent">Highlights</h4>
      {highlights.length > 0 ? (
        <ul className="mt-3 space-y-2.5">
          {highlights.map((a) => (
            <li key={a} className="flex gap-3 text-[0.95rem] leading-relaxed">
              <span
                aria-hidden="true"
                className="mt-[0.7em] h-px w-3 shrink-0 bg-accent"
              />
              <span>{a}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-3">
          <Placeholder exp={exp} />
        </div>
      )}

      {credentials.length > 0 && (
        <>
          <h4 className="mt-7 text-sm font-semibold text-accent">
            Credentials earned in this role
          </h4>
          <div className="-ml-1 mt-2">
            <CredentialStrip credentials={credentials} />
          </div>
        </>
      )}

      {rec && (
        <figure className="mt-8 rounded-r-xl border-l-2 border-warm bg-warm-soft/60 py-4 pl-5 pr-5">
          <blockquote className="text-[1.05rem] leading-relaxed text-ink">
            “{excerpt(rec.content)}”
          </blockquote>
          <figcaption className="mt-3 flex items-center gap-3 text-sm">
            {rec.image && (
              <img
                src={rec.image}
                alt=""
                loading="lazy"
                className="h-9 w-9 rounded-full object-cover"
              />
            )}
            <span>
              <span className="font-medium">{rec.name}</span>
              <span className="block text-muted">{rec.position}</span>
            </span>
          </figcaption>
        </figure>
      )}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
        <Link to={`/experience/${exp.id}`} className="btn-primary">
          Read the full story
          <ArrowRightIcon size={18} />
        </Link>
        <p className="text-sm text-muted">
          {exp.achievements.length > 0
            ? plural(exp.achievements.length, "achievement")
            : plural(credentials.length, "credential")}
          {exp.recommendations.length > 0 && (
            <>
              ,{" "}
              <span className="font-medium text-warm-ink">
                {plural(exp.recommendations.length, "recommendation")}
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

/** Desktop: roles as a vertical tab list with a preview panel. */
function SplitView() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef([]);
  const exp = EXPERIENCE[selected];

  const onKeyDown = (e) => {
    const last = EXPERIENCE.length - 1;
    const next =
      e.key === "ArrowDown"
        ? Math.min(selected + 1, last)
        : e.key === "ArrowUp"
          ? Math.max(selected - 1, 0)
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="hidden gap-10 lg:grid lg:grid-cols-12">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Roles"
        className="col-span-5 flex flex-col self-start border-t border-rule lg:sticky lg:top-24"
        onKeyDown={onKeyDown}
      >
        {EXPERIENCE.map((item, i) => {
          const active = i === selected;
          return (
            <button
              key={item.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`exp-tab-${item.id}`}
              aria-selected={active}
              aria-controls="exp-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setSelected(i)}
              className={`group relative flex items-center gap-4 border-b border-rule py-5 pl-5 pr-4 text-left transition-colors ${
                active ? "bg-accent-soft" : "hover:bg-raised/60"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-0.5 transition-colors ${
                  active ? "bg-accent" : "bg-transparent"
                }`}
              />
              <span className="min-w-0 flex-1">
                <span
                  className={`block font-semibold ${active ? "text-ink" : "text-ink/80"}`}
                >
                  {companyLine(item)}
                </span>
                <span className="mt-0.5 block truncate text-sm text-muted">
                  {item.position}
                </span>
              </span>
              {item.current ? (
                <CurrentBadge />
              ) : (
                <span className="text-sm tabular-nums text-muted">
                  {startYear(item.duration)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        id="exp-panel"
        role="tabpanel"
        aria-labelledby={`exp-tab-${exp.id}`}
        className="col-span-7 rounded-2xl border border-rule bg-raised p-8 xl:p-10"
      >
        <Preview key={exp.id} exp={exp} />
      </div>
    </div>
  );
}

/** Mobile and tablet: each role links straight to its page. */
function ListView() {
  return (
    <ul className="border-t border-rule lg:hidden">
      {EXPERIENCE.map((exp) => (
        <li key={exp.id} className="border-b border-rule">
          <Link
            to={`/experience/${exp.id}`}
            className="flex gap-4 py-6 transition-colors"
          >
            <CompanyLogo src={exp.logoPath} size="sm" />
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">{companyLine(exp)}</span>
                {exp.current ? (
                  <CurrentBadge />
                ) : (
                  <span className="text-sm tabular-nums text-muted">
                    {startYear(exp.duration)}
                  </span>
                )}
              </span>
              <span className="mt-0.5 block text-sm text-muted">
                {exp.position}
              </span>
              <span className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed">
                {exp.description}
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Read the full story
                <ArrowRightIcon size={16} />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <>
      <SplitView />
      <ListView />
    </>
  );
}
