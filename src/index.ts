import express from "express";
import dotenv from "dotenv";
import { logger } from "./logger/logger.js";
import Redis from "ioredis";
import { redis } from "./redis/redis.js";

const app = express();
dotenv.config({ path: "./.env" });


// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// router

// 1. Added "async" here
app.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      logger.warn("Name is required !!!", {
        action: "name field missing",
        targetUserId: null,
      });
      return res.status(400).send("Name field is required");
    }

    await redis.set('name', name);

    res.sendStatus(200); 
    
  } catch (error: any) {
    logger.error("Failed to process request", { error: error.message });
    res.status(500).send("Internal Server Error");
  }
});

// server
app.listen(3000, () => {
  console.log("server is on....");
});
