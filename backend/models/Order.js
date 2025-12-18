import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  items: Array,
  totalAmount: Number,
  status: String,
  createdAt: Date,
});

export default mongoose.model("Order", OrderSchema);
