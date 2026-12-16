import ProfileImage from "../assets/WhatsApp Image 2026-12-16 at 15.44.00.png";
import SocialLinks from "../ui/SocialLinks";

const PROFILE_DETAILS = [
  { label: "Name:", value: "Muhamad Ridho" },
  { label: "Role:", value: "Fullstack Web Developer" },
  { label: "Location:", value: "Indonesia" },
  { label: "Focus:", value: "React, TypeScript, Node.js & Modern UI" },
];

export default function ProfileSection() {
  return (
    <section id="profile" className="profile-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">PROFILE</h2>
          <p className="section-subtitle">
            I&apos;m a creative multitasking developer
          </p>
        </div>

        <div className="profile-grid">
          <div>
            <h3 className="profile-block-title">About me</h3>
            <p className="profile-bio">
              I&apos;m Muhamad Ridho, a Fullstack Web Developer with a strong
              focus on building responsive interfaces, clean frontend
              architecture, and reliable backend services. I enjoy turning
              ideas into fast, functional, and user-friendly digital products.
            </p>
            <p className="profile-credit">
              Image from <a href="#home">Freepik</a>
            </p>
            <a href="#contact" className="btn btn-outline-dark">
              CONTACT ME
            </a>
          </div>

          <div className="profile-photo-wrap">
            <div className="profile-photo-circle">
              <img
                src={ProfileImage}
                alt="Muhamad Ridho"
                className="profile-photo"
              />
            </div>
          </div>

          <div>
            <h3 className="profile-block-title">Details</h3>
            <ul className="details-list">
              {PROFILE_DETAILS.map((detail) => (
                <li key={detail.label} className="details-item">
                  <span className="details-label">{detail.label}</span>
                  <span className="details-value">{detail.value}</span>
                </li>
              ))}
            </ul>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
