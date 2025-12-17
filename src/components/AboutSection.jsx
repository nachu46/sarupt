import aboutImage from "../assets/about.png";

export default function AboutSection() {
  return (
    <section
      id="about"                 // 👈 IMPORTANT (for navbar link)
      className="about-section"
    >
      <div className="about-inner">

        {/* LEFT CONTENT */}
        <div className="about-text">
          <h2>
            We help builders, engineers,
            and developers achieve
            <strong> stronger</strong>, longer-spanning,
            more economical structures
            using advanced post-tensioning engineering.
          </h2>

          <p>
            Modern expertise, practical solutions, and
            a commitment to doing things right —
            every time.
          </p>

          {/* Scroll to Contact */}
          <a href="#contact" className="about-btn">
            Consultation <span>↗</span>
          </a>
        </div>

        {/* RIGHT IMAGE */}
        <div className="about-image">
          <img src={aboutImage} alt="Construction site" />
        </div>

      </div>
    </section>
  );
}
