import { ProductRepository } from "../repository/productRepository.js";

export class ProductService {
  static async createProduct(data) {
    if (data.stock < 0) {
      const error = new Error("Stock cannot be negative");
      error.status = 400;
      throw error;
    }

    if (data.price < 0) {
      const error = new Error("Price cannot be negative");
      error.status = 400;
      throw error;
    }

    const existingSku = await ProductRepository.findProductBySku(data.sku);
    if (existingSku) {
      const error = new Error("SKU must be unique");
      error.status = 409;
      throw error;
    }

    return await ProductRepository.createProduct(data);
  }

  static async getAllProducts() {
    return await ProductRepository.getAllProducts();
  }

  static async updateProduct(id, data) {
    const existingProduct = await ProductRepository.findProductById(id);
    if (!existingProduct) {
      const error = new Error("Product not found");
      error.status = 404;
      throw error;
    }

    return await ProductRepository.updateProduct(id, data);
  }

  static async deleteProduct(id) {
    const existingProduct = await ProductRepository.findProductById(id);
    if (!existingProduct) {
      const error = new Error("Product not found");
      error.status = 404;
      throw error;
    }

    return await ProductRepository.deleteProduct(id);
  }
}
