import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { clearToken } from "../utils/auth";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/users");
      setUsers(res.data);
      setError("");
    } catch (err) {
      setError("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleLogout = () => {
    clearToken();
    navigate("/");
  };

  if (loading) return <p className="loader">Loading...</p>;

  if (error) {
    return (
      <div className="dashboard">
        <p className="error">{error}</p>
        <button onClick={fetchUsers}>Retry</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <b>{user.name}</b> – {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
