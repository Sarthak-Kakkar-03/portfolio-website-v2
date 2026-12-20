import { CURRENT_ROLE } from "../../lib/experience";
import { SITE } from "../../lib/site";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "../ui/icons";
import LetterCollision from "./LetterExplosion/LetterCollision";

const iconLink =
  "grid h-11 w-11 place-items-center rounded-full border border-rule text-muted transition-colors hover:border-ink hover:text-ink";

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden"
    >
      <div className="mx-auto flex max-w-page flex-col justify-between gap-20 px-5 pb-10 pt-16 sm:px-8 sm:gap-28 lg:min-h-[calc(100svh-4rem)] lg:gap-16 lg:pt-24">
        <div>
          <h1
            className="hero-in text-[clamp(3.25rem,10vw,8rem)] font-bold leading-[0.92] tracking-display"
            style={{ "--d": "0ms" }}
          >
            {SITE.name}
          </h1>

          <p
            className="hero-in mt-7 max-w-2xl text-xl leading-snug text-ink sm:text-2xl"
            style={{ "--d": "90ms" }}
          >
            {SITE.tagline}
          </p>

          <div
            className="hero-in mt-5 space-y-1 text-[0.95rem] text-muted"
            style={{ "--d": "160ms" }}
          >
            {CURRENT_ROLE && (
              <p>
                <span className="font-medium text-ink">
                  {CURRENT_ROLE.position} at {CURRENT_ROLE.companyName}
                </span>
                {CURRENT_ROLE.location && `, ${CURRENT_ROLE.location}`}
              </p>
            )}
            <p>
              {SITE.education.degreeShort}, {SITE.education.school}, Class of{" "}
              {SITE.education.classOf}
            </p>
          </div>

          <div
            className="hero-in mt-10 flex flex-wrap items-center gap-3"
            style={{ "--d": "230ms" }}
          >
            <a href={`mailto:${SITE.email}`} className="btn-primary">
              <MailIcon size={18} />
              Email me
            </a>
            <a
              href={SITE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-quiet"
            >
              <FileIcon size={18} />
              Résumé
            </a>
            <span className="mx-1 hidden h-6 w-px bg-rule sm:block" />
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className={iconLink}
            >
              <GitHubIcon />
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className={iconLink}
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>

        <div className="hero-in" style={{ "--d": "380ms" }}>
          <LetterCollision />
        </div>
      </div>
    </section>
  );
}
