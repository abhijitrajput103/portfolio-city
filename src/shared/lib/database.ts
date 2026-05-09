import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is missing");
}

type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

export const connectDatabase = async (): Promise<void> => {
  try {
    if (connection.isConnected) {
      return;
    }

    const db = await mongoose.connect(MONGODB_URI, {
      dbName: "Portfolio_city",
    });

    connection.isConnected = db.connections[0].readyState;

    console.log("Database connected");
  } catch (error) {
    console.error("Database connection failed:", error);

    process.exit(1);
  }
};