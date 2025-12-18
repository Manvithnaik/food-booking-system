import mongoose from "mongoose";
import dotenv from "dotenv";
import Food from "../models/Food.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

export default async function handler(req, res) {
  const foods = await Food.find();
  res.status(200).json(foods);
}
