import { SITE } from "../../lib/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../ui/icons";

const links = [
  { href: `mailto:${SITE.email}`, label: "Email", icon: <MailIcon /> },
  { href: SITE.github, label: "GitHub", icon: <GitHubIcon /> },
  { href: SITE.linkedin, label: "LinkedIn", icon: <LinkedInIcon /> },
];

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-page flex-col-reverse items-start justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <ul className="flex items-center gap-1">
          {links.map(({ href, label, icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-raised hover:text-ink"
              >
                {icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
