import about from "../../data/about.json";
import { CURRENT_ROLE, companyLine, startLabel } from "../../lib/experience";
import { SITE } from "../../lib/site";

// All copy lives in src/data/about.json; the "Currently" line comes from the
// role marked current in experience.json.
export default function About() {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <figure className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
        <img
          src={about.portrait.src}
          alt={about.portrait.alt}
          width={about.portrait.width}
          height={about.portrait.height}
          loading="lazy"
          className="aspect-[4/5] w-full max-w-sm rounded-2xl object-cover object-[50%_25%] lg:max-w-none"
        />
      </figure>

      <div className="lg:col-span-8">
        <p className="max-w-prose text-xl leading-relaxed text-ink sm:text-[1.35rem]">
          {about.lead}
        </p>
        <div className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <dl className="mt-10 grid max-w-prose grid-cols-[auto_1fr] gap-x-8 gap-y-2 border-t border-rule pt-6 text-[0.95rem]">
          {CURRENT_ROLE && (
            <>
              <dt className="text-muted">Currently</dt>
              <dd className="mb-3">
                <span className="font-medium">{CURRENT_ROLE.position}</span>
                <span className="block text-muted">
                  {companyLine(CURRENT_ROLE)}
                  {CURRENT_ROLE.location && `, ${CURRENT_ROLE.location}`}, since{" "}
                  {startLabel(CURRENT_ROLE)}
                </span>
              </dd>
            </>
          )}
          <dt className="text-muted">Education</dt>
          <dd>
            <a
              href={SITE.education.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link font-medium"
            >
              {SITE.education.school}
            </a>
            <span className="block text-muted">
              {SITE.education.degree}, Class of {SITE.education.classOf}
            </span>
          </dd>
        </dl>

        <h3 className="mt-16 text-xl font-semibold tracking-heading">
          What I work on
        </h3>
        <ul className="mt-6 grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {about.areas.map((area) => (
            <li key={area.title} className="border-t border-rule pt-5">
              <h4 className="font-semibold">{area.title}</h4>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                {area.body}
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools">
                {area.tools.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
