// src/config/db.js
import mongoose from "mongoose";
import chalk from "chalk";
import dotenv from "dotenv";

dotenv.config(); // Load .env variables

const connectDB = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}` +
        `@irshadcluster.w5dqwxs.mongodb.net/${process.env.DB_NAME}` +
        `?retryWrites=true&w=majority&appName=IrshadCluster`
    );

    console.log(chalk.white.bgGreen("------ Connected to MongoDB ------"));
  } catch (err) {
    console.error(chalk.white.bgRed("MongoDB connection error:"), err);
    process.exit(1); // Stop server if DB fails
  }
};

export default connectDB;
