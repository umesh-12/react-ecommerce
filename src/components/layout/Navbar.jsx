import { Link, NavLink } from "react-router-dom";
import { APP_NAME } from "@/utils/constants";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">🛍️ {APP_NAME}</Link>

        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
        </nav>

        <div className="nav-actions">
          {/* Lesson 6 ma cart icon + count, Lesson 7 ma login button thapchhau */}
        </div>
      </div>
    </header>
  );
}