import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          فرابال صنعت
        </Link>
        <div className="navbar-links">
          <Link to="/" className="navbar-link">
            خانه
          </Link>
          <Link to="/checkout" className="navbar-link">
            سبد خرید
          </Link>
        </div>
        {!user ? (
          <div className="navbar-auth">
            <Link to="/auth" className="btn btn-secondary">
              ورود
            </Link>
            <Link to="/auth" className="btn btn-primary">
              ثبت نام
            </Link>
          </div>
        ) : (
          <div className="navbar-user">
            <p className="navbar-greeting">سلام, {user.email}</p>
            <button className="btn btn-secondary" onClick={logout}>
              خروج
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
