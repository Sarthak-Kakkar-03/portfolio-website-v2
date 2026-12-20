import site from "../data/site.json";

// Name, contact details, links and education, from src/data/site.json.
export const SITE = site;

// Sections on the home page, in page order. Used by the header and footer.
export const NAV_SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
