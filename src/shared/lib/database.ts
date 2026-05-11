import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is missing");
}

type ConnectionObject = {
  isConnected?: number;
};

export class DatabaseConnectionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DatabaseConnectionError";
  }
}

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

    throw new DatabaseConnectionError("Unable to connect to the database");
  }
};