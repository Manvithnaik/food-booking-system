import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

export default async function handler(req, res) {
  res.status(200).json({ message: "MongoDB connected successfully" });
}
