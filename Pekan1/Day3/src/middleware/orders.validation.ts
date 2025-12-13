import { body } from "express-validator";


export const createOrdersValidation = [
    body('user_id')
        .isInt().withMessage('ID User harus angka')
        .notEmpty().withMessage('ID User wajib diisi'),

    body("total")
        .isDecimal().withMessage('Total harus angka desimal')
        .notEmpty().withMessage('Total wajib diisi')
]

export const getOrdersByIdValidation = [
    body("id")
        .isInt().withMessage('ID harus angka')
]