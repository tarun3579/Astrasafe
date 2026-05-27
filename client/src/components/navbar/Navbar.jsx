import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="logo">
        AstraSafe
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        {/* IF USER LOGGED IN */}
        {user ? (
          <>
            <li>
              <Link to="/dashboard">
                Dashboard
              </Link>
            </li>


            <li>
              <Link to="/contacts">
                Contacts
              </Link>
            </li>
            <li>
              <Link to="/journeys">
                Journeys
              </Link>
            </li>
            <li>
              <Link to="/notifications">
                Notifications
              </Link>
            </li>
            <li>
              <Link to="/guardian-alerts">
                Guardian Alerts
              </Link>
            </li>
            <li>
              <Link to="/incidents">
                Incidents
              </Link>
            </li>
            <li>
              <Link to="/profile">
                Profile
              </Link>
            </li>

            <li>
              <button
                className="nav-btn"
                onClick={logout}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/login">
                Login
              </Link>
            </li>

            <li>
              <Link to="/register">
                Register
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;