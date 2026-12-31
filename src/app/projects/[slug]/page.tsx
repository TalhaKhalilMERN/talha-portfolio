import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projectsData";
import TechBadge from "@/components/TechBadge";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const pageTitle = `${project.name} — ${project.domain}`;
  const fullTitle = `${pageTitle} | ${siteConfig.name}`;
  const description = project.oneLiner;
  const canonicalPath = `/projects/${project.slug}`;

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalPath,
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
      title: fullTitle,
      description,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projectsData[currentIndex];
  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : null;

  const workedWithTech = [
    ...project.techStackDetailed.frontend,
    ...(project.techStackDetailed.integrations ?? []),
  ];

  const hasVisibleLiveLinks =
    project.showLiveLinks &&
    project.liveLinks &&
    project.liveLinks.length > 0;

  return (
    <div className="project-detail-page">
      {/* 1. Header */}
      <section
        className="project-detail-hero"
        style={{
          background: `linear-gradient(180deg, ${project.color}10 0%, var(--bg-primary) 100%)`,
        }}
      >
        <div className="container" data-aos="fade-up">
          <Link
            href="/projects"
            className="project-card-link mb-4 d-inline-flex align-items-center gap-2"
            style={{ color: "var(--text-secondary)" }}
          >
            <i className="bi bi-arrow-left" aria-hidden="true"></i> Back to
            Projects
          </Link>

          <div className="mt-3">
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
              <span
                className="tech-badge"
                style={{
                  borderColor: `${project.color}30`,
                  background: `${project.color}15`,
                  color: "#ffffff",
                }}
              >
                {project.domain}
              </span>
              {project.secondaryLabel && (
                <span
                  className="tech-badge"
                  style={{
                    borderColor: "rgba(255, 255, 255, 0.18)",
                    background: "rgba(255, 255, 255, 0.06)",
                    color: "var(--text-primary)",
                  }}
                >
                  {project.secondaryLabel}
                </span>
              )}
            </div>

            <h1
              className="mb-3"
              style={{
                fontSize: "48px",
                fontWeight: "800",
                fontFamily: "var(--font-heading)",
              }}
            >
              {project.name}
            </h1>

            <p
              className="mb-4"
              style={{
                fontSize: "19px",
                color: "var(--text-secondary)",
                maxWidth: "740px",
              }}
            >
              {project.caseStudy ? project.oneLiner : project.tagline}
            </p>

            {project.caseStudy && (
              <div className="tech-badges-modern">
                {project.techStack.map((tech) => (
                  <TechBadge key={tech} tech={tech} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="project-detail-body">
        <div className="container">
          {project.caseStudy ? (
            <div className="project-detail-layout">
              <div>
                {/* 2. The Problem */}
                <div className="project-detail-section">
                  <h2 className="project-detail-title">The Problem</h2>
                  <p
                    style={{
                      fontSize: "16px",
                      lineHeight: "1.8",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {project.caseStudy.problem}
                  </p>
                </div>

                {/* 3. My Role */}
                <div className="project-detail-section">
                  <h2 className="project-detail-title">My Role</h2>
                  <p
                    style={{
                      fontSize: "16px",
                      lineHeight: "1.8",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {project.caseStudy.role}
                  </p>
                </div>

                {/* 4. What I Built */}
                <div className="project-detail-section">
                  <h2 className="project-detail-title">What I Built</h2>
                  <ul className="contributions-list-modern">
                    {project.caseStudy.built.map((item, idx) => (
                      <li key={idx}>
                        <i
                          className="bi bi-check-circle-fill"
                          aria-hidden="true"
                        ></i>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 5. Result (omitted unless a verified fact exists) */}
                {project.caseStudy.result && (
                  <div className="project-detail-section">
                    <h2 className="project-detail-title">Result</h2>
                    <p
                      style={{
                        fontSize: "16px",
                        lineHeight: "1.8",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {project.caseStudy.result}
                    </p>
                  </div>
                )}

                {/* 6. Tech Stack */}
                <div className="project-detail-section">
                  <h2 className="project-detail-title">Tech Stack</h2>

                  <div className="d-flex flex-column gap-4">
                    <div>
                      <h3
                        style={{
                          fontSize: "14px",
                          fontWeight: "700",
                          color: "var(--text-muted)",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          marginBottom: "12px",
                        }}
                      >
                        What I worked with
                      </h3>
                      <div className="tech-badges-modern">
                        {workedWithTech.map((tech) => (
                          <TechBadge key={tech} tech={tech} />
                        ))}
                      </div>
                    </div>

                    {project.techStackDetailed.backend &&
                      project.techStackDetailed.backend.length > 0 && (
                        <div>
                          <h3
                            style={{
                              fontSize: "14px",
                              fontWeight: "700",
                              color: "var(--text-muted)",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              marginBottom: "12px",
                            }}
                          >
                            Backend and infrastructure (integrated via API/SDK)
                          </h3>
                          <div className="tech-badges-modern">
                            {project.techStackDetailed.backend.map((tech) => (
                              <TechBadge key={tech} tech={tech} />
                            ))}
                          </div>
                        </div>
                      )}
                  </div>
                </div>
              </div>

              {/* Case Study Sidebar */}
              <div>
                <div className="sidebar-card-modern">
                  {hasVisibleLiveLinks && (
                    <div className="mb-5">
                      <h2 className="sidebar-section-title">Deployment</h2>
                      <div className="d-flex flex-column gap-2 mt-3">
                        {project.liveLinks!.map((link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-premium-primary text-center justify-content-center w-100"
                          >
                            {link.label}{" "}
                            <i
                              className="bi bi-box-arrow-up-right"
                              style={{ fontSize: "13px" }}
                              aria-hidden="true"
                            ></i>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.scale && project.scale.length > 0 && (
                    <div>
                      <h2 className="sidebar-section-title">Project Scope</h2>
                      <div className="d-flex flex-column gap-3 mt-3">
                        {project.scale.map((item, idx) => (
                          <div
                            key={idx}
                            className="d-flex justify-content-between align-items-center"
                            style={{
                              fontSize: "14px",
                              borderBottom:
                                "1px solid rgba(255,255,255,0.05)",
                              paddingBottom: "10px",
                            }}
                          >
                            <span style={{ color: "var(--text-muted)" }}>
                              {item.label}
                            </span>
                            <span
                              style={{
                                color: "var(--text-primary)",
                                fontWeight: "600",
                              }}
                            >
                              {item.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="project-detail-layout">
              <div>
                <div className="project-detail-section">
                  <h2 className="project-detail-title">Overview</h2>
                  <p
                    style={{
                      fontSize: "16px",
                      lineHeight: "1.8",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {project.overview}
                  </p>
                </div>

                <div className="project-detail-section">
                  <h2 className="project-detail-title">About the product</h2>
                  <div className="features-grid-modern">
                    {project.features.map((feature, idx) => (
                      <div key={idx} className="feature-card-modern">
                        <h3>
                          <i
                            className={`bi ${feature.icon}`}
                            aria-hidden="true"
                          ></i>
                          {feature.title}
                        </h3>
                        <p className="mt-2">{feature.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="project-detail-section">
                  <h2 className="project-detail-title">My Contributions</h2>
                  <ul className="contributions-list-modern">
                    {project.contributions.map((contribution, idx) => (
                      <li key={idx}>
                        <i
                          className="bi bi-check-circle-fill"
                          aria-hidden="true"
                        ></i>
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="sidebar-card-modern">
                  {hasVisibleLiveLinks && (
                    <div className="mb-5">
                      <h2 className="sidebar-section-title">Deployment</h2>
                      <div className="d-flex flex-column gap-2 mt-3">
                        {project.liveLinks!.map((link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-premium-primary text-center justify-content-center w-100"
                          >
                            {link.label}{" "}
                            <i
                              className="bi bi-box-arrow-up-right"
                              style={{ fontSize: "13px" }}
                              aria-hidden="true"
                            ></i>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.scale && project.scale.length > 0 && (
                    <div className="mb-5">
                      <h2 className="sidebar-section-title">Project Scope</h2>
                      <div className="d-flex flex-column gap-3 mt-3">
                        {project.scale.map((item, idx) => (
                          <div
                            key={idx}
                            className="d-flex justify-content-between align-items-center"
                            style={{
                              fontSize: "14px",
                              borderBottom:
                                "1px solid rgba(255,255,255,0.05)",
                              paddingBottom: "10px",
                            }}
                          >
                            <span style={{ color: "var(--text-muted)" }}>
                              {item.label}
                            </span>
                            <span
                              style={{
                                color: "var(--text-primary)",
                                fontWeight: "600",
                              }}
                            >
                              {item.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h2 className="sidebar-section-title">Tech Stack</h2>
                    <div className="d-flex flex-column gap-4 mt-3">
                      <div>
                        <h3
                          style={{
                            fontSize: "12px",
                            fontWeight: "700",
                            color: "var(--text-muted)",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                          }}
                        >
                          What I worked with
                        </h3>
                        <div className="tech-badges-modern mt-2">
                          {workedWithTech.map((tech) => (
                            <TechBadge key={tech} tech={tech} />
                          ))}
                        </div>
                      </div>

                      {project.techStackDetailed.backend &&
                        project.techStackDetailed.backend.length > 0 && (
                          <div>
                            <h3
                              style={{
                                fontSize: "12px",
                                fontWeight: "700",
                                color: "var(--text-muted)",
                                textTransform: "uppercase",
                                letterSpacing: "0.05em",
                              }}
                            >
                              Backend and infrastructure (integrated via
                              API/SDK)
                            </h3>
                            <div className="tech-badges-modern mt-2">
                              {project.techStackDetailed.backend.map((tech) => (
                                <TechBadge key={tech} tech={tech} />
                              ))}
                            </div>
                          </div>
                        )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 7. Previous / Next Project Navigation */}
          <nav
            aria-label="Project navigation"
            className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-5 pt-4"
            style={{ borderTop: "1px solid var(--border-color)" }}
          >
            <div>
              {prevProject && (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="btn-premium-secondary"
                >
                  <i className="bi bi-arrow-left" aria-hidden="true"></i>{" "}
                  <span>Previous: {prevProject.name}</span>
                </Link>
              )}
            </div>
            <div>
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="btn-premium-secondary"
                >
                  <span>Next: {nextProject.name}</span>{" "}
                  <i className="bi bi-arrow-right" aria-hidden="true"></i>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </section>
    </div>
  );
}
