import { Wrench } from "lucide-react";
import "./PublicFooter.css";

export default function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="public-footer__inner">
        <div>
          <div className="public-footer__brand">
            <span className="public-footer__brand-icon">
              <Wrench size={15} strokeWidth={2.5} />
            </span>
            GMS Garage Manager
          </div>
          <p className="public-footer__tagline">
            Honest mechanical work, tracked properly — from intake to invoice.
          </p>
        </div>

        <div className="public-footer__col">
          <h4>Contact</h4>
          <p className="mono">+92 300 1234567</p>
          <p className="mono">info@gmsgarage.example</p>
          <p>Sector F-10, Islamabad</p>
        </div>

        <div className="public-footer__col">
          <h4>Hours</h4>
          <p>Mon – Sat: 9:00 AM – 8:00 PM</p>
          <p>Sunday: Closed</p>
        </div>
      </div>

      <div className="public-footer__bottom">
        © {new Date().getFullYear()} GMS Garage Manager. Built as a database + full-stack project.
      </div>
    </footer>
  );
}