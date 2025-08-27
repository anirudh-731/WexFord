import mongoose from "mongoose";
const { Schema, model } = mongoose;

const PaymentSchema = new Schema(
  {
    name: { type: String, required: true },       // Name of the payer
    to_user: { type: String, required: true },    // Who receives the payment
    oid: { type: String, required: true },        // Order ID (from Razorpay)
    message: { type: String },                    // Optional message with the payment
    amount: { type: Number, required: true },     // Payment amount
    done: { type: Boolean, default: false },      // Whether payment was completed
  },
  { timestamps: true } // createdAt & updatedAt auto-managed
);

export default mongoose.models.Payment || model("Payment", PaymentSchema);
