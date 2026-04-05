import express from "express";
import { client } from "../prisma/prisma.config.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await client.product.findMany();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


// GET product by id
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const product = await client.product.findUnique({
      where: { id: parseInt(id) }
    });
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// POST new product
router.post("/", async (req, res) => {
  const { name, price, stock } = req.body;
  try {
    const product = await client.product.create({
      data: {
        name,
        price: parseFloat(price),
        stock: parseInt(stock)
      }
    });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// PUT update product
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, price, stock } = req.body;
  try {
    const product = await client.product.update({
      where: { id: parseInt(id) },
      data: {
        name,
        price: parseFloat(price),
        stock: parseInt(stock)
      }
    });
    res.json(product);
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: "Product not found" });
    }
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// DELETE product
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await client.product.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: "Product deleted" });
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: "Product not found" });
    }
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


export default router;
