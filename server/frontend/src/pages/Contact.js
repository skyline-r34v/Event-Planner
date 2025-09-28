import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const styles = {
    container: {
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: "#1a202c",
      color: "#f7fafc",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "4rem 2rem",
    },
    content: {
      backgroundColor: "#2d3748",
      padding: "3rem 2rem",
      borderRadius: "16px",
      maxWidth: "600px",
      width: "100%",
      boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
    },
    heading: {
      fontSize: "2.5rem",
      fontWeight: "700",
      marginBottom: "1.5rem",
      color: "#e53e3e",
      textAlign: "center",
    },
    paragraph: {
      fontSize: "1rem",
      marginBottom: "1rem",
      color: "#e2e8f0",
      textAlign: "center",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      marginTop: "1.5rem",
    },
    input: {
      padding: "0.75rem 1rem",
      borderRadius: "10px",
      border: "none",
      fontSize: "1rem",
      outline: "none",
      backgroundColor: "#1a202c",
      color: "#f7fafc",
      borderBottom: "2px solid #e53e3e",
      transition: "0.3s",
    },
    textarea: {
      padding: "0.75rem 1rem",
      borderRadius: "10px",
      border: "none",
      fontSize: "1rem",
      outline: "none",
      backgroundColor: "#1a202c",
      color: "#f7fafc",
      borderBottom: "2px solid #e53e3e",
      minHeight: "120px",
      transition: "0.3s",
      resize: "vertical",
    },
    button: {
      backgroundColor: "#e53e3e",
      color: "#fff",
      padding: "0.75rem 2rem",
      border: "none",
      borderRadius: "9999px",
      fontSize: "1rem",
      fontWeight: "500",
      cursor: "pointer",
      transition: "0.3s",
      marginTop: "1rem",
    },
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent!\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.heading}>Contact Us</h1>
        <p style={styles.paragraph}>Email: info@weddingvenues.com</p>
        <p style={styles.paragraph}>Phone: +91 1234567890</p>

        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            style={styles.textarea}
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit" style={styles.button}>Send Message</button>
        </form>
      </div>
    </div>
  );
}
