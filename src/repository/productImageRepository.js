import prisma from "../utils/prismaClient.js";

export class ProductImageRepository {
  static async create(data) {
    return prisma.productImage.create({
      data,
    });
  }

  static async update(id, data) {
    return prisma.productImage.update({
      where: { id },
      data,
    });
  }

  static async findById(id) {
    return prisma.productImage.findUnique({
      where: { id },
    });
  }

  static async delete(id) {
    return prisma.productImage.delete({
      where: { id },
    });
  }

  // get all untuk image berdasarkan productId
  static async findByProductId(productId) {
    return prisma.productImage.findMany({
      where: { productId },
    });
  }
}
