import heroImg from "../assets/hero.jpg";
import slide1 from "../assets/slide1.png";
import slide2 from "../assets/slide2.png";
import slide3 from "../assets/slide3.png";
import slide4 from "../assets/slide4.png";


export default function Services() {
  return (
    <div className="services-page">

      {/* HERO */}
      <section className="services-hero">
        <img src={heroImg} alt="SARUPT Services" className="services-hero-bg" />
        <div className="services-hero-overlay"></div>

        <div className="services-hero-content">
          <h1>
            Comprehensive Post-Tensioning <br />
            Engineering Services
          </h1>

          <p className="hero-desc">
            Design, manufacturing, and execution of advanced post-tensioning
            systems for new construction and structural rehabilitation projects.
          </p>

          <button
            className="hero-btn"
            onClick={() => (window.location.href = "/contact")}
          >
            Consultation <span>↗</span>
          </button>
        </div>
      </section>

      {/* CONTENT */}
      <section className="services-content">
        <h2>
          At <strong>SARUPT</strong>, our services cover the complete
          post-tensioning lifecycle — from early-stage engineering and
          detailed design to component manufacturing, site execution,
          and structural strengthening.
        </h2>

        <p>
          This integrated approach ensures accuracy, efficiency, and full
          accountability at every stage of your project.
        </p>

        <button
          className="outline-btn"
          onClick={() => (window.location.href = "/contact")}
        >
          Consultation <span>↗</span>
        </button>
      </section>
{/* SERVICES IMAGE GALLERY */}
<section className="services-images">
  <div className="services-images-inner">
    {[slide1, slide2, slide3, slide4].map((img, index) => (
      <div key={index} className="services-image-box">
        <img src={img} alt={`Service ${index + 1}`} />
      </div>
    ))}
  </div>
</section>
{/* ===============================
    CORE SERVICES – DESIGN & ENGINEERING
================================ */}
<section className="core-services">
  <div className="core-services-inner">

    {/* LEFT IMAGE */}
    <div className="core-image">
      <img
        src={slide1}
        alt="Post-Tensioning Design & Engineering"
        className="core-service-img"
      />
    </div>

    {/* RIGHT CONTENT */}
    <div className="core-content">
      <h3>CORE SERVICES</h3>

      <h2>
        1. Post-Tensioning <br />
        Design & Engineering
      </h2>

      <p className="core-intro">
        <strong>SARUPT</strong> provides specialized{" "}
        <strong>post-tensioning design services</strong> tailored to
        project-specific structural requirements.
      </p>

      <p className="core-desc">
        Our in-house engineering team develops optimized tendon layouts
        using proven load-balancing methods to ensure:
      </p>

      <ul className="core-points">
        <li>Efficient force distribution</li>
        <li>Controlled short-term and long-term deflections</li>
        <li>Improved serviceability and durability</li>
        <li>Compliance with applicable international codes and standards</li>
      </ul>

      <div className="core-scope">
        <h4>Scope includes:</h4>
        <ul>
          <li>Conceptual PT feasibility studies</li>
          <li>Detailed structural design & calculations</li>
          <li>Tendon profiling and layout drawings</li>
          <li>Stressing force optimization</li>
          <li>Coordination with structural consultants</li>
        </ul>
      </div>

      <button
        className="outline-btn"
        onClick={() => (window.location.href = "/contact")}
      >
        Consultation <span>↗</span>
      </button>
    </div>

  </div>
</section>
{/* ===============================
    CORE SERVICES – MANUFACTURING & SUPPLY
================================ */}
<section className="core-services alt">
  <div className="core-services-inner">

    {/* LEFT CONTENT */}
    <div className="core-content">
      <h2>
        2. Manufacturing & Supply <br />
        of Post-Tensioning Components
      </h2>

      <p className="core-intro">
        We manufacture and supply a complete range of post-tensioning
        components <strong>engineered for consistency, safety,
        and performance</strong>.
      </p>

      <p className="core-desc">
        Our controlled manufacturing process ensures that every
        component meets strict quality requirements and project
        specifications.
      </p>

      <div className="core-scope">
        <h4>Components supplied include:</h4>
        <ul>
          <li>Anchorage systems</li>
          <li>Anchor blocks</li>
          <li>Corrugated round ducts</li>
          <li>LRPC strands</li>
          <li>Monostrand jacks</li>
          <li>Hydraulic stressing pumps</li>
        </ul>
      </div>

      <button
        className="outline-btn"
        onClick={() => (window.location.href = "/contact")}
      >
        Consultation <span>↗</span>
      </button>
    </div>

    {/* RIGHT IMAGE */}
    <div className="core-image">
      <img
        src={slide2}
        alt="Manufacturing & Supply of PT Components"
        className="core-service-img"
      />
    </div>

  </div>
</section>
{/* ===============================
    CORE SERVICES – EXECUTION & INSTALLATION
================================ */}
<section className="core-services">
  <div className="core-services-inner">

    {/* LEFT IMAGE */}
    <div className="core-image">
      <img
        src={slide3}
        alt="Execution & Installation of PT System"
        className="core-service-img"
      />
    </div>

    {/* RIGHT CONTENT */}
    <div className="core-content">
      <h2>
        3. Execution & Installation <br />
        of PT System
      </h2>

      <p className="core-intro">
        <strong>SARUPT</strong> delivers expert execution of{" "}
        <strong>post-tensioning works</strong> for new construction
        as well as repair and strengthening of existing structures.
      </p>

      <p className="core-desc">
        Our site teams operate under documented quality and safety
        procedures, ensuring accuracy and{" "}
        <strong>compliance during every phase</strong>.
      </p>

      <ul className="core-points">
        <li>Efficient force distribution</li>
        <li>Controlled short-term and long-term deflections</li>
        <li>Improved serviceability and durability</li>
        <li>Compliance with applicable international codes and standards</li>
      </ul>

      <div className="core-split">
        <div>
          <h4>Execution services include:</h4>
          <ul>
            <li>Installation of PT tendons</li>
            <li>Stressing and elongation monitoring</li>
            <li>Grouting operations</li>
            <li>On-site inspections and QA/QC</li>
          </ul>
        </div>

        <div>
          <h4>Repair & strengthening services include:</h4>
          <ul>
            <li>Structural assessment</li>
            <li>Strengthening using bonded post-tensioning systems</li>
            <li>Rehabilitation of distressed slabs and beams</li>
          </ul>
        </div>
      </div>

      <button
        className="outline-btn"
        onClick={() => (window.location.href = "/contact")}
      >
        Consultation <span>↗</span>
      </button>
    </div>

  </div>
</section>
{/* ===============================
    WHY CHOOSE SARUPT
================================ */}
<section className="why-sarupt">
  <div className="why-sarupt-inner">

    <h2>Why Choose SARUPT</h2>

    <div className="why-pills">
      <span>In-house engineering & design</span>
      <span>Technically driven, not shortcut-driven</span>
      <span>Documented quality & safety systems</span>
      <span>Dedicated quality control team</span>
      <span>Full-cycle PT service provider</span>
      <span>Proven experience across building types</span>
    </div>

    <div className="why-cta">
      <h3>
        Need a reliable post- <br />
        tensioning partner?
      </h3>

      <button
        className="outline-btn"
        onClick={() => (window.location.href = "/contact")}
      >
        Consultation <span>↗</span>
      </button>
    </div>

  </div>
</section>


    </div>
  );
}
