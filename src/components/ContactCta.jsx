export default function ContactCta() {
  return (
    <section
      id="contact"                 // 👈 IMPORTANT (scroll target)
      className="sarupt-cta-wrap"
    >

      {/* TOP CTA */}
      <div className="sarupt-cta">
        <div className="sarupt-cta-inner">

          {/* LEFT */}
          <div className="sarupt-cta-text">
            <h3>
              Need expert guidance for<br />
              your next project?
            </h3>

            <p>Our engineering team is ready to help.</p>

            {/* Scroll-safe button */}
            <a href="/contact" className="sarupt-cta-btn">
              Get in Touch <span>↗</span>
            </a>
          </div>

          {/* RIGHT CARD */}
          <div className="sarupt-cta-card">
            <a href="/contact" className="sarupt-cta-btn">
              Get in Touch <span>↗</span>
            </a>
          </div>

        </div>
      </div>

      {/* BRAND BREAK */}
      <div className="sarupt-brand-break">
        <h1>
          <span className="light">SARU</span>
          <span className="gold">PT</span>
        </h1>
      </div>

    </section>
  );
}
