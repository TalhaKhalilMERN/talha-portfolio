"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef<HTMLFormElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;
    setIsLoading(true);
    setStatus(null);

    const target = e.currentTarget;

    emailjs
      .sendForm(
        "service_h19h3jv",
        "template_cn12cgu",
        form.current,
        "i6T1ZXXgP2G1TQXjC"
      )
      .then(
        () => {
          setStatus({
            type: "success",
            message: "Message sent successfully! I will get back to you soon.",
          });
          target.reset();
        },
        () => {
          setStatus({
            type: "error",
            message: "Failed to send the message. Please try again.",
          });
        }
      )
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <section id="contact" className="section">
      <div className="container" data-aos="fade-up">
        <div className="section-title">
          <div className="section-badge-row">
            <div className="section-badge-icon contact">
              <i className="bi bi-envelope-fill" aria-hidden="true"></i>
            </div>
            <span className="section-badge-text">Contact</span>
          </div>
          <h2>
            Let&apos;s work <span className="gradient-together">together</span>
          </h2>
          <p>Get in touch for collaborations, opportunities, or questions</p>
        </div>

        <div className="contact-grid-modern">
          <div className="contact-info-card" data-aos="fade-right">
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <i className="bi bi-geo-alt" aria-hidden="true"></i>
              </div>
              <div className="contact-info-details">
                <h4>Address</h4>
                <p>Rawalpindi, Pakistan</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <i className="bi bi-telephone" aria-hidden="true"></i>
              </div>
              <div className="contact-info-details">
                <h4>Call</h4>
                <p>
                  <a href="tel:+923035562974" className="resume-contact-link">
                    +92 303 5562974
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <i className="bi bi-envelope" aria-hidden="true"></i>
              </div>
              <div className="contact-info-details">
                <h4>Email</h4>
                <p style={{ fontSize: "13px" }}>
                  <a
                    href="mailto:talhakhalil974@gmail.com"
                    className="resume-contact-link"
                  >
                    talhakhalil974@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-card" data-aos="fade-left">
            <form ref={form} onSubmit={sendEmail}>
              <div className="row">
                <div className="col-md-6 contact-form-group">
                  <input
                    type="text"
                    name="from_name"
                    aria-label="Your Name"
                    className="contact-form-control"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="col-md-6 contact-form-group">
                  <input
                    type="email"
                    name="from_email"
                    aria-label="Your Email"
                    className="contact-form-control"
                    placeholder="Your Email"
                    required
                  />
                </div>

                <div className="col-md-12 contact-form-group">
                  <input
                    type="text"
                    name="from_subject"
                    aria-label="Subject"
                    className="contact-form-control"
                    placeholder="Subject"
                    required
                  />
                </div>

                <div className="col-md-12 contact-form-group">
                  <textarea
                    name="message"
                    aria-label="Message"
                    className="contact-form-control"
                    rows={6}
                    placeholder="Message"
                    required
                  ></textarea>
                </div>

                <div className="col-md-12 text-center mt-3">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-premium-primary"
                    style={{ minWidth: "160px", justifyContent: "center" }}
                  >
                    {isLoading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message{" "}
                        <i
                          className="bi bi-send-fill"
                          style={{ fontSize: "12px" }}
                          aria-hidden="true"
                        ></i>
                      </>
                    )}
                  </button>
                </div>

                {status && (
                  <div className="col-md-12 mt-3">
                    <div
                      role="status"
                      aria-live="polite"
                      style={{
                        padding: "12px 16px",
                        borderRadius: "10px",
                        fontSize: "14px",
                        textAlign: "center",
                        border:
                          status.type === "success"
                            ? "1px solid rgba(16, 185, 129, 0.35)"
                            : "1px solid rgba(239, 68, 68, 0.35)",
                        background:
                          status.type === "success"
                            ? "rgba(16, 185, 129, 0.1)"
                            : "rgba(239, 68, 68, 0.1)",
                        color:
                          status.type === "success" ? "#065F46" : "#991B1B",
                      }}
                    >
                      {status.message}
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
