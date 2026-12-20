import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV_SECTIONS, SITE } from "../../lib/site";
import { useTheme } from "../../lib/theme";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "../ui/icons";

/** Tracks which home-page section is currently in view. */
function useActiveSection(enabled) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    const els = NAV_SECTIONS.map(({ id }) =>
      document.getElementById(id),
    ).filter(Boolean);
    if (!els.length) return;

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const first = NAV_SECTIONS.find(({ id }) => visible.get(id));
        setActive(first ? first.id : null);
      },
      // A section counts as current while it crosses the upper-middle band.
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return active;
}

const Logo = () => (
  <img
    src="/assets/sk_icon.webp"
    alt=""
    width="40"
    height="32"
    // The monogram is silver: render it as a solid ink silhouette on light.
    className="h-8 w-auto brightness-0 dark:brightness-100"
  />
);

export default function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome);
  const { isDark, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and with Escape; lock page scroll.
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const themeLabel = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
          scrolled || !isHome
            ? "border-rule bg-paper/85"
            : "border-transparent bg-paper/0"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            to="/"
            className="flex items-center gap-3 rounded"
            aria-label={`${SITE.name}, home`}
            onClick={() => isHome && window.scrollTo({ top: 0 })}
          >
            <Logo />
            <span className="hidden whitespace-nowrap text-[0.95rem] font-semibold tracking-heading lg:inline">
              {SITE.name}
            </span>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    to={`/#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className={`rounded-full px-3.5 py-1.5 text-[0.95rem] transition-colors ${
                      active === id
                        ? "bg-accent-soft text-accent"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggle}
              aria-label={themeLabel}
              title={themeLabel}
              className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-raised hover:text-ink"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
            <a
              href={SITE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hidden !px-4 !py-2 md:inline-flex"
            >
              Résumé
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full md:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: outside <header>, whose backdrop-filter would trap position:fixed. */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-50 flex flex-col bg-paper transition-[opacity,visibility] duration-200 md:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <CloseIcon size={22} />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-5 pt-6">
          <ul className="flex flex-col">
            {NAV_SECTIONS.map(({ id, label }) => (
              <li key={id} className="border-b border-rule">
                <Link
                  to={`/#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 text-3xl font-semibold tracking-heading"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8 w-full"
          >
            View résumé
          </a>
        </nav>
      </div>
    </>
  );
}
