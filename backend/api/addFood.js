import mongoose from "mongoose";
import dotenv from "dotenv";
import Food from "../models/Food.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

await Food.insertMany([
  { name: "Veg Burger", price: 120, category: "Fast Food" },
  { name: "Chicken Pizza", price: 250, category: "Fast Food" },
  { name: "Biryani", price: 180, category: "Main Course" }
]);

console.log("Food items added");
process.exit(0);
