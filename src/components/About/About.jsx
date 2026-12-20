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
          src="/assets/profile.webp"
          alt="Portrait of Sarthak Kakkar"
          width="800"
          height="800"
          loading="lazy"
          className="aspect-[4/5] w-full max-w-sm rounded-2xl object-cover object-[50%_25%] lg:max-w-none"
        />
      </figure>

      <div className="lg:col-span-8">
        <p className="max-w-prose text-xl leading-relaxed text-ink sm:text-[1.35rem]">
          I studied Computer Science at Northeastern University and now work as
          an Associate Forward Deployed Engineer at Coforge. I’ve always been
          drawn to the way different layers of technology connect.
        </p>
        <div className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed text-muted">
          <p>
            Sometimes that looks like working close to the hardware, building
            embedded systems that stream raw sensor data in real time. Other
            times it means stepping back and designing AI workflows or web
            applications that bring everything together into something people
            can use.
          </p>
          <p>
            At the Movement NeuroScience Lab I worked on embedded systems that
            combined BLE stimulators and force sensors for human subject
            experiments. I rebuilt vendor APIs into modular asynchronous
            frameworks, reverse-engineered undocumented hardware, and automated
            the path from raw data to visualizations that clinicians could rely
            on in federally funded trials.
          </p>
          <p>
            I’ve also explored how AI can be put to work beyond prototypes.
            During my time at Wissen Infotech I created accelerators that
            shortened enterprise migration timelines, built feedback loops with
            LangChain and LangGraph that allowed pipelines to recover from
            errors, and benchmarked leading LLMs to guide adoption strategies.
            Earlier, as a Teaching Assistant for Programming in C++, I focused
            on helping over one hundred students understand challenging concepts
            like memory management, while improving the Linux workflows the
            course depended on. My first internship at Applify gave me a strong
            foundation in backend development through Java, JDBC, SQL, and
            test-driven code.
          </p>
          <p>
            Outside of formal roles I like to take on projects that mix research
            and creativity. I co-authored research published at ICLR on mapping
            typographic latent spaces with β-VAEs. I built and open-sourced a
            Python API for a smart squeeze ball now used in medical research
            labs. I also developed tools like an AI-powered communication
            assistant and a portfolio website that reflects my approach to both
            design and engineering.
          </p>
        </div>

        <dl className="mt-10 grid max-w-prose grid-cols-[auto_1fr] gap-x-8 gap-y-2 border-t border-rule pt-6 text-[0.95rem]">
          <dt className="text-muted">Currently</dt>
          <dd className="mb-3">
            <span className="font-medium">
              Associate Forward Deployed Engineer
            </span>
            <span className="block text-muted">
              Momentuum blue at Coforge, Princeton, New Jersey, since Oct 2026
            </span>
          </dd>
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
