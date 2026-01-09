import express from "express";
import dotenv from "dotenv";
import routes from "./src/routes/routes.js";
import connectDB from "./src/config/db.js";

dotenv.config(); // Load environment variables

const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

// Use your routes
app.use("/api", routes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
