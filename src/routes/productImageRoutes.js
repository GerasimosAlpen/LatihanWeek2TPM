import express from "express";
import { ProductImageController } from "../controllers/productImageController.js";
import { uploadProductImage } from "../config/multer.js";

const router = express.Router();

// Product Image Routes
router.post(
  "/products/:productId/images",
  uploadProductImage.single("image"),
  ProductImageController.createProductImage
);
router.get(
  "/products/:productId/images",
  ProductImageController.getProductImages
);
router.put(
  "/products/images/:id",
  uploadProductImage.single("image"),
  ProductImageController.updateProductImage
);
router.delete(
  "/products/images/:id",
  ProductImageController.deleteProductImage
);

export default router;