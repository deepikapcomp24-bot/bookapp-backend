import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>
      <p style={styles.subtitle}>Welcome Admin 👑</p>

      <div style={styles.buttons}>
        <button onClick={() => navigate("/admin/add-book")}>
          ➕ Add New Book
        </button>

        <button onClick={() => navigate("/admin/books")}>
          📚 View All Books
        </button>

        <button onClick={() => navigate("/admin/users")}>
          👥 View Users
        </button>

        <button onClick={() => navigate("/admin/rentals")}>
          🔁 Manage Rentals
        </button>
      </div>

      <button onClick={logout} style={styles.logout}>
        🚪 Logout
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "60px",
  },
  title: {
    fontSize: "32px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "30px",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "30px",
  },
  logout: {
    backgroundColor: "red",
    color: "white",
    padding: "10px 24px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default AdminDashboard;
