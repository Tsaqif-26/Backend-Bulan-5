import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import * as profileService from "../services/profile.service"

export const create = async (req: Request, res: Response) => {
  const profile = await profileService.createProfile(req.body)
  successResponse(res, "Profile berhasil dibuat", profile, null, 201)
}

export const getByUserId = async (req: Request, res: Response) => {
  const profile = await profileService.getProfileByUserId(Number(req.params.userId))
  successResponse(res, "Profile ditemukan", profile)
}

export const update = async (req: Request, res: Response) => {
  const profile = await profileService.updateProfile(Number(req.params.userId), req.body)
  successResponse(res, "Profile berhasil diperbarui", profile)
}

export const remove = async (req: Request, res: Response) => {
  const profile = await profileService.deleteProfile(Number(req.params.userId))
  successResponse(res, "Profile berhasil dihapus", profile)
}
