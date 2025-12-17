import Navbar from "./Navbar";
import heroImage from "../assets/hero.jpg";

export default function Hero() {
  return (
    <section
      id="home"                       // 👈 IMPORTANT (for links)
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Dark overlay */}
      <div className="hero-overlay"></div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Content */}
      <div className="hero-content">
        <h1>
          Post-Tensioning Solutions Designed for Strength,
          <br />
          Precision & Performance
        </h1>

        <p>
          From concept design to execution, SARUPT delivers complete,
          reliable post-tension solutions across the region.
        </p>

        <div className="hero-buttons">
          {/* Scroll to Contact */}
          <a href="#contact" className="primary">
            Request Consultation
          </a>

          {/* Scroll to Projects */}
          <a href="#projects" className="secondary">
            Explore Our Projects
          </a>
        </div>
      </div>
    </section>
  );
}
