import { ProductService } from "../service/productService.js";
import {
  CreateProductValidation,
  UpdateProductValidation,
} from "../validators/productValidator.js";

export class ProductController {
  static async createProduct(req, res) {
    try {
      const validatedData = await CreateProductValidation.validateAsync(
        req.body,
        {
          abortEarly: false,
          stripUnknown: true,
        }
      );

      const product = await ProductService.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      if (error.isJoi) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        });
      }

      return res.status(500).json({
        message: "Internal Server Error",
        error: error.message,
      });
    }
  }

  static async getAllProducts(req, res) {
    try {
      const products = await ProductService.getAllProducts();
      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async updateProduct(req, res) {
    try {
      const validatedData = await UpdateProductValidation.validateAsync(
        req.body,
        {
          abortEarly: false,
          stripUnknown: true,
        }
      );

      const productId = parseInt(req.params.id, 10);
      if (isNaN(productId)) {
        return res.status(400).json({
          message: "Invalid product ID. It must be a number.",
        });
      }

      const product = await ProductService.updateProduct(
        productId,
        validatedData
      );

      if (!product) {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      res.status(200).json({
        message: "Product updated successfully",
        data: product,
      });
    } catch (error) {
      if (error.isJoi) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        });
      }

      res.status(500).json({
        message: "Internal Server Error",
        error: error.message,
      });
    }
  }

  static async deleteProduct(req, res) {
    try {
      const productId = parseInt(req.params.id, 10);
      if (isNaN(productId)) {
        return res.status(400).json({
          message: "Invalid product ID. It must be a number.",
        });
      }

      const deleted = await ProductService.deleteProduct(productId);

      if (!deleted) {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      res.status(200).json({
        message: "Product deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        message: "Internal Server Error",
        error: error.message,
      });
    }
  }
}
