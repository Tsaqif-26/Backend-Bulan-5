import { Router } from "express"
import { authenticate } from "../middleware/auth.validation"
import { create, getByUserId, update, remove } from "../controller/profile.controller"
import { createProfileValidation, updateProfileValidation } from "../middleware/profile.validation"
import { validationResult } from "express-validator"
import type { Request, Response, NextFunction } from "express"

const router = Router()

export const handleValidation = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }
  next()
}

router.post("/profile", authenticate, createProfileValidation, handleValidation, create)

router.get("/profile/:userId", authenticate, getByUserId)

router.put("/profile/:userId", authenticate, updateProfileValidation, handleValidation, update)

router.delete("/profile/:userId", authenticate, remove)

export default router
