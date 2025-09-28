import React from "react";

export default function VenueCard({ venue }) {
  const styles = {
    card: {
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      padding: "16px",
      transition: "transform 0.25s ease, box-shadow 0.25s ease",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      cursor: "pointer",
    },
    cardHover: {
      transform: "translateY(-3px)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
    },
    image: {
      width: "100%",
      height: "200px",
      objectFit: "cover",
      borderRadius: "10px",
    },
    content: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      flex: 1,
    },
    title: {
      fontSize: "1.25rem",
      fontWeight: "700",
      color: "#2563EB",
      marginBottom: "6px",
    },
    text: {
      fontSize: "0.95rem",
      color: "#444",
      lineHeight: 1.5,
      margin: 0,
    },
    label: {
      fontWeight: "600",
      color: "#333",
    },
  };

  const [hover, setHover] = React.useState(false);

  return (
    <div
      style={{ ...styles.card, ...(hover ? styles.cardHover : {}) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* single main image */}
      {venue.images && venue.images.length > 0 && (
        <img
          loading="lazy"
          src={venue.images[0]}
          alt={`${venue.venue_name} main`}
          style={styles.image}
        />
      )}

      {/* details below */}
      <div style={styles.content}>
        <h3 style={styles.title}>🏛️ {venue.venue_name}</h3>
        <p style={styles.text}>
          <span style={styles.label}>📍 City:</span> {venue.city}
        </p>
        <p style={styles.text}>
          <span style={styles.label}>📌 Location:</span> {venue.location}
        </p>
        <p style={styles.text}>
          <span style={styles.label}>⭐ Rating:</span> {venue.rating || "N/A"}
        </p>
        <p style={styles.text}>
          <span style={styles.label}>👥 Capacity:</span>{" "}
          {venue.capacity_text || "N/A"}
        </p>
        <p style={styles.text}>
          <span style={styles.label}>📊 Min:</span> {venue.min_capacity || "N/A"}{" "}
          <span style={styles.label}>| Max:</span>{" "}
          {venue.max_capacity || "N/A"}
        </p>
        <p style={styles.text}>
          <span style={styles.label}>🥗 Veg Price:</span>{" "}
          {venue.veg_plate_price || "N/A"}{" "}
          <span style={styles.label}>| 🍗 Non-Veg:</span>{" "}
          {venue.non_veg_plate_price || "N/A"}
        </p>
        <p style={styles.text}>
          <span style={styles.label}>🛏️ Rooms:</span> {venue.rooms || 0}
        </p>
        {venue.pros?.length > 0 && (
          <p style={styles.text}>
            <span style={styles.label}>✅ Pros:</span> {venue.pros.join(", ")}
          </p>
        )}
        {venue.cons?.length > 0 && (
          <p style={styles.text}>
            <span style={styles.label}>⚠️ Cons:</span> {venue.cons.join(", ")}
          </p>
        )}
        <p style={styles.text}>
          <span style={styles.label}>🚗 Distance From Home:</span>{" "}
          {venue.distanceText || 0}
        </p>
      </div>
    </div>
  );
}
