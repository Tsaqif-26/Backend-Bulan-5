import type { Profile } from "../generated/client"
import * as profileRepo from "../repositories/profile.repository"

export const createProfile = async (data: {
  gender: string
  address: string
  profile_picture_url: string
  name: string
  userId: number
}): Promise<Profile> => {
  return profileRepo.create(data)
}


export const getProfileByUserId = async (userId: number): Promise<Profile | null> => {
  return await profileRepo.findByUserId(userId)
}

export const updateProfile = async (userId: number, data: Partial<{
  gender: string
  address: string
  profile_picture_url: string
  name: string
}>): Promise<Profile> => {
  return await profileRepo.updateByUserId(userId, data)
}

export const deleteProfile = async (userId: number): Promise<Profile> => {
  return await profileRepo.deleteByUserId(userId)
}
