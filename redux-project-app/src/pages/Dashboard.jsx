import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout, getUserInfo } from "../features/auth/authSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(getUserInfo());
    }
  }, [token, user, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "30px",
        background: "linear-gradient(145deg, #ffffff, #f2f6fc)",
        borderRadius: "16px",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontWeight: "700",
          fontSize: "28px",
          color: "#333",
        }}
      >
        👋 Welcome, {user?.name || "User"}!
      </div>

      {/* Info Card */}
      <div
        style={{
          padding: "20px",
          borderRadius: "14px",
          background: "#fff",
          boxShadow: "0 4px 14px rgba(0, 0, 0, 0.06)",
          marginBottom: "24px",
        }}
      >
        <p style={{ fontSize: "16px", color: "#555", margin: "8px 0" }}>
          <strong>Email:</strong> {user?.email}
        </p>
        <p style={{ fontSize: "16px", color: "#555", margin: "8px 0" }}>
          <strong>Contact:</strong> {user?.contactNumber}
        </p>
        <p style={{ fontSize: "16px", color: "#555", margin: "8px 0" }}>
          <strong>Address:</strong> {user?.address}
        </p>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        style={{
          width: "100%",
          padding: "14px 0",
          background: "linear-gradient(90deg, #0066ff, #00ccff)",
          color: "#fff",
          fontSize: "18px",
          fontWeight: "600",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "transform 0.2s, opacity 0.2s",
        }}
        onMouseEnter={(e) => {
          e.target.style.opacity = "0.9";
          e.target.style.transform = "scale(1.02)";
        }}
        onMouseLeave={(e) => {
          e.target.style.opacity = "1";
          e.target.style.transform = "scale(1)";
        }}
      >
        🚪 Logout
      </button>
    </div>
  );
};

export default Dashboard;
