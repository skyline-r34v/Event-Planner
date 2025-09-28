import React from "react";

export default function About() {
  const styles = {
    container: {
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: "#1a202c",
      color: "#f7fafc",
      minHeight: "100vh",
      padding: "4rem 2rem",
    },
    content: {
      maxWidth: "900px",
      margin: "0 auto",
      textAlign: "center",
    },
    heading: {
      fontSize: "3rem",
      fontWeight: "700",
      marginBottom: "1.5rem",
      color: "#e53e3e",
    },
    paragraph: {
      fontSize: "1.2rem",
      lineHeight: 1.8,
      marginBottom: "2rem",
      color: "#e2e8f0",
    },
    sectionGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "2rem",
      marginTop: "3rem",
    },
    card: {
      backgroundColor: "#2d3748",
      borderRadius: "16px",
      padding: "2rem 1.5rem",
      boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
    },
    cardTitle: {
      fontSize: "1.5rem",
      fontWeight: "600",
      marginBottom: "0.75rem",
      color: "#e53e3e",
    },
    cardText: {
      fontSize: "1rem",
      lineHeight: 1.6,
      color: "#e2e8f0",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.heading}>About Us</h1>
        <p style={styles.paragraph}>
          At Event Planner, we provide curated wedding venues, trusted caterers, and professional planners to make your special day unforgettable. Our mission is to simplify wedding planning while delivering elegance and perfection.
        </p>

        {/* Mission, Vision, Values */}
        <div style={styles.sectionGrid}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🎯 Our Mission</h3>
            <p style={styles.cardText}>
              To make wedding planning stress-free, memorable, and elegant for every couple.
            </p>
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🌟 Our Vision</h3>
            <p style={styles.cardText}>
              To be the most trusted wedding planning platform, delivering excellence in every detail.
            </p>
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>💖 Our Values</h3>
            <p style={styles.cardText}>
              Creativity, professionalism, and dedication to turning dreams into reality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
