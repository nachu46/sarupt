import { useEffect, useRef } from "react";

export default function OurProcess() {
  const stepsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.5 }
    );

    stepsRef.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      title: "Consultation & Review",
      description: "Understanding project needs, drawings & requirements."
    },
    {
      title: "Design & Engineering",
      description: "Optimized PT layouts, calculations & construction drawings."
    },
    {
      title: "Manufacturing",
      description: "Precision components produced to project specifications."
    },
    {
      title: "Installation & Stressing",
      description: "Expert execution with full QA/QC monitoring."
    },
    {
      title: "Final Inspection & Handover",
      description: "Compliance, documentation & client assurance."
    }
  ];

  return (
    <section
      id="process"                // 👈 IMPORTANT (navbar target)
      className="process-section"
    >
      <div className="process-inner">
        
        {/* Header */}
        <div className="process-header">
          <h2>OUR PROCESS</h2>
          <p className="process-subtitle">Simple. Clear. Efficient.</p>
        </div>

        {/* Timeline */}
        <div className="process-timeline">
          
          {/* Vertical Center Line */}
          <div className="center-line"></div>

          {steps.map((step, index) => (
            <div
              className={`process-step ${index % 2 === 0 ? "left" : "right"}`}
              key={index}
              ref={(el) => (stepsRef.current[index] = el)}
            >
              
              {/* Circle */}
              <div className="timeline-circle">
                <div className="circle-number">0{index + 1}</div>
              </div>
              
              {/* Content */}
              <div className="step-content">
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>

            </div>
          ))}
        </div>

        {/* Footer Button */}
        <div className="process-footer">
          <a href="#contact" className="process-btn">
            Consultation <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}
