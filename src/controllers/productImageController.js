import { ProductImageService } from "../service/productImageService.js";
import { ProductIdParamValidator } from "../validators/productImageValidator.js";

export class ProductImageController {
  static async createProductImage(req, res) {
    try {
      const validateParam = await ProductIdParamValidator.validateAsync(
        req.params,
        {
          abortEarly: false,
          stripUnknown: true,
        }
      );
      const image = await ProductImageService.createProductImage({
        productId: validateParam.productId,
        imageFile: req.file,
      });
      res.status(201).json({
        message: "Product image created successfully",
        data: image,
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
      return res.status(500).json({
        message: "Internal Server Error",
        error: error.message,
      });
    }
  }

  static async getProductImages(req, res) {
    try {
      const validateParam = await ProductIdParamValidator.validateAsync(
        req.params,
        {
          abortEarly: false,
          stripUnknown: true,
        }
      );

      const images = await ProductImageService.getImagesByProductId(
        validateParam.productId
      );

      res.status(200).json({
        data: images,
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
        message: error.message || "Internal Server Error",
      });
    }
  }

  static async updateProductImage(req, res) {
    try {
      const imageId = Number(req.params.id);
      if (isNaN(imageId)) {
        return res.status(400).json({
          message: "Invalid image ID. It must be a number.",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          message: "Image file is required",
        });
      }

      const image = await ProductImageService.updateProductImage({
        id: imageId,
        imageFile: req.file,
      });

      res.status(200).json({
        message: "Product image updated successfully",
        data: image,
      });
    } catch (error) {
      res.status(error.status || 500).json({
        message: error.message || "Internal Server Error",
      });
    }
  }

  static async deleteProductImage(req, res) {
    try {
      await ProductImageService.deleteProductImage(Number(req.params.id));

      res.status(200).json({
        message: "Product image deleted successfully",
      });
    } catch (error) {
      res.status(error.status || 500).json({
        message: error.message || "Internal Server Error",
      });
    }
  }
}
