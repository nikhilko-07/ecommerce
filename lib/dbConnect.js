// lib/dbConnect.js
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

export const dbConnect = async () => {
    try {
        await mongoose.connect("mongodb+srv://nikhilkohli2407:nikhil123@cluster0.jmcrcyy.mongodb.net/?appName=Cluster0");
        console.log("✅ MongoDB connected");
    } catch (error) {
        console.error("❌ MongoDB connection error:", error);
    }
};
