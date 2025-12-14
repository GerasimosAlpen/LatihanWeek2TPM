import fs from "fs";
import path from "path";
import { ProductImageRepository } from "../repository/productImageRepository.js";

export class ProductImageService {
  static async createProductImage({ productId, imageFile }) {
    if (!imageFile) {
      const error = new Error("Image file is required");
      error.status = 400;
      throw error;
    }

    const mediaKey = path.join("uploads/productImages", imageFile.filename);

    return await ProductImageRepository.create({
      productId,
      mediaKey,
    });
  }

  static async getImagesByProductId(productId) {
    return await ProductImageRepository.findByProductId(productId);
  }

  static async updateProductImage({ id, imageFile }) {
    const existingImage = await ProductImageRepository.findById(id);
    if (!existingImage) {
      const error = new Error("Product image not found");
      error.status = 404;
      throw error;
    }

    const oldImagePath = path.join(process.cwd(), existingImage.mediaKey);
    if (fs.existsSync(oldImagePath)) {
      fs.unlinkSync(oldImagePath);
    }

    const newMediaKey = path.join("uploads/productImages", imageFile.filename);

    return await ProductImageRepository.update(id, { mediaKey: newMediaKey });
  }

  static async deleteProductImage(id) {
    const existingImage = await ProductImageRepository.findById(id);
    if (!existingImage) {
      const error = new Error("Product image not found");
      error.status = 404;
      throw error;
    }

    const oldImagePath = path.join(process.cwd(), existingImage.mediaKey);
    if (fs.existsSync(oldImagePath)) {
      fs.unlinkSync(oldImagePath);
    }

    return await ProductImageRepository.delete(id);
  }
}
