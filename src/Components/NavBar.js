import React, { useEffect, useState } from "react";
import { Nav, Navbar, NavDropdown, Container } from "react-bootstrap";
import { HashLink } from "react-router-hash-link";
import { useLocation } from "react-router-dom";
import backgroundImage from "../assets/background.png";
import Pdf from "../assets/Murthy_CV.pdf";
import "./NavBar.css";

const pageLinks = [
  { label: "About Me", to: "/#about-me", id: "about-me" },
  { label: "Education", to: "/#education", id: "education" },
  { label: "Research", to: "/#research", id: "research" },
  { label: "Publications", to: "/#publications", id: "publications" },
  { label: "Contact Me", to: "/#contact-me", id: "contact-me" },
];

const topicPaths = [
  "/investigating-structural-dynamics",
  "/identifying-chemical-impurities",
  "/probing-quantum-phenomena",
];

const pageTitles = {
  "/publications": "Publications | Akshay Murthy",
  "/research-group": "Research Group | Akshay Murthy",
  "/investigating-structural-dynamics":
    "Investigating Structural Dynamics | Akshay Murthy",
  "/identifying-chemical-impurities":
    "Identifying Chemical Impurities | Akshay Murthy",
  "/probing-quantum-phenomena": "Probing Quantum Phenomena | Akshay Murthy",
};
const homeTitle = "Akshay Murthy | Scientist and Group Leader, Fermilab";

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
  </svg>
);

const MoonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const NavBar = ({ theme, onToggleTheme }) => {
  const [expanded, setExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const closeMenu = () => setTimeout(() => setExpanded(false), 150);
  const nextTheme = theme === "dark" ? "light" : "dark";

  // Page title per route
  useEffect(() => {
    document.title = pageTitles[pathname] || homeTitle;
  }, [pathname]);

  // Highlight the home-page section currently in view
  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return undefined;
    }
    const update = () => {
      let current = "";
      pageLinks.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      });
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) current = "contact-me";
      setActiveSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isHome]);

  const cls = (active) => "hashlink" + (active ? " active" : "");

  return (
    <>
      <Navbar
        sticky="top"
        expand="xl"
        bg="dark"
        variant="dark"
        expanded={expanded}
      >
        <Container>
          <Navbar.Brand href="/">Akshay Murthy</Navbar.Brand>
          <button
            type="button"
            className="themeToggle d-xl-none ms-auto me-2"
            onClick={onToggleTheme}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <Navbar.Toggle
            aria-controls="responsive-navbar-nav"
            className="fas fa-bars"
            onClick={() => setExpanded(expanded ? false : "expanded")}
          />
          <Navbar.Collapse
            id="responsive-navbar-nav"
            style={{ position: "static" }}
          >
            <Nav className="me-auto">
              {pageLinks.map(({ label, to, id }) => (
                <HashLink
                  smooth
                  key={to}
                  to={to}
                  className={cls(activeSection === id)}
                  aria-current={activeSection === id ? "true" : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </HashLink>
              ))}
            </Nav>
            <Nav className="align-items-xl-center">
              <NavDropdown
                title="Research Topics"
                id="collasible-nav-dropdown"
                className={cls(topicPaths.includes(pathname))}
              >
                <NavDropdown.Item
                  href="/investigating-structural-dynamics"
                  id="dropdownItems"
                >
                  Investigating Structural Dynamics
                </NavDropdown.Item>
                <NavDropdown.Item
                  href="/identifying-chemical-impurities"
                  id="dropdownItems"
                >
                  Identifying Chemical Impurities
                </NavDropdown.Item>
                <NavDropdown.Item
                  href="/probing-quantum-phenomena"
                  id="dropdownItems"
                >
                  Probing Quantum Phenomena
                </NavDropdown.Item>
              </NavDropdown>
              <Nav.Link
                href="/research-group"
                className={cls(pathname === "/research-group")}
              >
                Meet The Group
              </Nav.Link>
              <Nav.Link
                href="/publications"
                className={cls(pathname === "/publications")}
              >
                Publication List
              </Nav.Link>
              <button
                type="button"
                className="themeToggle d-none d-xl-inline-flex"
                onClick={onToggleTheme}
                aria-label={`Switch to ${nextTheme} mode`}
                title={`Switch to ${nextTheme} mode`}
              >
                {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              </button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <div
        className="p-5 text-center bg-image siteHero"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          height: isHome ? 380 : 150,
        }}
      >
        <div className="mask">
          <div className="d-flex justify-content-center align-items-center h-100">
            <div className="text-white">
              {isHome ? (
                <>
                  <h1 className="mb-3">Quantum Microscopy and Spectroscopy</h1>
                  <h4 className="mb-4">
                    Developing Structure-Processing-Property Relationships in
                    Quantum Materials
                  </h4>
                  <a
                    className="btn btn-outline-light btn-lg"
                    href={Pdf}
                    role="button"
                  >
                    Curriculum vitae
                  </a>
                </>
              ) : (
                <>
                  <h2 className="mb-1" style={{ fontSize: "1.6rem" }}>
                    Quantum Microscopy and Spectroscopy
                  </h2>
                  <p className="mb-0" style={{ color: "rgba(255,255,255,.8)" }}>
                    Developing Structure-Processing-Property Relationships in
                    Quantum Materials
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;
