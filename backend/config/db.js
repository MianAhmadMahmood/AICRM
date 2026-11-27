
import mongoose from "mongoose";

const connectDB = async () => {
    const uri = process.env.MONGO_URI;

    if (!uri) {
        throw new Error("MONGO_URI is not defined in environment variables");
    }

    // avoid deprecation noise
    mongoose.set("strictQuery", false);

    const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000, // Adjust the timeout as needed
    });

    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);

    return conn;
};

export default connectDB;
