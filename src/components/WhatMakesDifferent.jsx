import { useEffect, useRef, useState } from "react";
import img1 from "../assets/slide1.png";
import img2 from "../assets/slide2.png";
import img3 from "../assets/slide3.png";
import img4 from "../assets/slide4.png";
import img5 from "../assets/slide5.png";

export default function WhatMakesDifferent() {
  const scrollRef = useRef(null);
  const animationRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const items = [
    {
      img: img1,
      title: "In-House Design Center",
      desc: "Advanced PT design using load-balancing method with precise stress & deflection control."
    },
    {
      img: img2,
      title: "Custom-Built PT Components",
      desc: "Anchors, ducts, strands & equipment manufactured to strict specifications."
    },
    {
      img: img3,
      title: "Documented Quality & Safety Systems",
      desc: "Audited procedures, round-the-clock inspections, and compliance with international standards."
    },
    {
      img: img4,
      title: "Innovation-Driven Approach",
      desc: "A culture of testing, researching, and refining — ensuring the most effective solution."
    },
    {
      img: img5,
      title: "End-to-End Delivery",
      desc: "Engineering, manufacturing, installation, and support — all under one roof."
    }
  ];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // Clone items for seamless loop
    const totalItems = items.length;
    
    // Create clones for seamless scrolling
    const clones = items.map(item => ({ ...item }));
    items.forEach(item => clones.push({ ...item }));
    
    // Reset scroll position
    container.scrollLeft = 0;

    let scrollAmount = 0;
    const speed = 0.5; // Adjust this value for speed (0.1 = very slow, 1 = fast)

    const smoothScroll = () => {
      if (isPaused || !container) {
        animationRef.current = requestAnimationFrame(smoothScroll);
        return;
      }

      scrollAmount += speed;
      
      // Use CSS transform for smoother animation
      container.style.transform = `translateX(-${scrollAmount}px)`;
      
      // When we've scrolled one set of items width, reset to beginning
      const containerWidth = container.scrollWidth / 2; // Since we duplicated
      if (scrollAmount >= containerWidth) {
        scrollAmount = 0;
      }

      animationRef.current = requestAnimationFrame(smoothScroll);
    };

    animationRef.current = requestAnimationFrame(smoothScroll);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused, items.length]);

  return (
    <section className="different-section">
      <div className="different-inner">

        {/* Header */}
        <div className="different-header">
          <h2>WHAT MAKES SARUPT DIFFERENT?</h2>
          <h3>Engineering that goes beyond installation.</h3>
          <p>
            At SARUPT, we don't just supply or install post-tensioning systems —
            we engineer, design, manufacture, and deliver complete PT solutions end-to-end.
          </p>
        </div>

        {/* Auto-scroll container */}
        <div 
          className="different-scroll-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            className="different-scroll" 
            ref={scrollRef}
            style={{ 
              display: 'flex',
              width: 'max-content',
              transition: isPaused ? 'none' : 'transform 0.1s linear',
              willChange: 'transform'
            }}
          >
            {/* Original items */}
            {items.map((item, index) => (
              <div className="different-card" key={`original-${index}`}>
                <div className="different-image">
                  <img src={item.img} alt={item.title} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
            
            {/* Duplicate items for seamless loop */}
            {items.map((item, index) => (
              <div className="different-card" key={`clone-${index}`}>
                <div className="different-image">
                  <img src={item.img} alt={item.title} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="different-footer">
          <p>
            When structure performance matters — <strong>we deliver certainty.</strong>
          </p>

          <button className="different-btn">
            Consultation <span>↗</span>
          </button>
        </div>

      </div>
    </section>
  );
}