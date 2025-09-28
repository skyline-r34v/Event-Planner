import React, { useState } from "react";
import { login } from "../utils/auth";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login({ username, password })) {
      // Redirect using window.location.href
      window.location.href = "/dashboard";
    } else {
      setError("Invalid credentials");
    }
  };

  const styles = {
    container: {
      fontFamily: "'Poppins', sans-serif",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      backgroundColor: "#1a202c",
      color: "#f7fafc",
      padding: "2rem",
    },
    card: {
      backgroundColor: "#2d3748",
      padding: "3rem 2rem",
      borderRadius: "16px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
      width: "100%",
      maxWidth: "400px",
      textAlign: "center",
    },
    heading: {
      fontSize: "2.5rem",
      fontWeight: "700",
      marginBottom: "2rem",
      color: "#e53e3e",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
    },
    input: {
      padding: "0.75rem 1rem",
      borderRadius: "12px",
      border: "none",
      fontSize: "1rem",
      outline: "none",
      backgroundColor: "#1a202c",
      color: "#f7fafc",
      borderBottom: "2px solid #e53e3e",
      transition: "0.3s",
    },
    button: {
      backgroundColor: "#e53e3e",
      color: "#fff",
      padding: "0.75rem 1rem",
      border: "none",
      borderRadius: "9999px",
      fontSize: "1rem",
      cursor: "pointer",
      fontWeight: "500",
      transition: "0.3s",
      marginTop: "0.5rem",
    },
    error: {
      color: "#f56565",
      fontSize: "0.9rem",
      marginTop: "0.5rem",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Login</h1>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            style={styles.input}
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            style={styles.button}
            type="submit"
            onMouseEnter={(e) => { e.target.style.backgroundColor = "#c53030"; e.target.style.transform = "scale(1.05)"; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = "#e53e3e"; e.target.style.transform = "scale(1)"; }}
          >
            Login
          </button>
          {error && <p style={styles.error}>{error}</p>}
        </form>
      </div>
    </div>
  );
}
