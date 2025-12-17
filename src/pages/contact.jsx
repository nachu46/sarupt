import { useEffect } from "react";
import GetInTouch from "../components/GetInTouch";
import ContactCta from "../components/ContactCta";

export default function Contact() {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-page">
      {/* Hero section for contact page */}
      <div className="contact-hero">
        <div className="contact-hero-content">
          <h1>Let's Start Your Project</h1>
          <p>
            Get in touch with our expert team to discuss your post-tensioning 
            requirements. We're here to provide solutions tailored to your needs.
          </p>
        </div>
      </div>

      {/* Contact form section */}
      <GetInTouch />

      {/* Additional contact information/CTA */}
      <ContactCta />

      {/* Optional: Map or additional info */}
      <div className="contact-map-section">
        <div className="contact-map-info">
          <h3>Visit Our Office</h3>
          <p><strong>📍 Address:</strong> Kannur, Kerala, India</p>
          <p><strong>📞 Phone:</strong> +91 90616 27236</p>
          <p><strong>✉️ Email:</strong> muhammednazuk@gmail.com</p>
          <p><strong>🕒 Business Hours:</strong> Mon-Sat: 9:00 AM - 6:00 PM</p>
        </div>
        
        {/* Optional: Embed Google Map */}
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31235.477132145207!2d75.37015304540977!3d11.874615788297825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba422b9b2aca753%3A0x380485ff9fc5d1a6!2sKannur%2C%20Kerala!5e0!3m2!1sen!2sin!4v1698154323456!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Kannur Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
}