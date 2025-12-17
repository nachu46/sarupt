import img1 from "../assets/architect.png";
import img2 from "../assets/slab thickness.png";
import img3 from "../assets/diflection.png";
import img4 from "../assets/timeline.png";

export default function WhyPostTensioning() {
  return (
    <section className="why-section">
      <div className="why-inner">

        {/* Heading */}
        <div className="why-header">
          <h2>WHY POST-TENSIONING?</h2>
          <h3>Build More. Build Smarter. Build with Confidence.</h3>
          <p>
            Post-tensioning allows structures to do more with less —
            and do it safely.
          </p>
        </div>

        {/* Grid */}
        <div className="why-grid">

          <div className="why-card">
            <div className="why-image">
              <img src={img1} alt="Longer spans" />
            </div>
            <div className="why-text">
              <h4>Longer spans with fewer columns</h4>
              <p>Ideal for commercial, parking, and multi-storey buildings.</p>
            </div>
          </div>

          <div className="why-card">
            <div className="why-image">
              <img src={img2} alt="Material savings" />
            </div>
            <div className="why-text">
              <h4>Reduced slab thickness & material savings</h4>
              <p>Lower concrete usage without compromising strength.</p>
            </div>
          </div>

          <div className="why-card">
            <div className="why-image">
              <img src={img3} alt="Deflection control" />
            </div>
            <div className="why-text">
              <h4>Improved long-term deflection control</h4>
              <p>Better serviceability and long-term durability.</p>
            </div>
          </div>

          <div className="why-card">
            <div className="why-image">
              <img src={img4} alt="Fast construction" />
            </div>
            <div className="why-text">
              <h4>Faster construction timelines</h4>
              <p>Optimized design → efficient installation → early completion.</p>
            </div>
          </div>

        </div>

        {/* Result */}
        <div className="why-result">
          <p><strong>Result:</strong> Stronger, lighter, faster structures.</p>

          <button className="why-btn">
            Consultation <span>↗</span>
          </button>
        </div>

      </div>
    </section>
  );
}
