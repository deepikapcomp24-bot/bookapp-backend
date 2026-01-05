import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#333" }}>
      {/* Home link for normal users */}
      {token && role !== "admin" && (
        <Link to="/" style={{ color: "white", marginRight: "15px" }}>
          Home
        </Link>
      )}

      {/* Admin Dashboard link for admin */}
      {token && role === "admin" && (
        <Link to="/admin" style={{ color: "white", marginRight: "15px" }}>
          Admin Dashboard
        </Link>
      )}

      {/* Login/Register links for guests */}
      {!token && (
        <>
          <Link to="/login" style={{ color: "white", marginRight: "15px" }}>
            Login
          </Link>
          <Link to="/register" style={{ color: "white", marginRight: "15px" }}>
            Register
          </Link>
        </>
      )}

      {/* Logout button for logged in users */}
      {token && (
        <button
          onClick={handleLogout}
          style={{
            background: "red",
            color: "white",
            border: "none",
            padding: "5px 10px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
