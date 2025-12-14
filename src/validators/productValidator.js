import Joi from "joi";

export const CreateProductValidation = Joi.object({
  name: Joi.string().min(2).required().messages({
    "string.base": "Nama harus berupa teks",
    "string.min": "Nama minimal 2 karakter",
    "string.empty": "Nama wajib diisi",
    "any.required": "Nama wajib diisi",
  }),

  sku: Joi.string().trim().min(8).required().messages({
    "string.base": "SKU harus berupa teks",
    "string.min": "SKU minimal 8 karakter",
    "string.empty": "SKU wajib diisi",
    "any.required": "SKU wajib diisi",
  }),

  description: Joi.string().optional(),
  price: Joi.number().integer().positive().required().messages({
    "number.base": "Harga harus diisi dengan angka",
    "number.positive": "Harga harus berupa angka positif",
    "number.integer": "Harga harus berupa angka bulat",
    "any.required": "Harga wajib diisi",
  }),
  stock: Joi.number().integer().positive().min(1).required().messages({
    "number.base": "Stock harus diisi dengan angka",
    "number.integer": "Stock harus berupa angka bulat",
    "number.positive": "Stock harus berupa angka positif",
    "number.min": "Stock minimal 1",
    "any.required": "Stock wajib diisi",
  }),
});

export const UpdateProductValidation = Joi.object({
  name: Joi.string().min(2).optional().messages({
    "string.base": "Nama harus berupa teks",
    "string.min": "Nama minimal 2 karakter",
  }),

  sku: Joi.string().trim().min(8).optional().messages({
    "string.base": "SKU harus berupa teks",
    "string.min": "SKU minimal 8 karakter",
  }),

  description: Joi.string().optional().messages({
    "string.base": "Deskripsi harus berupa teks",
  }),

  price: Joi.number().integer().positive().optional().messages({
    "number.base": "Harga harus diisi dengan angka",
    "number.integer": "Harga harus berupa angka bulat",
    "number.positive": "Harga harus berupa angka positif",
  }),

  stock: Joi.number().integer().positive().min(1).optional().messages({
    "number.base": "Stock harus diisi dengan angka",
    "number.integer": "Stock harus berupa angka bulat",
    "number.positive": "Stock harus berupa angka positif",
    "number.min": "Stock minimal 1",
  }),
});
