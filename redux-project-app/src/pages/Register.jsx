import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../features/auth/authSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(registerUser(formData)).unwrap();
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed!");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Create Your Account</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="text"
          name="contactNumber"
          placeholder="Contact Number"
          value={formData.contactNumber}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          style={styles.input}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;

const styles = {
  container: {
    maxWidth: "450px",
    margin: "60px auto",
    padding: "32px",
    borderRadius: "16px",
    background: "linear-gradient(145deg, #f9faff, #e6f4ff)",
    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.12)",
    fontFamily: "Inter, sans-serif",
  },
  heading: {
    textAlign: "center",
    color: "#1a1a2e",
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "24px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  input: {
    width: "100%",
    padding: "14px 12px",
    border: "2px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
    transition: "0.2s ease",
  },
  button: {
    marginTop: "10px",
    width: "100%",
    padding: "14px",
    background: "linear-gradient(90deg, #28a745, #3bcf75)",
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
