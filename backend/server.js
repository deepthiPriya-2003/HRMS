require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

// CORS MUST be enabled for frontend to connect
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

// Body parser
app.use(express.json());

// Import Routes
const authRoutes = require("./src/routes/authRoutes");
const employeeRoutes = require("./src/routes/employeeRoutes");
const teamRoutes = require("./src/routes/teamRoutes");

// Base routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/teams", teamRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("HRMS Backend Running with Routes");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
