"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Typed from "typed.js";
import MyProfile from "@/assets/img/MyProfile.jpg";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const typedRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!typedRef.current) return;

    const typed = new Typed(typedRef.current, {
      strings: [
        "Frontend Developer",
        "React.js Developer",
        "Next.js Developer",
        "UI Developer",
        "Web Developer",
      ],
      typeSpeed: 80,
      backSpeed: 40,
      backDelay: 1500,
      loop: true,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      window.scrollTo({
        top: contactSection.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="hero" className="hero-modern">
      <div className="container d-flex flex-column align-items-center">
        <div className="hero-avatar-wrapper" data-aos="zoom-in">
          <Image
            src={MyProfile}
            alt="Talha Khalil"
            className="hero-avatar"
            width={110}
            height={110}
            priority
          />
          <div className="hero-wave" aria-hidden="true">
            👋
          </div>
        </div>

        <div className="hero-badge" data-aos="fade-up" data-aos-delay="100">
          <span>Creating dynamic, user-centric web applications</span>
        </div>

        <h1 className="hero-title" data-aos="fade-up" data-aos-delay="200">
          Hi, I am{" "}
          <span style={{ color: "var(--accent)", fontWeight: "800" }}>
            Talha Khalil
          </span>
        </h1>

        <div className="hero-subtitle" data-aos="fade-up" data-aos-delay="300">
          <span
            ref={typedRef}
            style={{ color: "var(--text-secondary)", fontWeight: "500" }}
          ></span>
        </div>

        <div className="hero-ctas" data-aos="fade-up" data-aos-delay="400">
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="btn-premium-primary"
          >
            Let&apos;s Talk{" "}
            <i
              className="bi bi-chat-text-fill"
              style={{ fontSize: "14px" }}
              aria-hidden="true"
            ></i>
          </a>
          <a href="/Resume.pdf" download className="btn-premium-secondary">
            Download CV{" "}
            <i
              className="bi bi-download"
              style={{ fontSize: "14px" }}
              aria-hidden="true"
            ></i>
          </a>
        </div>

        <div className="hero-socials" data-aos="fade-up" data-aos-delay="500">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-btn"
            aria-label="GitHub Profile"
          >
            <i className="bi bi-github" aria-hidden="true"></i>
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social-btn"
            aria-label="LinkedIn Profile"
          >
            <i className="bi bi-linkedin" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
