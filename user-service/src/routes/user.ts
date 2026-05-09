import { Router } from "express";
import { User } from "../models/user.js";
import { publishToQueue } from "../queue/producer.js";
import { QUEUES } from "../constants/queue.js";

const router = Router();

// POST /users
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = await User.create({ name, email });

    publishToQueue(QUEUES.EMAIL,user);

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error });
  }
});

// GET /users
router.get("/", async (_req, res) => {
  try {
    const users = await User.find();

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error });
  }
});

export default router;