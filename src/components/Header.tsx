"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const sectionLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isProjectsRoute = pathname.startsWith("/projects");

  useEffect(() => {
    const handleScrollSpy = () => {
      if (pathname !== "/") return;
      const sections = document.querySelectorAll("section[id]");
      let currentSection = "";

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom >= 140) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy);
    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
    };
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleScrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (pathname !== "/") {
      router.push(`/#${sectionId}`);
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
          window.scrollTo({
            top: section.offsetTop - 80,
            behavior: "smooth",
          });
        }
      }, 150);
    } else {
      const section = document.getElementById(sectionId);
      if (section) {
        window.scrollTo({
          top: section.offsetTop - 80,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <header className={`header-modern ${scrolled ? "header-scrolled" : ""}`}>
      <div className="nav-container">
        <Link href="/" className="logo-modern">
          Talha Khalil
        </Link>

        <nav className="nav-right-group" aria-label="Primary navigation">
          <ul
            id="primary-nav"
            className={`nav-menu-modern ${mobileMenuOpen ? "active" : ""}`}
          >
            <li>
              <Link
                href="/projects"
                className={`nav-link-modern ${isProjectsRoute ? "active" : ""}`}
                aria-current={isProjectsRoute ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                Work
              </Link>
            </li>
            {sectionLinks.map((item) => {
              const isActive = pathname === "/" && activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    className={`nav-link-modern ${isActive ? "active" : ""}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(e) => handleScrollToSection(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="mobile-nav-cv-item">
              <a
                href="/Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-nav-cv"
                onClick={() => setMobileMenuOpen(false)}
              >
                Download CV{" "}
                <i className="bi bi-download" aria-hidden="true"></i>
              </a>
            </li>
          </ul>

          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-nav-cv btn-nav-cv-desktop"
          >
            Download CV <i className="bi bi-download" aria-hidden="true"></i>
          </a>

          <button
            type="button"
            className="mobile-nav-toggle-modern"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <i
              className={`bi ${mobileMenuOpen ? "bi-x" : "bi-list"}`}
              aria-hidden="true"
            ></i>
          </button>
        </nav>
      </div>
    </header>
  );
}
