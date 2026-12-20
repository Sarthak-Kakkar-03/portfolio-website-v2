import { useEffect } from "react";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  useLocation,
} from "react-router-dom";
import Header from "./components/header/header";
import Footer from "./components/Footer/Footer";
import Section from "./components/Section";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import ExperiencePage from "./components/Experience/ExperiencePage";
import Projects from "./components/Projects/Projects";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact/Contact";

/**
 * On navigation: scroll to the hash target if there is one (retrying while
 * the page lays out), otherwise start the new page at the top.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    let tries = 0;
    let frame;
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) el.scrollIntoView({ block: "start" });
      else if (tries++ < 30) frame = requestAnimationFrame(go);
    };
    frame = requestAnimationFrame(go);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

function Layout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Section id="experience" title="Experience">
        <Experience />
      </Section>
      <Section id="certifications" title="Certifications">
        <Certifications />
      </Section>
      <Section id="projects" title="Projects">
        <Projects />
      </Section>
      <Section id="about" title="About">
        <About />
      </Section>
      <Section id="contact" title="Contact">
        <Contact />
      </Section>
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/experience/:id", element: <ExperiencePage /> },
      { path: "*", element: <ExperiencePage notFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
