import { body, param } from "express-validator";

export const createOrderItemsValidation = [
  body("orderId")
    .isInt().withMessage("Order ID harus berupa angka")
    .notEmpty().withMessage("Order ID wajib diisi"),

  body("productId")
    .isInt().withMessage("Product ID harus berupa angka")
    .notEmpty().withMessage("Product ID wajib diisi"),

  body("quantity")
    .isInt({ min: 1 }).withMessage("Quantity harus angka dan minimal 1")
    .notEmpty().withMessage("Quantity wajib diisi")
]

export const getOrderItemsByIdValidation = [
  param("id")
    .isInt().withMessage("ID harus berupa angka")
]
