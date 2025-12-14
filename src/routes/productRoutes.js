import express from "express";
import { ProductController } from "../controllers/productController.js";

const router = express.Router();

// Product Routes
router.post("/products", ProductController.createProduct);
router.get("/products", ProductController.getAllProducts);
router.put("/products/:id", ProductController.updateProduct);
router.delete("/products/:id", ProductController.deleteProduct);

export default router;
