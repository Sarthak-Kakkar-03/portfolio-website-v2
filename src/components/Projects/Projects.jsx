import { useId, useState } from "react";
import projects from "../../data/projects/projects.json";
import { ExternalIcon, GitHubIcon, PlusIcon } from "../ui/icons";

const FEATURED = [
  "PawtoGrader",
  "Retrieval-as-a-Service (RaaS)",
  "AI Powered Communication Assistant",
];

// Logos and icons sit inside the frame; screenshots and artwork fill it.
const CONTAIN = new Set([
  "/assets/projects/pawtograder.webp",
  "/assets/projects/pl.webp",
  "/assets/projects/project.webp",
]);

const featured = FEATURED.map((t) =>
  projects.find((p) => p.title === t),
).filter(Boolean);
const others = projects.filter((p) => !FEATURED.includes(p.title));

function ProjectLinks({ project, compact = false }) {
  const links = [
    project.demo && {
      href: project.demo,
      label: "Live demo",
      icon: <ExternalIcon size={16} />,
    },
    project.source && {
      href: project.source,
      label: "Source code",
      icon: <GitHubIcon size={16} />,
    },
    project.paper && {
      href: project.paper,
      label: "Read the paper",
      icon: <ExternalIcon size={16} />,
    },
  ].filter(Boolean);
  if (!links.length) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {links.map(({ href, label, icon }, i) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${i === 0 && !compact ? "btn-primary" : "btn-quiet"} !px-4 !py-2 text-sm`}
          >
            {icon}
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

const Tags = ({ items, limit = Infinity }) => {
  const shown = items.slice(0, limit);
  const hidden = items.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Skills">
      {shown.map((s) => (
        <li key={s} className="tag">
          {s}
        </li>
      ))}
      {hidden > 0 && <li className="tag border-dashed">+{hidden} more</li>}
    </ul>
  );
};

function ProjectImage({ src, className = "" }) {
  const contain = CONTAIN.has(src);
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-rule ${contain ? "bg-white" : "bg-raised"} ${className}`}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        className={`h-full w-full ${contain ? "object-contain p-10" : "object-cover"}`}
      />
    </div>
  );
}

function FeaturedProject({ project }) {
  const [lead, ...rest] = project.details;
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const shown = open ? rest : rest.slice(0, 2);

  return (
    <article className="grid gap-8 border-t border-rule py-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12">
      <ProjectImage
        src={project.imageSrc}
        className="aspect-[16/10] lg:col-span-5"
      />
      <div className="lg:col-span-7">
        <h3 className="text-2xl font-semibold tracking-heading sm:text-[1.75rem]">
          {project.title}
        </h3>
        <p className="mt-3 text-[1.05rem] leading-relaxed sm:text-lg">{lead}</p>

        <ul id={panelId} className="mt-5 space-y-2.5">
          {shown.map((d) => (
            <li
              key={d}
              className="flex gap-3 text-[0.95rem] leading-relaxed text-ink/85"
            >
              <span
                aria-hidden="true"
                className="mt-[0.75em] h-px w-3 shrink-0 bg-accent"
              />
              <span>{d}</span>
            </li>
          ))}
        </ul>
        {rest.length > 2 && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="mt-3 rounded text-sm font-medium text-accent hover:underline"
          >
            {open ? "Show less" : `Show ${rest.length - 2} more`}
          </button>
        )}

        <div className="mt-6">
          <Tags items={project.skills} limit={open ? Infinity : 8} />
        </div>
        <div className="mt-7">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <li className="border-b border-rule">
      <h4>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="group flex w-full items-start gap-5 py-6 text-left"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-semibold transition-colors group-hover:text-accent">
              {project.title}
            </span>
            {!open && (
              <span className="mt-1 line-clamp-1 text-[0.95rem] text-muted">
                {project.details[0]}
              </span>
            )}
          </span>
          <span
            aria-hidden="true"
            className={`mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rule transition-transform duration-300 ${
              open ? "rotate-45" : ""
            }`}
          >
            <PlusIcon size={16} />
          </span>
        </button>
      </h4>

      <div
        id={panelId}
        role="region"
        aria-label={project.title}
        hidden={!open}
        className="pb-8"
      >
        <div className="panel-in grid gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <ul className="space-y-2.5">
              {project.details.map((d) => (
                <li key={d} className="flex gap-3 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-[0.8em] h-px w-3 shrink-0 bg-accent"
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Tags items={project.skills} />
            </div>
            <div className="mt-6">
              <ProjectLinks project={project} compact />
            </div>
          </div>
          <ProjectImage
            src={project.imageSrc}
            className="aspect-[4/3] md:col-span-4"
          />
        </div>
      </div>
    </li>
  );
}

export default function Projects() {
  return (
    <>
      <div>
        {featured.map((p) => (
          <FeaturedProject key={p.title} project={p} />
        ))}
      </div>

      <h3 className="mt-20 text-xl font-semibold tracking-heading">
        More projects
      </h3>
      <ul className="mt-4 border-t border-rule">
        {others.map((p) => (
          <ProjectRow key={p.title} project={p} />
        ))}
      </ul>
    </>
  );
}
