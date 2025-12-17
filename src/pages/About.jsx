import slide4 from "../assets/slide4.png";
import slide5 from "../assets/slide5.png";
import slide6 from "../assets/slide6.png";
import slide7 from "../assets/slide7.png";
import slide8 from "../assets/slide8.png";
import slide9 from "../assets/slide9.png";

export default function About() {
  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero" style={{ backgroundImage: `url(${slide4})` }}>
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1>About Us</h1>
          <p>Specialists in Post-Tensioning Engineering</p>
        </div>
      </section>

      <section className="who-we-are">
  <div className="who-inner">

    {/* LEFT CONTENT */}
    <div className="who-text">
      <h2>
        Who We <span>Are</span>
      </h2>

      <h4>
        Specialists in <span>Post-Tensioning</span> Engineering
      </h4>

      <p>
        SARUPT is a specialist post-tensioning company providing
        engineering, manufacturing, and construction services
        for modern building structures.
      </p>

      <p>
        Our work is driven by technical accuracy, innovation, and
        a commitment to delivering solutions that perform reliably
        over the long term.
      </p>

      <button className="who-btn">
        Consultation
        <span>↗</span>
      </button>
    </div>

    {/* RIGHT IMAGE */}
    <div className="who-image">
      <img src={slide5} alt="Post tensioning construction" />
    </div>

  </div>
</section>


      <section className="vision-mission">
  <div className="vision-inner">

    {/* TITLE */}
    <h2 className="vision-title">
      Our Vision & <span>Mission</span>
    </h2>

    {/* VISION */}
    <div className="vision-block">
      <h3>Vision</h3>
      <p>
        To be a competent, competitive, and trusted post-tensioning
        service provider through innovation, responsibility, and
        <span> engineering excellence</span>.
      </p>
    </div>

    {/* MISSION */}
    <div className="vision-block">
      <h3>Mission</h3>
      <p>
        To deliver economical, efficient, and technically sound
        post-tensioning solutions by combining research, innovation,
        and disciplined execution while ensuring the highest
        <span> standards of quality and safety</span>.
      </p>
    </div>

    {/* IMAGE */}
    <div className="vision-image">
      <img src={slide6} alt="Vision and Mission" />
    </div>

    {/* CTA */}
    <button className="vision-btn">
      Consultation
      <span>↗</span>
    </button>

  </div>
</section>


      <section className="engineering-philosophy">
  <div className="philosophy-inner">

    {/* TITLE */}
    <h2 className="philosophy-title">
      Our Engineering <span>Philosophy</span>
    </h2>

    {/* DESCRIPTION */}
    <p className="philosophy-desc">
      We believe that good <strong>post-tensioning design</strong> is not
      only about strength, but about serviceability, durability,
      and long-term performance.
    </p>

    {/* IMAGE */}
    <div className="philosophy-image">
      <img src={slide7} alt="Engineering Philosophy" />
    </div>

    {/* LIST */}
    <div className="philosophy-list">
      <h4>Our approach emphasizes:</h4>
      <ul>
        <li>Load balancing efficiency</li>
        <li>Stress control</li>
        <li>Deflection management</li>
        <li>Compliance with standards</li>
        <li>Constructability on site</li>
      </ul>
    </div>

    {/* CTA */}
    <button className="philosophy-btn">
      Consultation
      <span>↗</span>
    </button>

  </div>
</section>

      <section className="quality-safety">
  <div className="qs-inner">

    {/* TITLE */}
    <h2 className="qs-title">
      Quality & <span>Safety</span>
    </h2>

    {/* SUBTEXT */}
    <p className="qs-desc">
      Quality and safety are integrated into every <strong>SARUPT</strong> activity.
    </p>

    {/* IMAGES */}
    <div className="qs-images">
      <img src={slide8} alt="Quality systems" />
      <img src={slide9} alt="Safety systems" />
    </div>

    {/* LIST */}
    <div className="qs-list">
      <h4>Our systems are:</h4>
      <ul>
        <li>Documented</li>
        <li>Audited</li>
        <li>Supervised by qualified personnel</li>
        <li>Continuously monitored through inspections</li>
      </ul>
    </div>

  </div>
</section>


      <section className="our-team">
  <div className="team-inner">

    {/* TITLE */}
    <h2 className="team-title">
      Our <span>Team</span>
    </h2>

    {/* DESCRIPTION */}
    <p className="team-desc">
      <strong>SARUPT</strong> is supported by a team of experienced engineers,
      technicians, and site professionals capable of managing complex
      post-tensioning works across multiple project types.
    </p>

    {/* CTA */}
    <button className="team-btn">
      Consultation
      <span>↗</span>
    </button>

  </div>
</section>

    </div>
  );
}
