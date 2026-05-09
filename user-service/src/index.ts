import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.js";
import { connectDB } from "./config/db.js";
import { connectRabbitMQ } from "./config/rabbitmq.js";

dotenv.config();

const app = express();

app.use(express.json());

// routes
app.use("/users", userRoutes);

const PORT = process.env.PORT || 4000;

const start = async () => {
  try {
    await connectDB();
    await connectRabbitMQ();

    app.listen(PORT, () => {
      console.log(`User service running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Startup failed. Retrying in 5 seconds...");
    console.error(error);

    setTimeout(start, 5000);
  }
};

start();