import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String },
    inventory: { type: Number, default: 0 },
    lastUpdated: { type: Date, default: Date.now },
});

export default mongoose.models.Product ||
mongoose.model("Product", ProductSchema);
