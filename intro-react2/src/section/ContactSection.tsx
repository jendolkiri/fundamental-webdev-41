import { useState } from "react";
import type { FormEvent } from "react";
import SocialLinks from "../ui/SocialLinks";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <>
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h2 className="contact-info-title">Get in touch</h2>
              <p className="contact-info-text">
                Interested in collaborating on a fullstack web application,
                landing page, or creative digital product? Let&apos;s talk.
              </p>

              <ul className="contact-meta">
                <li>
                  <strong>Name:</strong> Muhamad Ridho
                </li>
                <li>
                  <strong>Role:</strong> Fullstack Web Developer
                </li>
                <li>
                  <strong>Availability:</strong> Open for projects &amp; collaborations
                </li>
              </ul>

              <SocialLinks />
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => {
                    setSubmitted(false);
                    setName(e.target.value);
                  }}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="Enter a valid email address"
                  value={email}
                  onChange={(e) => {
                    setSubmitted(false);
                    setEmail(e.target.value);
                  }}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell me about your project"
                  value={message}
                  onChange={(e) => {
                    setSubmitted(false);
                    setMessage(e.target.value);
                  }}
                  required
                />
              </div>

              {submitted && (
                <p className="form-feedback" role="status">
                  Thank you! Your message has been recorded.
                </p>
              )}

              <button type="submit" className="btn btn-dark">
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Muhamad Ridho — Fullstack Web Developer.</p>
        </div>
      </footer>
    </>
  );
}
