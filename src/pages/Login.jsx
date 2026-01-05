import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // default role
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Predefined admin credentials
  const adminEmail = "admin@example.com";
  const adminPassword = "admin123";

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (role === "admin") {
      // Check predefined admin credentials
      if (email === adminEmail && password === adminPassword) {
        localStorage.setItem("token", "admin-token"); // example token
        localStorage.setItem("role", "admin");
        navigate("/admin");
      } else {
        setError("Invalid admin credentials");
      }
    } else {
      // Normal user login (replace with your backend API call if needed)
      if (email && password) {
        localStorage.setItem("token", "user-token"); // example token
        localStorage.setItem("role", "user");
        navigate("/");
      } else {
        setError("Please enter valid user credentials");
      }
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login to Bookstore</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="signup-text">
          Don&apos;t have an account?{" "}
          <span
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => navigate("/register")}
          >
            Create Account
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
