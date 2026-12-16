import ProfileImage from "../../assets/WhatsApp Image 2026-12-16 at 15.44.00.png";

const PROFILE_DETAILS = [
  { label: "Name:", value: "Muhamad Ridho" },
  { label: "Age:", value: "33 years" },
  { label: "Location:", value: "Jakarta, Indonesia" },
];

const SOCIAL_LINKS = [
  { name: "Facebook", href: "#facebook", label: "f" },
  { name: "Twitter", href: "#twitter", label: "t" },
  { name: "Instagram", href: "#instagram", label: "ig" },
];

export default function ProfileSection() {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-container">
        {/* Layout untuk header */}
        <div className="profile-header">
          <h2 className="section-heading">PROFILE</h2>
          <p className="section-subtitle">
            I&apos;m a creative multitasking developer
          </p>
        </div>

        {/* Layout untuk profile grid - gunakan grid */}
        <div className="profile-grid">
          {/* About me */}
          <div className="profile-about">
            <h3 className="profile-block-title">About me</h3>
            <p className="profile-bio">
              I am an allround web developer. I am a senior programmer with good
              knowledge of front-end techniques. Vitaesa sapien pellentesque
              habitant morbi tristique senectus et. Aenean sed adipiscing diam
              donec adipiscing tristique risus.
            </p>
            <p className="profile-credit">
              IMAGE FROM <a href="#credit">FREEPIK</a>
            </p>
            <a href="#contact" className="btn btn-outline-dark">
              CONTACT ME
            </a>
          </div>

          {/* Foto */}
          <div className="profile-photo-wrap">
            <div className="profile-photo-circle">
              <img
                src={ProfileImage}
                alt="Foto profil Jack Norton"
                className="profile-photo"
              />
            </div>
          </div>

          {/* Detail */}
          <div className="profile-details">
            <h3 className="profile-block-title">Details</h3>
            <ul className="details-list">
              {PROFILE_DETAILS.map((detail) => (
                <li key={detail.label} className="details-item">
                  <span className="details-label">{detail.label}</span>
                  <span className="details-value">{detail.value}</span>
                </li>
              ))}
            </ul>
            <div className="profile-socials">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="social-link"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
