import heroImg from "../assets/building3.png";
import slide7 from "../assets/slide7.png";
import slide8 from "../assets/slide8.png";
import slide9 from "../assets/slide9.png";
import slide1 from "../assets/slide1.png";



export default function Projects() {
  const projectImages = [slide7, slide8, slide9];

  return (
    <div className="projects-page">

      {/* ===============================
          PROJECTS BANNER
      ================================ */}
      <section className="projects-banner">
        <img src={heroImg} alt="Our Projects" className="projects-banner-bg" />
        <div className="projects-banner-overlay"></div>

        <div className="projects-banner-content">
          <h1>Our Projects</h1>
          <p>
            A selection of projects where <strong>SARUPT</strong> delivered
            post-tensioning solutions across different building types and
            structural requirements.
          </p>
        </div>
      </section>

      {/* ===============================
          PROJECTS LIST
      ================================ */}
      <section className="projects-list">
        <div className="projects-list-inner">

          <h2>
            Real-world structural performance. <br />
            Real result
          </h2>

          <div className="projects-cards">
            {projectImages.map((img, index) => (
              <div className="project-card" key={index}>

                <div className="project-image">
                  <img src={img} alt={`Project ${index + 1}`} />
                  <span className="arrow-icon">↗</span>
                </div>

                <h3>Commercial Office Building – PT Slab System</h3>

                <p>
                  Design and execution of bonded post-tensioned slab system
                  for a multi-storey commercial building.
                </p>

                <button className="outline-btn">
                  Explore More <span>↗</span>
                </button>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ===============================
          PROJECT OVERVIEW
      ================================ */}
      <section className="project-overview">
        <div className="project-overview-inner">

          <h2>Project Overview</h2>

          <div className="project-overview-image">
            <img src={slide1} alt="Project Overview" />
          </div>

          <div className="project-overview-content">

            <div className="project-meta">
              <p><strong>Project Name:</strong> Commercial Tower</p>
              <p><strong>Location:</strong> UAE</p>
              <p><strong>Client:</strong> Confidential</p>
              <p><strong>Structure Type:</strong> PT Slab</p>
              <p><strong>SARUPT Scope:</strong> Design & Execution</p>
            </div>

            <div className="project-section">
              <h4>Challenges</h4>
              <ul>
                <li>Large column-free spans</li>
                <li>Limited slab thickness</li>
                <li>Fast-track construction</li>
              </ul>
            </div>

            <div className="project-section">
              <h4>Our Solution</h4>
              <ul>
                <li>Optimized PT slab design</li>
                <li>Efficient tendon layout</li>
                <li>High-strength materials</li>
              </ul>
            </div>

            <button className="outline-btn">
              Consultation <span>↗</span>
            </button>

          </div>

        </div>
      </section>

    </div>
  );
}
