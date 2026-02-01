require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const axios = require("axios"); // ✅ Added
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const leadRoutes = require("./routes/leadRoutes");
const salesTeamRoutes = require("./routes/salesTeamRoutes");
const profileRoutes = require("./routes/profileRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();

/* ===============================
   1️⃣ Database Connection
================================ */
connectDB();

/* ===============================
   2️⃣ CORS CONFIG (Local + Render)
================================ */
const allowedOrigins = [
  "http://localhost:5173",
  "https://digiunix-ai-crm-model-1.onrender.com",
  "https://digiunix-ai-crm-model.onrender.com"
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow Postman / curl
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("CORS not allowed"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

/* ===============================
   3️⃣ Middlewares
================================ */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* serve uploaded files (profile image etc.) */
app.use("/uploads", express.static("uploads"));

/* ===============================
   4️⃣ API Routes
================================ */
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/sales-teams", salesTeamRoutes);
app.use("/api", profileRoutes);
app.use("/api/transactions", transactionRoutes);

/* ===============================
   5️⃣ Health Check Route
================================ */
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 DigiUnix CRM Backend is running on Render",
  });
});

/* ===============================
   6️⃣ Global Error Handler
================================ */
app.use((err, req, res, next) => {
  console.error("❌ Global Error:", err.message);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* ===============================
   7️⃣ Start Server
================================ */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

/* ===============================
   8️⃣ Keep-Alive / Self Ping
================================ */
setInterval(() => {
  const url = process.env.SERVER_URL || `http://localhost:${PORT}/`;
  axios.get(url)
    .then(() => console.log("✅ Pinged self to stay awake"))
    .catch(err => console.log("❌ Error pinging self:", err.message));
}, 5 * 60 * 1000); // every 5 minutes
