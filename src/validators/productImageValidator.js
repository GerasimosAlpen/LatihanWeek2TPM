import Joi from "joi";

export const ProductIdParamValidator = Joi.object({
  productId: Joi.number().integer().positive().required().messages({
    "number.base": "Product ID harus berupa angka",
    "number.integer": "Product ID harus berupa angka bulat",
    "number.positive": "Product ID harus berupa angka positif",
    "any.required": "Product ID wajib diisi",
  }),
});
