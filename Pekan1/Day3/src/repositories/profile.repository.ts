import type { Prisma, Profile } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const create = (data: {
  gender: string
  address: string
  profile_picture_url: string
  name: string
  userId: number
}): Promise<Profile> => {
  return prisma.profile.create({ data })
}


export const findByUserId = (userId: number): Promise<Profile | null> => {
  return prisma.profile.findUnique({
    where: { userId }
  })
}

export const updateByUserId = (
  userId: number,
  data: Prisma.ProfileUpdateInput
): Promise<Profile> => {
  return prisma.profile.update({
    where: { userId },
    data
  })
}

export const deleteByUserId = (userId: number): Promise<Profile> => {
  return prisma.profile.delete({
    where: { userId }
  })
}
