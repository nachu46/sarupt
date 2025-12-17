import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/SaruPT.svg";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const pillRef = useRef(null);
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Move glass pill to active item
  const movePillToActive = () => {
    if (!menuRef.current || !pillRef.current) return;

    const activeItem = menuRef.current.querySelector(
      ".glass-menu li.active .nav-button"
    );

    if (!activeItem) return;

    const itemRect = activeItem.getBoundingClientRect();
    const menuRect = menuRef.current.getBoundingClientRect();

    pillRef.current.style.width = `${itemRect.width}px`;
    pillRef.current.style.left = `${itemRect.left - menuRect.left}px`;
  };

  // Run on route change
  useEffect(() => {
    setTimeout(movePillToActive, 50);
  }, [location.pathname]);

  // Handle nav click
  const handleNavClick = (e) => {
    setOpen(false);
    scrollToTop();

    const rect = e.currentTarget.getBoundingClientRect();
    const menuRect = menuRef.current.getBoundingClientRect();

    pillRef.current.style.width = `${rect.width}px`;
    pillRef.current.style.left = `${rect.left - menuRect.left}px`;
  };

  return (
    <header className="glass-header">
      <div className="header-inner">

        {/* LOGO */}
        <Link
          to="/"
          className="logo"
          onClick={() => {
            setOpen(false);
            scrollToTop();
          }}
        >
          <img src={logo} alt="SARUPT Logo" className="logo-img" />
        </Link>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* MENU */}
        <ul className={`glass-menu ${open ? "open" : ""}`} ref={menuRef}>
          <span className="glass-pill" ref={pillRef}></span>

          <li className={location.pathname === "/" ? "active" : ""}>
            <Link to="/" className="nav-button" onClick={handleNavClick}>
              Home
            </Link>
          </li>

          <li className={location.pathname === "/about" ? "active" : ""}>
            <Link to="/about" className="nav-button" onClick={handleNavClick}>
              About Us
            </Link>
          </li>

          <li className={location.pathname === "/services" ? "active" : ""}>
            <Link to="/services" className="nav-button" onClick={handleNavClick}>
              Services
            </Link>
          </li>

          <li className={location.pathname === "/projects" ? "active" : ""}>
            <Link to="/projects" className="nav-button" onClick={handleNavClick}>
              Process
            </Link>
          </li>

          <li className={location.pathname === "/contact" ? "active" : ""}>
            <Link to="/contact" className="nav-button" onClick={handleNavClick}>
              Consultation
            </Link>
          </li>
        </ul>

        {/* CTA */}
        <Link
          to="/contact"
          className="glass-btn desktop-only"
          onClick={() => {
            setOpen(false);
            scrollToTop();
          }}
        >
          Request Consultation <span>↗</span>
        </Link>

      </div>
    </header>
  );
}
