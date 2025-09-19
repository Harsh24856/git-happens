// back/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const db = require("./db");
const websocketService = require("./services/websocketService");



// routes
const signup = require("./routes/register");
const login = require("./routes/login");
const supabaseAuth = require("./routes/supabaseAuth");
// use the diff route file we created
const maternalHealth = require("./routes/maternal_health");
const maternalHealthSupabase = require("./routes/maternal_health_supabase");
const postDeliveryAdvice = require("./routes/postDeliveryAdvice");
const geminiLive = require("./routes/geminiLive");
const referrals = require("./routes/referrals");
const dashboard = require("./routes/dashboard");
const survey = require("./routes/survey");


// auth middleware (simple auth-only middleware you added earlier)
const { requireAuth } = require("./middleware/auth");
const { requireSupabaseAuth } = require("./middleware/supabaseAuth");
const { requireDb } = require("./middleware/dbCheck");

const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: (process.env.FRONTEND_ORIGIN || "http://localhost:5173")
      .split(",")
      .map((s) => s.trim()),
  })
);
app.use(express.json());


// Health check
app.get("/", async (req, res) => {
  const status = {
    server: "running",
    timestamp: new Date().toISOString(),
    services: {}
  };

  // Check Supabase
  try {
    await db.testConnection();
    status.services.supabase = "connected";
  } catch (error) {
    status.services.supabase = "disconnected";
  }

  // Check Gemini API
  status.services.gemini = process.env.GEMINI_API_KEY ? "configured" : "not configured";
  
  // Check WebSocket service
  status.services.websocket = websocketService.getStats();

  res.json(status);
});

// Legacy Auth routes (keep for backward compatibility)
app.post("/register", signup);
app.post("/login", login);

// New Supabase Auth routes
app.use("/api/auth", supabaseAuth);

// maternal db creation (requires database)
app.use("/maternal-health", requireAuth, requireDb, maternalHealth);

// Supabase-based maternal health (new, preferred)
app.use("/api/maternal-health", requireSupabaseAuth, requireDb, maternalHealthSupabase);

// Post-delivery AI advice
app.use("/api/post-delivery", requireSupabaseAuth, postDeliveryAdvice);

// Gemini Live API routes
app.use("/api/gemini-live", requireSupabaseAuth, geminiLive);

// Referrals management
app.use("/api/referrals", requireSupabaseAuth, referrals);

// Dashboard and survey routes
app.use("/dashboard", dashboard, survey);


const PORT = process.env.PORT || 3000;

// Try to connect to Supabase
db.testConnection()
  .then(() => {
    console.log("✅ Connected to Supabase");
  })
  .catch((err) => {
    console.warn("⚠️  Supabase not configured:", err.message);
    console.log("📝 Server will run without database features");
    console.log("💡 To fix this:");
    console.log("   1. Create a Supabase project at https://supabase.com");
    console.log("   2. Add SUPABASE_URL and SUPABASE_ANON_KEY to .env");
    console.log("   3. Restart the server");
  });

// Initialize WebSocket service
websocketService.initialize(server);

// Start server regardless of database connection
server.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log("🤖 Gemini AI integration is available");
  console.log("🎙️ Gemini Live WebSocket service initialized");
  if (process.env.GEMINI_API_KEY) {
    console.log("🔑 Gemini API key configured");
  } else {
    console.log("❌ Gemini API key missing");
  }
});