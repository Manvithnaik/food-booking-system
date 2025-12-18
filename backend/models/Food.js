import mongoose from "mongoose";

const FoodSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String
});

export default mongoose.models.Food || mongoose.model("Food", FoodSchema);
