import ProfileImage from "../../assets/WhatsApp Image 2026-12-16 at 15.44.00.png";

export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* Layout untuk gambar orang */}
        <div className="hero-media">
          <img src={ProfileImage} alt="Foto profil di bagian hero" className="hero-image" />
        </div>

        {/* Layout untuk judul/konten hero */}
        <div className="hero-content">
          <span className="hero-badge">HELLO!</span>
          <h1 className="hero-title">I&apos;m Muhamad Ridho, Fullstack Web Developer</h1>
          <p className="hero-credit">
            IMAGE FROM <a href="#credit">FREEPIK</a>
          </p>
          <a href="#profile" className="btn btn-dark">
            READ MORE
          </a>
        </div>
      </div>
    </section>
  );
}
