import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Food from "./models/Food.js";
import cors from "cors";

// 🔽 ADD THESE
import registerRoute from "./api/register.js";
import ordersRoute from "./api/orders.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Existing API
app.get("/api/foods", async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch foods" });
  }
});

// 🔽 ADD THESE ROUTES
app.use("/api/register", registerRoute);
app.use("/api/orders", ordersRoute);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});

