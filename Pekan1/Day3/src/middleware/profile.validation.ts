import { body } from "express-validator"

export const createProfileValidation = [
  body("gender")
    .isIn(["MALE", "FEMALE"]).withMessage("Gender harus MALE atau FEMALE")
    .notEmpty().withMessage("Gender wajib diisi"),

  body("address")
    .isString().withMessage("Alamat harus string")
    .isLength({ min: 5 }).withMessage("Alamat minimal 5 karakter"),

  body("profile_picture_url")
    .isURL().withMessage("Profile picture harus berupa URL"),

  body("name")
    .isString().withMessage("Nama harus string")
    .notEmpty().withMessage("Nama wajib diisi"),
]

export const updateProfileValidation = [
  body("gender").optional().isIn(["MALE", "FEMALE"]),
  body("address").optional().isString().isLength({ min: 5 }),
  body("profile_picture_url").optional().isURL(),
  body("name").optional().isString().isLength({ min: 2 }),
]
