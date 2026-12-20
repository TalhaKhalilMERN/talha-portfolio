import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-modern">
      <div className="container text-center">
        <h3
          className="mb-3"
          style={{
            fontSize: "24px",
            fontWeight: "800",
            fontFamily: "var(--font-heading)",
          }}
        >
          Talha Khalil
        </h3>

        <p
          className="mb-4"
          style={{
            color: "var(--text-secondary)",
            fontSize: "14px",
            maxWidth: "500px",
            margin: "0 auto 24px",
          }}
        >
          Frontend Developer specializing in building high-performance, modern,
          and user-centric web applications.
        </p>

        <div className="footer-socials">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn-modern"
            aria-label="GitHub Profile"
          >
            <i className="bi bi-github" aria-hidden="true"></i>
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn-modern"
            aria-label="LinkedIn Profile"
          >
            <i className="bi bi-linkedin" aria-hidden="true"></i>
          </a>
        </div>

        <div
          style={{
            color: "var(--text-muted)",
            fontSize: "13px",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            paddingTop: "24px",
          }}
        >
          <p>© {currentYear} Talha Khalil. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
