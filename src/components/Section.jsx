/**
 * Page section with the shared content width and vertical rhythm.
 * `title` renders the section heading; `intro` an optional line under it.
 */
export default function Section({
  id,
  title,
  intro,
  className = "",
  children,
}) {
  const headingId = title ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`mx-auto w-full max-w-page px-5 py-20 sm:px-8 lg:py-28 ${className}`}
    >
      {title && (
        <header className="mb-10 max-w-prose lg:mb-14">
          <h2
            id={headingId}
            className="text-3xl font-semibold tracking-heading sm:text-4xl"
          >
            {title}
          </h2>
          {intro && <p className="mt-3 text-lg text-muted">{intro}</p>}
        </header>
      )}
      {children}
    </section>
  );
}
