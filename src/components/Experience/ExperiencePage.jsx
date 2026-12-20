import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  EXPERIENCE,
  companyLine,
  credentialsDuring,
  formatDuration,
  neighbours,
} from "../../lib/experience";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ExternalIcon,
  LinkedInIcon,
} from "../ui/icons";
import CompanyLogo from "./CompanyLogo";
import { CredentialList, CurrentBadge, Placeholder } from "./CurrentRole";

function NotFound() {
  return (
    <div className="mx-auto max-w-page px-5 py-32 sm:px-8">
      <h1 className="text-4xl font-semibold tracking-heading">
        Page not found
      </h1>
      <p className="mt-3 text-lg text-muted">
        This page doesn't exist or has moved.
      </p>
      <Link to="/#experience" className="btn-primary mt-8">
        <ArrowLeftIcon size={18} />
        Back to experience
      </Link>
    </div>
  );
}

const Block = ({ title, children }) => (
  <section className="border-t border-rule pt-8">
    <h2 className="text-xl font-semibold tracking-heading">{title}</h2>
    <div className="mt-5">{children}</div>
  </section>
);

const Bullets = ({ items, exp, empty }) =>
  items.length === 0 ? (
    <Placeholder exp={exp}>{empty}</Placeholder>
  ) : (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 leading-relaxed">
          <span
            aria-hidden="true"
            className="mt-[0.8em] h-px w-3 shrink-0 bg-accent"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );

function Recommendation({ rec }) {
  return (
    <figure className="rounded-2xl border border-rule border-t-warm bg-raised p-6 [border-top-width:3px] sm:p-8">
      <span
        aria-hidden="true"
        className="block h-6 font-serif text-5xl leading-none text-warm"
      >
        “
      </span>
      <blockquote className="mt-2 text-[1.05rem] leading-[1.75] sm:text-lg">
        {rec.content}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-rule pt-5">
        {rec.image ? (
          <img
            src={rec.image}
            alt=""
            loading="lazy"
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <span className="h-12 w-12 rounded-full bg-paper" />
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{rec.name}</span>
          <span className="block text-sm text-muted">
            {rec.position}
            {rec.relation && <>, {rec.relation.toLowerCase()}</>}
          </span>
        </span>
        {rec.linkedIn && (
          <a
            href={rec.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${rec.name} on LinkedIn`}
            title="LinkedIn"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-paper hover:text-ink"
          >
            <LinkedInIcon />
          </a>
        )}
      </figcaption>
    </figure>
  );
}

function RoleNav({ id }) {
  const { newer, older } = neighbours(id);
  if (!newer && !older) return null;
  const card =
    "group flex flex-1 flex-col gap-1 rounded-2xl border border-rule p-5 transition-colors hover:border-ink";
  return (
    <nav
      aria-label="Other roles"
      className="mt-20 flex flex-col gap-4 sm:flex-row"
    >
      {newer ? (
        <Link to={`/experience/${newer.id}`} className={card}>
          <span className="flex items-center gap-1.5 text-sm text-muted">
            <ArrowLeftIcon size={16} /> Later role
          </span>
          <span className="font-semibold">{newer.position}</span>
          <span className="text-sm text-muted">{companyLine(newer)}</span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
      {older ? (
        <Link
          to={`/experience/${older.id}`}
          className={`${card} sm:text-right`}
        >
          <span className="flex items-center gap-1.5 text-sm text-muted sm:justify-end">
            Earlier role <ArrowRightIcon size={16} />
          </span>
          <span className="font-semibold">{older.position}</span>
          <span className="text-sm text-muted">{companyLine(older)}</span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
    </nav>
  );
}

export default function ExperiencePage({ notFound = false }) {
  const { id } = useParams();
  const exp = notFound ? null : EXPERIENCE.find((x) => x.id === id);

  useEffect(() => {
    const previous = document.title;
    if (exp)
      document.title = `${exp.position}, ${exp.companyName} | Sarthak Kakkar`;
    return () => {
      document.title = previous;
    };
  }, [exp]);

  if (!exp) return <NotFound />;
  const credentials = credentialsDuring(exp);

  return (
    <article className="mx-auto max-w-page px-5 pb-24 pt-10 sm:px-8 lg:pt-14">
      <Link
        to="/#experience"
        className="inline-flex items-center gap-2 rounded text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeftIcon size={16} />
        All experience
      </Link>

      <header className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
        <CompanyLogo src={exp.logoPath} size="lg" />
        <div>
          <h1 className="text-balance text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.05] tracking-display">
            {/* Non-breaking hyphens keep words like "Co-op" together. */}
            {exp.position.replace(/-/g, "\u2011")}
          </h1>
          <p className="mt-2 text-lg text-ink/80">
            {companyLine(exp)}
            <span className="text-muted">, {formatDuration(exp.duration)}</span>
          </p>
          {exp.current && <CurrentBadge className="mt-3" />}
        </div>
      </header>

      <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-14 lg:col-span-8">
          <p className="text-xl leading-relaxed sm:text-[1.35rem]">
            {exp.description}
          </p>

          {credentials.length > 0 && (
            <Block title="Credentials earned in this role">
              <CredentialList credentials={credentials} />
            </Block>
          )}

          <Block title="Key achievements">
            <Bullets items={exp.achievements} exp={exp} />
          </Block>

          {exp.recommendations.length > 0 && (
            <Block
              title={
                exp.recommendations.length === 1
                  ? "Recommendation"
                  : "Recommendations"
              }
            >
              <div className="space-y-6">
                {exp.recommendations.map((rec) => (
                  <Recommendation key={rec.name} rec={rec} />
                ))}
              </div>
            </Block>
          )}

          <Block title="Responsibilities">
            <Bullets
              items={exp.responsibilities}
              exp={exp}
              empty="To be added."
            />
          </Block>
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-8 lg:sticky lg:top-24">
            <dl className="space-y-4 rounded-2xl border border-rule p-6 text-[0.95rem]">
              <div>
                <dt className="text-sm text-muted">Company</dt>
                <dd>
                  <a
                    href={exp.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex items-center gap-1.5 font-medium"
                  >
                    {exp.companyName}
                    <ExternalIcon size={14} />
                  </a>
                </dd>
              </div>
              {exp.team && (
                <div>
                  <dt className="text-sm text-muted">Team</dt>
                  <dd>
                    <a
                      href={exp.teamWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link inline-flex items-center gap-1.5 font-medium"
                    >
                      {exp.team}
                      <ExternalIcon size={14} />
                    </a>
                  </dd>
                </div>
              )}
              {exp.location && (
                <div>
                  <dt className="text-sm text-muted">Location</dt>
                  <dd className="font-medium">{exp.location}</dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-muted">Period</dt>
                <dd className="font-medium tabular-nums">
                  {formatDuration(exp.duration)}
                </dd>
              </div>
            </dl>

            <div>
              <h2 className="text-sm font-semibold text-muted">
                Technologies and skills
              </h2>
              {exp.technologies.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {exp.technologies.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-3">
                  <Placeholder exp={exp}>To be added.</Placeholder>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      <RoleNav id={exp.id} />
    </article>
  );
}
