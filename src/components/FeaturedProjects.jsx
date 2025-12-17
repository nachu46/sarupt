import img1 from "../assets/slide7.png";
import img2 from "../assets/architect.png";
import img3 from "../assets/discuss2.png";

export default function FeaturedProjects() {
  const projects = [
    {
      img: img1,
      title: "Project 1 — High-Rise Residential"
    },
    {
      img: img2,
      title: "Project 2 — Commercial Complex"
    },
    {
      img: img3,
      title: "Project 3 — Infrastructure Development"
    }
  ];

  return (
    <section
      id="projects"                 // 👈 IMPORTANT (navbar target)
      className="projects-section"
    >
      <div className="projects-inner">

        {/* Header */}
        <div className="projects-header">
          <h2>FEATURED PROJECTS</h2>
          <p>
            Real-world structural performance.<br />
            <strong>Real result</strong>
          </p>
        </div>

        {/* Cards */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <img src={project.img} alt={project.title} />
                <span className="project-arrow">↗</span>
              </div>
              <h4>{project.title}</h4>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a href="#contact" className="projects-btn">
          Explore More <span>↗</span>
        </a>

      </div>
    </section>
  );
}
