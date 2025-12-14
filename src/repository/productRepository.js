import prisma from "../utils/prismaClient.js";

export class ProductRepository {
  static async createProduct(data) {
    return await prisma.product.create({
      data,
    });
  }

  static async getAllProducts() {
    return await prisma.product.findMany({
      include: { images: true },
    });
  }

  static async updateProduct(id, data) {
    return await prisma.product.update({
      where: { id },
      data,
    });
  }

  static async deleteProduct(id) {
    return await prisma.product.delete({
      where: { id },
    });
  }

  static async findProductById(id) {
    return await prisma.product.findUnique({
      where: { id },
    });
  }

  static async findProductBySku(sku) {
    return await prisma.product.findUnique({
      where: { sku },
    });
  }
}
