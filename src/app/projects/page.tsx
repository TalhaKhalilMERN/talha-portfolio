import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { projectsData } from "@/data/projectsData";
import TechBadge from "@/components/TechBadge";
import { siteConfig } from "@/config/site";

const projectsTitle = `Projects | ${siteConfig.name}`;
const projectsDescription =
  "Production-ready web applications, SaaS platforms, and frontend engineering contributions by Talha Khalil.";

export const metadata: Metadata = {
  title: "Projects",
  description: projectsDescription,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: projectsTitle,
    description: projectsDescription,
    url: "/projects",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.jobTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: projectsTitle,
    description: projectsDescription,
    images: [siteConfig.ogImage],
  },
};

export default function ProjectsPage() {
  return (
    <div className="projects-page py-5">
      <section className="projects-hero text-center py-0">
        <div className="container" data-aos="fade-up">
          <Link
            href="/"
            className="project-card-link mb-4 d-inline-flex align-items-center gap-2"
            style={{ color: "var(--text-secondary)" }}
          >
            <i className="bi bi-arrow-left" aria-hidden="true"></i> Back to Home
          </Link>

          <h1
            className="mb-3"
            style={{
              fontSize: "42px",
              fontWeight: "800",
              fontFamily: "var(--font-heading)",
            }}
          >
            My Projects
          </h1>
          <p
            className="mb-5"
            style={{
              color: "var(--text-secondary)",
              fontSize: "18px",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Production-ready applications, local products, and technical
            contributions
          </p>

          <div
            className="row g-4 justify-content-center mb-5"
            style={{ maxWidth: "800px", margin: "0 auto" }}
          >
            <div className="col-12 col-sm-4">
              <div className="stat-card-modern p-3">
                <div className="stat-value" style={{ fontSize: "32px" }}>
                  10+
                </div>
                <div className="stat-label" style={{ fontSize: "11px" }}>
                  Apps Built
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-4">
              <div className="stat-card-modern p-3">
                <div className="stat-value" style={{ fontSize: "32px" }}>
                  20+
                </div>
                <div className="stat-label" style={{ fontSize: "11px" }}>
                  Technologies
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-4">
              <div className="stat-card-modern p-3">
                <div className="stat-value" style={{ fontSize: "32px" }}>
                  1+ Year
                </div>
                <div className="stat-label" style={{ fontSize: "11px" }}>
                  Experience
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects-list-section">
        <div className="container">
          <div className="project-grid-modern">
            {projectsData.map((project, index) => (
              <div
                key={project.id}
                data-aos="fade-up"
                data-aos-delay={50 * (index + 1)}
              >
                <div className="project-card-modern">
                  <div className="project-card-image-wrapper">
                    <div className="mock-browser-header">
                      <span className="browser-dot close"></span>
                      <span className="browser-dot minimize"></span>
                      <span className="browser-dot maximize"></span>
                      <span className="mock-browser-url-bar">
                        <i
                          className="bi bi-lock-fill"
                          style={{
                            fontSize: "9px",
                            marginRight: "4px",
                            opacity: 0.5,
                          }}
                          aria-hidden="true"
                        ></i>
                        <span>
                          {project.showLiveLinks &&
                          project.liveLinks &&
                          project.liveLinks.length > 0
                            ? project.liveLinks[0].url
                                .replace(/^(https?:\/\/)?(www\.)?/, "")
                                .split("/")[0]
                            : project.name}
                        </span>
                      </span>
                    </div>

                    {project.image ? (
                      <div className="project-screenshot-container">
                        <Image
                          src={project.image}
                          alt={project.name}
                          className="project-screenshot-img"
                        />
                        <div
                          className="project-screenshot-overlay"
                          style={{
                            background: `linear-gradient(to bottom, transparent 50%, ${project.color}18 100%)`,
                          }}
                        ></div>
                      </div>
                    ) : (
                      <div
                        className="project-fallback-preview"
                        style={{
                          background:
                            "linear-gradient(135deg, #121214 0%, #1e1e24 100%)",
                        }}
                      >
                        <div
                          className="browser-glow-bg"
                          style={{
                            background: `radial-gradient(circle, ${project.color}35 0%, transparent 70%)`,
                          }}
                        ></div>
                        <span
                          className="mock-browser-domain"
                          style={{ color: project.color }}
                        >
                          {project.secondaryLabel
                        ? `${project.domain} · ${project.secondaryLabel}`
                        : project.domain}
                        </span>
                        <h4 className="mock-browser-title">{project.name}</h4>
                      </div>
                    )}

                    <div
                      className="project-domain-badge"
                      style={{
                        borderColor: `${project.color}40`,
                        color: project.color,
                      }}
                    >
                      {project.secondaryLabel
                        ? `${project.domain} · ${project.secondaryLabel}`
                        : project.domain}
                    </div>
                  </div>

                  <div className="project-card-body">
                    <h3 className="project-card-name">{project.name}</h3>
                    <p className="project-card-tagline">{project.tagline}</p>

                    <p className="project-card-description">
                      {project.oneLiner}
                    </p>

                    <div className="tech-badges-modern mb-4">
                      {project.techStack.map((tech, idx) => (
                        <TechBadge key={idx} tech={tech} />
                      ))}
                    </div>

                    <div className="project-card-footer">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="project-card-link"
                      >
                        View Details{" "}
                        <i
                          className="bi bi-arrow-right"
                          aria-hidden="true"
                        ></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
