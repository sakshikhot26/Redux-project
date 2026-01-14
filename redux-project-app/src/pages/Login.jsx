import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../features/auth/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(loginUser(formData)).unwrap();
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.msg ||
        JSON.stringify(err.response?.data) ||
        err.message ||
        "Login failed!"
      );
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Welcome Back!</h2>
      
      {/* Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        
        {/* Email */}
        <div style={styles.inputContainer}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        {/* Password */}
        <div style={styles.inputContainer}>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        {error && <p style={styles.error}>{error}</p>}

        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;

// ✅ Styles Object
const styles = {
  container: {
    maxWidth: "400px",
    margin: "60px auto",
    padding: "30px",
    borderRadius: "14px",
    background: "linear-gradient(145deg, #ffffff, #e6f2ff)",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
    fontFamily: "Poppins, sans-serif",
  },
  heading: {
    textAlign: "center",
    color: "#004aad",
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "22px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  inputContainer: {
    position: "relative",
  },
  input: {
    width: "100%",
    padding: "14px 12px",
    border: "2px solid #ced4da",
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
    transition: "0.3s ease",
  },
  button: {
    marginTop: "10px",
    width: "100%",
    padding: "14px",
    background: "linear-gradient(90deg, #007bff, #00c6ff)",
    color: "#fff",
    fontSize: "17px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s ease",
  },
  error: {
    color: "#b00020",
    fontSize: "14px",
    textAlign: "center",
    marginTop: "4px",
  },
};
