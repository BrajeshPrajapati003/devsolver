
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

import Logo from "../../ui/Logo/Logo";
import Button from "../../ui/Button/Button";
import useAuth from "../../../context/useAuth";
import NotificationBell from "../NotificationBell/NotificationBell";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Logo />

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/blogs">Blogs</Link>
        </nav>

        <div className="nav-buttons">
          {user ? (
            <>
              <NotificationBell />

              <Link to="/create-blog" className="create-blog-link">
                + Create Blog
              </Link>

              <Link to="/profile" className="profile-link">
                {user.username || "My Profile"}
              </Link>

              <Button
                text="Logout"
                variant="outline"
                onClick={handleLogout}
              />
            </>
          ) : (
            <>
              <Link to="/login">
                <Button text="Login" variant="outline" />
              </Link>

              <Link to="/signup">
                <Button text="Sign Up" />
              </Link>
            </>
          )}
        </div>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav-links">
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/blogs" onClick={closeMenu}>Blogs</Link>
          </nav>

          <div className="mobile-nav-buttons">
            {user ? (
              <>
                <Link to="/create-blog" onClick={closeMenu}>
                  + Create Blog
                </Link>

                <Link to="/profile" onClick={closeMenu}>
                  {user.username || "My Profile"}
                </Link>

                <div className="mobile-notification">
                  <NotificationBell />
                </div>

                <Button
                  text="Logout"
                  variant="outline"
                  onClick={handleLogout}
                />
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu}>Login</Link>
                <Link to="/signup" onClick={closeMenu}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
