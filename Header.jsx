import { NavLink } from "react-router-dom"; // ✅ must use react-router-dom
import { MdCastForEducation } from "react-icons/md";

export const Header = () => {
  return (
    <div className="navbar-div">
      {/* Logo Section with NavLink */}
      <div className="logo">
        <NavLink to="/" className="logo-link">
          <MdCastForEducation className="logo-icon" />
          <span className="logo-text">EduSite</span>
        </NavLink>
      </div>

      {/* Links Section */}
      <div className="anchor-tags">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/course-details">Course Details</NavLink>
        <NavLink to="/lesson">Lesson</NavLink>
      </div>

      {/* Account Section */}
      <div className="account">
        <NavLink to="/sign-up">Sign Up/Sign-in</NavLink>
      </div>
    </div>
  );
};
