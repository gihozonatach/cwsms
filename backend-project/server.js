const express = require("express");
const cors = require("cors");
const db = require("./config/db");
require("dotenv").config();

const carRoutes = require("./routes/carRoutes");
const packageRoutes = require("./routes/packageRoutes");
const servicePackageRoutes = require("./routes/servicePackageRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok", message: "Server and database are connected." });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Database connection failed.", error: error.message });
  }
});

app.use("/api/cars", carRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/service-packages", servicePackageRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/reports", reportRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((error, req, res, next) => {
  res.status(500).json({ message: "Unexpected server error.", error: error.message });
});

app.listen(PORT, () => {
  console.log(`CWSMS backend running on http://localhost:${PORT}`);
});
