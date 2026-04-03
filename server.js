import 'dotenv/config';
import express from "express";
import productRoutes from "./routes/productRoutes.js";
import { client } from "./prisma/prisma.config.js";
import { logger } from "./middlewares/logger.js";

const app = express();
app.use(express.json());
app.use(logger);

app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5000;

const server = async () => {
  try {
    await client.$connect();
    console.log("Database connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
};

server();