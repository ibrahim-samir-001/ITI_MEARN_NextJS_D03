import mongoose from "mongoose";

export function dbConnection() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error(
      "Please define the MONGODB_URI environment variable inside .env.local"
    );
  }

  if (mongoose.connection.readyState >= 1) {
    return;
  }

  mongoose
    .connect(MONGODB_URI)
    .then(() => console.log("Connected to DB"))
    .catch((err) => console.log("DB Connection Error", err));
}
