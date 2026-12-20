"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const dockItems = [
  { id: "hero", label: "Home", icon: "bi-house-door" },
  { id: "about", label: "About", icon: "bi-person" },
  { id: "resume", label: "Resume", icon: "bi-briefcase" },
  { id: "skills", label: "Skills", icon: "bi-sliders" },
  { id: "portfolio", label: "Portfolio", icon: "bi-grid" },
  { id: "services", label: "Services", icon: "bi-code-slash" },
  { id: "contact", label: "Contact", icon: "bi-envelope" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScrollSpy = () => {
      if (pathname !== "/") return;
      const sections = document.querySelectorAll("section");
      let currentSection = activeSection;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom >= 140) {
          currentSection = section.id;
        }
      });

      if (currentSection !== activeSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
    };
  }, [activeSection, pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollToSection = (
    e: React.MouseEvent<HTMLElement>,
    sectionId: string
  ) => {
    e.preventDefault();

    if (pathname !== "/") {
      router.push("/");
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
    <>
      <header className={`header-modern ${scrolled ? "header-scrolled" : ""}`}>
        <div className="nav-container">
          <Link href="/" className="logo-modern">
            Talha Khalil
          </Link>

          <div className="status-badge">
            <span className="dot" aria-hidden="true"></span>
            <span>Rawalpindi, Pakistan</span>
          </div>
        </div>
      </header>

      <nav className="bottom-dock" aria-label="Section navigation">
        <button
          type="button"
          className="dock-logo-container"
          onClick={(e) => handleScrollToSection(e, "hero")}
          title="Scroll to Top"
          aria-label="Scroll to Top"
          style={{ border: "none" }}
        >
          TK
        </button>

        <div className="dock-divider" aria-hidden="true"></div>

        {dockItems.map((item) => (
          <div key={item.id} className="dock-item-wrapper">
            <button
              type="button"
              className={`dock-btn ${
                activeSection === item.id && pathname === "/" ? "active" : ""
              }`}
              onClick={(e) => handleScrollToSection(e, item.id)}
              aria-label={item.label}
              aria-current={
                activeSection === item.id && pathname === "/" ? "true" : undefined
              }
            >
              <i className={`bi ${item.icon}`} aria-hidden="true"></i>
            </button>
            <span className="dock-tooltip">{item.label}</span>
          </div>
        ))}
      </nav>
    </>
  );
}
