const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");


const customerRoutes = require("./routes/customerRoutes");
const partnerRoutes = require("./routes/partnerRoutes");

const internationalRoutes = require("./routes/internationalShipping");
const sheinRoutes = require("./routes/sheinRoutes");
const localShippingRoutes = require("./routes/localShipping");
const chineseRoutes = require("./routes/chineseRoutes");
const ordersRoutes = require("./routes/orders");
const adminRoutes = require("./routes/adminRoutes");



const app = express();

const PORT = 5000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://mongo:27017/mirhalgo";

// ======================
//   MIDDLEWARE (مهم)
// ======================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// ======================
//   MONGO CONNECT
// ======================
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ Mongo connected successfully");
  } catch (err) {
    console.error("❌ Mongo connection error:", err.message);
    setTimeout(connectDB, 3000); // retry after 3 sec
  }
};

connectDB();

mongoose.connection.on("error", (err) => {
  console.error("⚠️ MongoDB error:", err.message);
});

mongoose.connection.on("disconnected", () => {
  console.log("🔄 MongoDB disconnected... reconnecting");
  connectDB();
});

// ======================
//        ROUTES
// ======================
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// عملاء/شركاء
app.use("/api/customer", customerRoutes);
app.use("/api/partner", partnerRoutes);

// شحن
app.use("/api/shipping/international", internationalRoutes);
app.use("/api/shipping/local", localShippingRoutes);
app.use("/api/shein", sheinRoutes);
app.use("/api/chinese", chineseRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/admin", adminRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));




// ======================
//    START SERVER
// ======================
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
