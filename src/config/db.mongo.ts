import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config()

const mongoUrl = process.env.MONGO_URL;

if (!mongoUrl) {
  throw new Error("mongo url error");
}

export const connectMongo = async () => {
  try {
    await mongoose.connect(mongoUrl); 
    console.log("MongoDB is connected");
  } catch (err) {
    console.error("mongodb connection error:", err);
  }
};
