import img1 from "../assets/slide1.png";
import img2 from "../assets/slide2.png";
import img3 from "../assets/discuss.png";
import img4 from "../assets/slide4.png";
import img5 from "../assets/slide5.png";
import { Link } from "react-router-dom";

export default function CoreServices() {
  const services = [
    { img: img1, title: "PT Design & Engineering" },
    { img: img2, title: "Supply & Installation" },
    { img: img3, title: "Quality Control & Assurance" },
    { img: img4, title: "Custom PT Components" },
    { img: img5, title: "End-to-End Project Support" }
  ];

  return (
    <section
      id="services"
      className="services-section light-services"
    >
      <div className="services-inner">

        <h2 className="services-title">OUR CORE SERVICES</h2>

        <div className="services-cards">
          {services.map((service, index) => (
            <div className={`service-card card-${index + 1}`} key={index}>
              <img src={service.img} alt={service.title} />
              <h3>{service.title}</h3>
            </div>
          ))}
        </div>

        {/* ✅ Proper routing */}
        <Link to="/contact" className="services-btn dark-btn">
          Consultation <span>↗</span>
        </Link>

      </div>
    </section>
  );
}
