export default function Footer() {
  return (
    <footer className="sarupt-footer">
      <div className="footer-inner">

        {/* Background Brand Text */}
        <div className="footer-bg-text">SARUPT</div>

        {/* Left Section */}
        <div className="footer-left">
          <h3>BE AMONG THE FIRST TO<br />EXPLORE OUR FUTURE.</h3>

          <div className="footer-input">
            <input type="email" placeholder="Your Email" />
            <span>↗</span>
          </div>
        </div>

        {/* Center Social Icons */}
        <div className="footer-social">
          <span>f</span>
          <span>in</span>
          <span>x</span>
        </div>

        {/* Right Links */}
        <div className="footer-links">
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Portfolio</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <p>+91 90616 27236</p>
          <p>info@sarupt.com</p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2025 SARUPT. All rights reserved.</p>
        <p className="dev-credit">Developed by Nazuk Adsystem</p>
      </div>
    </footer>
  );
}
