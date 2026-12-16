import ProfileImage from "../assets/WhatsApp Image 2026-12-16 at 15.44.00.png";

export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-media">
          <img
            src={ProfileImage}
            alt="Portrait of Muhamad Ridho"
            className="hero-image"
          />
        </div>

        <div className="hero-content">
          <span className="hero-badge">HELLO!</span>
          <h1 className="hero-title">
            I&apos;m Muhamad Ridho, Fullstack Web Developer
          </h1>
          <p className="hero-credit">
            IMAGE FROM <a href="#profile">FREEPIK</a>
          </p>
          <a href="#profile" className="btn btn-dark">
            READ MORE
          </a>
        </div>
      </div>
    </section>
  );
}
