
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

import Logo from "../../ui/Logo/Logo";
import Button from "../../ui/Button/Button";
import useAuth from "../../../context/useAuth";
import NotificationBell from "../NotificationBell/NotificationBell";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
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

      </div>
    </header>
  );
};

export default Navbar;
