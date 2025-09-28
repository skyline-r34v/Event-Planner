import React from "react";
import { Link } from "react-router-dom";
import { isLoggedIn, logout } from "../utils/auth";

export default function Navbar() {
  const handleLogout = () => {
    logout();
    window.location.href = "/login"; // redirect on logout
  };

  const styles = {
    nav: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 40px",
      backgroundColor: "#1a202c",
      fontFamily: "'Poppins', sans-serif",
      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
    },
    logo: {
      fontSize: "1.8rem",
      fontWeight: "700",
      color: "#e53e3e",
      textDecoration: "none",
      cursor: "pointer",
    },
    linksContainer: {
      display: "flex",
      gap: "25px",
      alignItems: "center",
    },
    link: {
      color: "#f7fafc",
      textDecoration: "none",
      fontSize: "1rem",
      fontWeight: "500",
      transition: "all 0.3s ease",
      position: "relative",
    },
    linkHover: {
      color: "#e53e3e",
    },
    button: {
      backgroundColor: "#e53e3e",
      color: "#fff",
      border: "none",
      padding: "6px 16px",
      borderRadius: "9999px",
      fontSize: "0.95rem",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
  };

  return (
    <nav style={styles.nav}>
      {/* Logo */}
      <a href="/" style={styles.logo}>
        💍 Wedding Event Planner
      </a>

      {/* Links */}
      <div style={styles.linksContainer}>
        <Link
          to="/"
          style={styles.link}
          onMouseEnter={(e) => (e.target.style.color = styles.linkHover.color)}
          onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
        >
          Home
        </Link>
        <Link
          to="/about"
          style={styles.link}
          onMouseEnter={(e) => (e.target.style.color = styles.linkHover.color)}
          onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
        >
          About
        </Link>
        <Link
          to="/contact"
          style={styles.link}
          onMouseEnter={(e) => (e.target.style.color = styles.linkHover.color)}
          onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
        >
          Contact
        </Link>

        {isLoggedIn() ? (
          <>
            <Link
              to="/dashboard"
              style={styles.link}
              onMouseEnter={(e) => (e.target.style.color = styles.linkHover.color)}
              onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
            >
              Dashboard
            </Link>
            <button
              style={styles.button}
              onMouseEnter={(e) => { e.target.style.backgroundColor = "#c53030"; e.target.style.transform = "scale(1.05)"; }}
              onMouseLeave={(e) => { e.target.style.backgroundColor = "#e53e3e"; e.target.style.transform = "scale(1)"; }}
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={styles.link}
            onMouseEnter={(e) => (e.target.style.color = styles.linkHover.color)}
            onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
