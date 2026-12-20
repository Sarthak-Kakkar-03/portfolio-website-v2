// Areas of work, with the tools named in each. Copy carried over from the
// previous About section.
const AREAS = [
  {
    title: "AI and machine learning",
    body: "Applying modern ML techniques to real-world problems, with experience training and fine-tuning models for performance and interpretability, and building LLM-powered applications.",
    tools: ["LangChain", "LangGraph"],
  },
  {
    title: "Backend development",
    body: "Designing and implementing scalable backend systems, with a focus on RESTful APIs, asynchronous architectures and database-driven workflows.",
    tools: ["Python", "Java", "C++"],
  },
  {
    title: "Frontend development",
    body: "Responsive, accessible interfaces built from modular component systems, with considered interactions and modern build tooling.",
    tools: ["React", "Tailwind CSS"],
  },
  {
    title: "Embedded software",
    body: "Hardware communication protocols including HID and Bluetooth, and an asynchronous architecture integrating multiple data collectors in a performance-sensitive system approved for medical research.",
    tools: ["HID", "Bluetooth LE"],
  },
];

export default function About() {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <figure className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
        <img
          src="/assets/about_img.png"
          alt="Portrait of Sarthak Kakkar"
          width="1024"
          height="1024"
          loading="lazy"
          className="aspect-[4/5] w-full max-w-sm rounded-2xl object-cover object-[50%_30%] lg:max-w-none"
        />
      </figure>

      <div className="lg:col-span-8">
        <p className="max-w-prose text-xl leading-relaxed text-ink sm:text-[1.35rem]">
          I am a software engineer with a focus on building end-to-end solutions
          that bridge specialized hardware systems and AI-driven workflows.
        </p>
        <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">
          My work has included developing a system certified for medical
          research on humans and creating an AI-powered code generation and
          auto-correction MVP that was presented to several companies. I have
          also contributed to academia as a teaching assistant for C++ and as a
          published author at the International Conference on Learning
          Representations (ICLR).
        </p>

        <dl className="mt-10 grid max-w-prose grid-cols-[auto_1fr] gap-x-8 gap-y-2 border-t border-rule pt-6 text-[0.95rem]">
          <dt className="text-muted">Education</dt>
          <dd>
            <a
              href="https://www.northeastern.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="link font-medium"
            >
              Northeastern University
            </a>
            <span className="block text-muted">
              Bachelor of Science in Computer Science, Class of 2026
            </span>
          </dd>
        </dl>

        <h3 className="mt-16 text-xl font-semibold tracking-heading">
          What I work on
        </h3>
        <ul className="mt-6 grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {AREAS.map((area) => (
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
