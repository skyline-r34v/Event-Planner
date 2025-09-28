import React, { useEffect, useState } from "react";
import axios from "axios";
import VenueCard from "../components/VenueCard";

export default function Dashboard() {
  const [venues, setVenues] = useState([]);
  const [vegGuests, setVegGuests] = useState(0);
  const [nonVegGuests, setNonVegGuests] = useState(0);
  const [budget, setBudget] = useState(0);
  const [location, setLocation] = useState("");
  const [homeCity, setHomeCity] = useState("");
  const [recommendCount, setRecommendCount] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);
  const [venuesPerPage] = useState(40);

  const fetchVenues = async () => {
    const res = await axios.get("http://localhost:8000/venues");
    setVenues(res.data);
    setRecommendCount(0);
  };

  const handleRecommend = async () => {
    const res = await axios.post("http://10.159.250.201:8000/recommend", {
      vegGuests: Number(vegGuests),
      nonVegGuests: Number(nonVegGuests),
      budget: Number(budget),
      location,
      homeCity,
    });
    setRecommendCount(res.data.count);
    setVenues(res.data.recommendations);
    setCurrentPage(1);
  };

  const handleScrape = async () => {
    try {
      const res = await axios.post("http://localhost:8000/scrape");
      if (res.data.success) {
        alert("Scraper ran successfully! ✅ Click on 'Import JSON' to load the data.");
      }
      // Optionally, you can still fetch existing venues if needed
      fetchVenues();
    } catch (error) {
      console.error("Scraper error:", error);
      alert("Failed to run scraper. ❌");
    }
  };


  const handleImport = async () => {
    await axios.post("http://localhost:8000/import");
    fetchVenues();
  };

  useEffect(() => {
    fetchVenues();
  }, []);

  // Pagination
  const indexOfLast = currentPage * venuesPerPage;
  const indexOfFirst = indexOfLast - venuesPerPage;
  const currentVenues = venues.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(venues.length / venuesPerPage);

  // Styles
  const styles = {
    page: {
      padding: "40px",
      background: "linear-gradient(135deg, #f1f1f1, #ffffff)",
      minHeight: "100vh",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    heading: {
      fontSize: "2rem",
      color: "#007BFF",
      marginBottom: "20px",
      textAlign: "center",
    },
    actions: {
      marginBottom: "20px",
      display: "flex",
      justifyContent: "center",
      gap: "10px",
      flexWrap: "wrap",
    },
    form: {
      marginBottom: "20px",
      display: "flex",
      gap: "10px",
      flexWrap: "wrap",
      justifyContent: "center",
    },
    input: {
      padding: "0.5rem 1rem",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "1rem",
      minWidth: "150px",
    },
    buttonPrimary: {
      backgroundColor: "#007BFF",
      color: "#fff",
      padding: "0.5rem 1rem",
      border: "none",
      borderRadius: "8px",
      fontSize: "1rem",
      cursor: "pointer",
      transition: "background-color 0.3s ease",
    },
    buttonSecondary: {
      backgroundColor: "#6c757d",
      color: "#fff",
      padding: "0.5rem 1rem",
      border: "none",
      borderRadius: "8px",
      fontSize: "1rem",
      cursor: "pointer",
      transition: "background-color 0.3s ease",
    },
    pagination: {
      marginTop: "20px",
      display: "flex",
      justifyContent: "center",
      gap: "10px",
      flexWrap: "wrap",
    },
    pageButton: (active) => ({
      padding: "5px 12px",
      backgroundColor: active ? "#007BFF" : "#fff",
      color: active ? "#fff" : "#000",
      border: "1px solid #ccc",
      borderRadius: "4px",
      cursor: "pointer",
      fontWeight: active ? "600" : "400",
    }),
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>📊 Dashboard</h1>

      <div style={styles.actions}>
        <button
          style={styles.buttonSecondary}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#5a6268")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#6c757d")}
          onClick={handleScrape}
        >
          🏃 Run Scraper
        </button>
        <button
          style={styles.buttonSecondary}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#5a6268")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#6c757d")}
          onClick={handleImport}
        >
          📥 Import JSON
        </button>
      </div>

      <div style={styles.form}>
        <input
          style={styles.input}
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Home City"
          value={homeCity}
          onChange={(e) => setHomeCity(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Veg Guests"
          type="number"
          value={vegGuests}
          onChange={(e) => setVegGuests(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Non-Veg Guests"
          type="number"
          value={nonVegGuests}
          onChange={(e) => setNonVegGuests(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Budget"
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
        <button
          style={styles.buttonPrimary}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#0056b3")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#007BFF")}
          onClick={handleRecommend}
        >
          🎯 Recommend Venues
        </button>
      </div>

      {recommendCount > 0 && (
        <h3 style={{ textAlign: "center" }}>
          🎉 Recommended Venues: {recommendCount}
        </h3>
      )}

      {/* grid for 3 cards in a row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {currentVenues.map((v) => (
          <VenueCard key={v._id} venue={v} />
        ))}
      </div>

      <div style={styles.pagination}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            style={styles.pageButton(i + 1 === currentPage)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
