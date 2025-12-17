import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function GetInTouch() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // success | error

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const sendEmail = (e) => {
    e.preventDefault();

    if (
      !import.meta.env.VITE_EMAILJS_SERVICE_ID ||
      !import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
      !import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    ) {
      showToast("error", "Email service not configured.");
      return;
    }

    setLoading(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          showToast("success", "Message sent successfully!");
          formRef.current.reset();
          setLoading(false);
        },
        () => {
          showToast("error", "Failed to send message. Try again.");
          setLoading(false);
        }
      );
  };

  return (
    <>
      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}

      <section id="contact" className="getintouch-section">
        <div className="getintouch-inner">

          <div className="getintouch-header">
            <h2>GET IN TOUCH</h2>
            <p>
              Let’s discuss your project requirements.<br />
              Our team will get back to you shortly.
            </p>
          </div>

          <div className="getintouch-content">
            <div className="getintouch-info">
              <h4>Contact Information</h4>
              <p>📍 Kannur, Kerala, India</p>
              <p>📞 +91 90616 27236</p>
              <p>✉️ muhammednazuk@gmail.com</p>
            </div>

            <form ref={formRef} className="getintouch-form" onSubmit={sendEmail}>
              <input name="name" placeholder="Full Name" required />
              <input name="email" type="email" placeholder="Email Address" required />
              <input name="phone" placeholder="Phone Number" />
              <textarea name="message" rows="5" placeholder="Tell us about your project" required />

              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : <>Send Message <span>↗</span></>}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
