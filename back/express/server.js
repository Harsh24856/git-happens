// back/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");



// routes
const signup = require("./routes/register");
const login = require("./routes/login");
// use the diff route file we created
const maternalHealth = require("./routes/maternal_health");
const dashboard=require("./routes/dashboard")
const survey= require("./routes/survey")
const postDeliveryRouter = require("./routes/post");



// auth middleware (simple auth-only middleware you added earlier)
const { requireAuth } = require("./middleware/auth");

const app = express();

app.use(
  cors({
    origin: (process.env.FRONTEND_ORIGIN || "http://localhost:5173"||"http://localhost:5176")
      .split(",")
      .map((s) => s.trim()),
  })
);
app.use(express.json());


// Health check
app.get("/", (req, res) => res.json({ ok: true }));

// Auth routes
app.post("/register", signup);
app.post("/login", login);

// maternal db creation
app.use("/maternal-health", requireAuth, maternalHealth);
app.use("/post-delivery",postDeliveryRouter);
app.use("/dashboard",dashboard, survey);



const PORT = process.env.PORT || 3000;

db.query("SELECT 1")
  .then(() => {
    console.log("✅ Connected to PostgreSQL");
    app.listen(PORT, () =>
      console.log(`✅ Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("DB connection failed:", err);
    process.exit(1);
  });