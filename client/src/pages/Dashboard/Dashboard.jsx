import { useAuth } from "../../context/AuthContext";

function Dashboard() {

  const { user, logout } = useAuth();

  return (

    <div
      style={{
        padding: "40px",
      }}
    >

      <h1>
        Welcome, {user?.fullName}
      </h1>

      <p>
        AstraSafe Secure Dashboard
      </p>

      <button
        className="auth-btn"
        onClick={logout}
        style={{
          maxWidth: "200px",
          marginTop: "20px",
        }}
      >
        Logout
      </button>

    </div>

  );
}

export default Dashboard;