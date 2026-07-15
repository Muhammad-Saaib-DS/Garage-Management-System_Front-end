import { Link } from "react-router-dom";
import { Wrench } from "lucide-react";
import "./PublicNavbar.css";

export default function PublicNavbar() {
  return (
    <header className="public-navbar">
      <div className="public-navbar__inner">
        <Link to="/" className="public-navbar__brand">
          <span className="public-navbar__brand-icon">
            <Wrench size={16} strokeWidth={2.5} />
          </span>
          <span>GMS Garage Manager</span>
        </Link>

        <nav className="public-navbar__links">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#testimonials">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>

        <Link to="/login" className="public-navbar__cta">
          Admin Login
        </Link>
      </div>
    </header>
  );
}