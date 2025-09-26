require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const fs = require("fs");
const cors = require("cors");
const { exec } = require("child_process");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

// -------------------- ENV VARIABLES --------------------
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const SCRAPER_PATH = process.env.SCRAPER_PATH || "./scraper.py";
const PYTHON_PATH = process.env.PYTHON_PATH || "python3";

// -------------------- DATABASE CONNECTION --------------------
mongoose
  .connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// -------------------- SCHEMA --------------------
const venueSchema = new mongoose.Schema({
  venue_name: String,
  city: String,
  url: String,
  rating: Number,
  reviews: Number,
  location: String,
  venue_type: String,
  capacity_text: String,
  min_capacity: Number,
  max_capacity: Number,
  veg_plate_price: Number,
  non_veg_plate_price: Number,
  rooms: Number,
  about: String,
  images: [String]
}, { timestamps: true });

const Venue = mongoose.model("Venue", venueSchema);

// -------------------- HELPER FUNCTIONS --------------------
function parseNumberFromText(text) {
  if (!text) return null;
  const cleaned = String(text).replace(/[^\d]/g, "");
  return cleaned ? parseInt(cleaned, 10) : null;
}

function preprocessVenue(raw) {
  let minCap = null, maxCap = null;
  if (raw.capacity_text) {
    const parts = raw.capacity_text.split("-").map(s => s.replace(/[^\d]/g, ""));
    if (parts.length === 2) {
      minCap = parseInt(parts[0], 10);
      maxCap = parseInt(parts[1], 10);
    } else if (parts.length === 1) {
      minCap = 1;
      maxCap = parseInt(parts[0], 10);
    }
  }

  return {
    ...raw,
    rating: parseFloat(raw.rating) || null,
    reviews: parseNumberFromText(raw.reviews),
    min_capacity: minCap,
    max_capacity: maxCap,
    veg_plate_price: parseNumberFromText(raw.veg_plate_price),
    non_veg_plate_price: parseNumberFromText(raw.non_veg_plate_price),
    rooms: parseNumberFromText(raw.rooms)
  };
}

// -------------------- CITY COORDINATES --------------------
const cityFilePath = path.join(__dirname, "cities.json");
const cityCoordinates = JSON.parse(fs.readFileSync(cityFilePath, "utf8"));

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// -------------------- CRUD ROUTES --------------------
app.get("/venues", async (req, res) => {
  try {
    const venues = await Venue.find();
    res.json(venues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/venues/:id", async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) return res.status(404).json({ error: "Venue not found" });
    res.json(venue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/venues", async (req, res) => {
  try {
    const venue = new Venue(preprocessVenue(req.body));
    await venue.save();
    res.status(201).json(venue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/venues/:id", async (req, res) => {
  try {
    const venue = await Venue.findByIdAndUpdate(
      req.params.id,
      preprocessVenue(req.body),
      { new: true }
    );
    if (!venue) return res.status(404).json({ error: "Venue not found" });
    res.json(venue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/venues/:id", async (req, res) => {
  try {
    const venue = await Venue.findByIdAndDelete(req.params.id);
    if (!venue) return res.status(404).json({ error: "Venue not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- IMPORT ROUTE --------------------
app.post("/import", async (req, res) => {
  try {
    const raw = JSON.parse(fs.readFileSync("wedding_venues.json", "utf8"));
    const processed = raw.map(preprocessVenue);
    await Venue.insertMany(processed, { ordered: false });
    res.json({ success: true, count: processed.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- SCRAPER TRIGGER --------------------
app.post("/scrape", (req, res) => {
  const cmd = `${PYTHON_PATH} ${SCRAPER_PATH}`;
  console.log(`⚡ Running scraper: ${cmd}`);
  exec(cmd, { cwd: process.cwd() }, (error, stdout, stderr) => {
    if (error) return res.status(500).json({ error: error.message, stderr });
    res.json({ success: true, stdout });
  });
});

// -------------------- RECOMMENDATION ROUTE --------------------
app.post("/recommend", async (req, res) => {
  try {
    const { vegGuests, nonVegGuests, location, budget, homeCity } = req.body;
    const totalGuests = (vegGuests || 0) + (nonVegGuests || 0);

    const query = {};
    if (location) {
      query.$or = [
        { city: new RegExp(location, "i") },
        { location: new RegExp(location, "i") }
      ];
    }

    const venues = await Venue.find(query);

    const recommendations = venues.map(v => {
      const totalVegPrice = v.veg_plate_price * (vegGuests || 0) || 0;
      const totalNonVegPrice = v.non_veg_plate_price * (nonVegGuests || 0) || 0;
      const totalPrice = totalVegPrice + totalNonVegPrice;

      const pros = [], cons = [];

      // Capacity
      if (v.max_capacity && v.max_capacity >= totalGuests) pros.push(`Capacity supports ${totalGuests} guests`);
      else cons.push(`Might not fit all ${totalGuests} guests`);

      // Rooms
      if (v.rooms && v.rooms > 0) pros.push("Has rooms for guests");
      else cons.push("No rooms available");

      // Rating
      if (v.rating && v.rating >= 4) pros.push("Highly rated venue");
      else if (v.rating) cons.push("Average/low rating");

      // Budget
      if (budget) {
        if (totalPrice <= budget) pros.push(`Total price (${totalPrice}) is within budget`);
        else cons.push(`Total price (${totalPrice}) exceeds budget`);
      }

      // Distance calculation
      let distance = null;
      let distanceText = null;
      if (homeCity && cityCoordinates[homeCity] && cityCoordinates[v.city]) {
        const home = cityCoordinates[homeCity];
        const venueCity = cityCoordinates[v.city];
        const distKm = getDistanceKm(home.lat, home.lon, venueCity.lat, venueCity.lon);
        distance = distKm;

        // Format as "XX km YY m"
        const km = Math.floor(distKm);
        const m = Math.round((distKm - km) * 1000);
        distanceText = `${km} km ${m} m`;

        // Distance-based pros/cons
        if (distKm > 10) {
          cons.push(`Venue is far away (${distanceText})`);
        } else if (distKm <= 10 && distKm > 5) {
          pros.push(`Venue is not far (${distanceText})`);
        } else if (distKm <= 5) {
          pros.push(`Venue is nearby (${distanceText})`);
        }
      }

      return {
        ...v.toObject(),
        vegGuests,
        nonVegGuests,
        totalGuests,
        totalVegPrice,
        totalNonVegPrice,
        totalPrice,
        distance,       // numeric distance in km
        distanceText,   // formatted string
        pros,
        cons
      };
    });

    // Filter venues that at least have some capacity
    const filtered = recommendations.filter(v => v.max_capacity && v.max_capacity >= totalGuests);

    // Sort: distance first, then budget, then rating
    filtered.sort((a, b) => {
      if (homeCity && a.distance != null && b.distance != null) return a.distance - b.distance;
      if (budget) return Math.abs(budget - a.totalPrice) - Math.abs(budget - b.totalPrice);
      return (b.rating || 0) - (a.rating || 0);
    });

    res.json({ count: filtered.length, recommendations: filtered });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// -------------------- START SERVER --------------------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
