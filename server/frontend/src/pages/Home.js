import React from "react";

// Sample Data
const features = [
  { icon: "🏛️", title: "Curated Venues", desc: "Handpicked venues to match your style and budget." },
  { icon: "🍽️", title: "Premium Catering", desc: "Delight your guests with top-tier menus." },
  { icon: "🎶", title: "Entertainment", desc: "Live bands, DJs, and performers for every taste." },
  { icon: "💐", title: "Decor & Styling", desc: "Elegant floral arrangements and bespoke themes." },
];

const testimonials = [
  { name: "Emily R.", role: "Bride", text: "Event Planner made our wedding magical and stress-free!" },
  { name: "James L.", role: "Groom", text: "The venue selection and catering were outstanding!" },
  { name: "Sophia K.", role: "Client", text: "Highly recommend! Everything was organized perfectly." },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1529634890930-1efc86cfb8c5",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  "https://images.unsplash.com/photo-1532712938314-cc62d88cfd8c",
  "https://images.unsplash.com/photo-1519741497674-611481863552",
];

export default function Home() {
  const styles = {
    container: { fontFamily: "'Poppins', sans-serif", backgroundColor: "#1a202c", color: "#f7fafc" },

    /* Hero Section */
    hero: { display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", minHeight: "80vh", textAlign: "center", padding: "4rem 2rem", background: "linear-gradient(135deg, #2d3748, #1a202c)" },
    heading: { fontSize: "3rem", fontWeight: "700", marginBottom: "1rem" },
    subheading: { fontSize: "1.25rem", maxWidth: "600px", marginBottom: "2rem", color: "#e2e8f0" },
    ctaButton: { backgroundColor: "#e53e3e", color: "#fff", padding: "0.75rem 2rem", border: "none", borderRadius: "9999px", fontSize: "1rem", cursor: "pointer", transition: "0.3s" },

    /* Features Section */
    featuresSection: { padding: "4rem 2rem", textAlign: "center", backgroundColor: "#1a202c" },
    featuresHeading: { fontSize: "2.2rem", color: "#f7fafc", marginBottom: "3rem", fontWeight: "700" },
    featuresGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2rem", maxWidth: "1100px", margin: "0 auto" },
    featureCard: { backgroundColor: "#2d3748", borderRadius: "16px", padding: "2rem 1.5rem", boxShadow: "0 6px 16px rgba(0,0,0,0.2)" },
    featureIcon: { fontSize: "2.5rem", marginBottom: "1rem" },
    featureTitle: { fontSize: "1.3rem", fontWeight: "600", marginBottom: "0.5rem", color: "#e53e3e" },
    featureDesc: { color: "#e2e8f0", fontSize: "0.95rem" },

    /* Gallery Section */
    gallerySection: { padding: "4rem 2rem", textAlign: "center", backgroundColor: "#111827" },
    galleryHeading: { fontSize: "2.2rem", color: "#f7fafc", marginBottom: "3rem", fontWeight: "700" },
    galleryGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", maxWidth: "1100px", margin: "0 auto" },
    galleryImage: { width: "100%", height: "220px", objectFit: "cover", borderRadius: "14px", boxShadow: "0 6px 16px rgba(0,0,0,0.3)", border: "4px solid #1a202c" },

    /* Testimonial Section */
    testimonialSection: { padding: "4rem 2rem", textAlign: "center", backgroundColor: "#1a202c" },
    testimonialHeading: { fontSize: "2.2rem", color: "#f7fafc", marginBottom: "3rem", fontWeight: "700" },
    testimonialGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2rem", maxWidth: "1000px", margin: "0 auto" },
    testimonialCard: { backgroundColor: "#2d3748", borderRadius: "16px", padding: "2rem 1.5rem", boxShadow: "0 6px 16px rgba(0,0,0,0.2)" },
    testimonialText: { color: "#e2e8f0", marginBottom: "1rem", fontStyle: "italic" },
    testimonialName: { color: "#e53e3e", fontWeight: "600" },
    testimonialRole: { color: "#cbd5e0", fontSize: "0.85rem" },

    /* CTA Banner */
    ctaBanner: { background: "linear-gradient(135deg, #e53e3e, #a62323)", color: "#fff", padding: "3rem 2rem", textAlign: "center" },
    ctaHeading: { fontSize: "2rem", marginBottom: "1rem", fontWeight: "700" },
    ctaButtonWhite: { backgroundColor: "#fff", color: "#e53e3e", padding: "0.75rem 2rem", border: "none", borderRadius: "9999px", fontSize: "1rem", cursor: "pointer", fontWeight: "500", transition: "0.3s" },
  };

  return (
    <div style={styles.container}>
      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heading}>💍 Plan Your Dream Wedding</h1>
        <p style={styles.subheading}>Discover top venues, caterers, and planners to make your special day unforgettable.</p>
        <button
          style={styles.ctaButton}
          onMouseEnter={(e) => { e.target.style.backgroundColor = "#a62323"; e.target.style.transform = "scale(1.05)"; }}
          onMouseLeave={(e) => { e.target.style.backgroundColor = "#e53e3e"; e.target.style.transform = "scale(1)"; }}
        >
          Get Started
        </button>
      </section>

      {/* Features */}
      <section style={styles.featuresSection}>
        <h2 style={styles.featuresHeading}>Why Couples Choose Us</h2>
        <div style={styles.featuresGrid}>
          {features.map((f, idx) => (
            <div key={idx} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <div style={styles.featureTitle}>{f.title}</div>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section style={styles.gallerySection}>
        <h2 style={styles.galleryHeading}>Wedding Inspirations</h2>
        <div style={styles.galleryGrid}>
          {galleryImages.map((img, idx) => (
            <img key={idx} style={styles.galleryImage} src={img} alt={`Gallery ${idx + 1}`} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={styles.testimonialSection}>
        <h2 style={styles.testimonialHeading}>What Our Clients Say</h2>
        <div style={styles.testimonialGrid}>
          {testimonials.map((t, idx) => (
            <div key={idx} style={styles.testimonialCard}>
              <p style={styles.testimonialText}>"{t.text}"</p>
              <p style={styles.testimonialName}>{t.name}</p>
              <p style={styles.testimonialRole}>{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={styles.ctaBanner}>
        <h2 style={styles.ctaHeading}>Ready to create your perfect day?</h2>
        <button
          style={styles.ctaButtonWhite}
          onMouseEnter={(e) => { e.target.style.backgroundColor = "#fef6f7"; e.target.style.color = "#a62323"; }}
          onMouseLeave={(e) => { e.target.style.backgroundColor = "#fff"; e.target.style.color = "#e53e3e"; }}
        >
          Contact Us
        </button>
      </section>
    </div>
  );
}
