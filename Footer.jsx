import { NavLink } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="footer-div">
      <div className="footer-left">
        <h3 className="footer-logo">EduSite</h3>
        <p>© {new Date().getFullYear()} EduSite. All rights reserved.</p>
      </div>

      <div className="footer-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/courses">Courses</NavLink>
      </div>

      <div className="footer-socials">
        <NavLink to="https://www.facebook.com/share/16xmWfTQwA/" target="_blank">Facebook</NavLink>
        <NavLink to="https://www.instagram.com/umaid_shahzad_mughal?utm_source=qr&igsh=MTB5ZGMyc2E0c2wxNA==" target="_blank">Instagram</NavLink>
      </div>
    </footer>
  );
};
