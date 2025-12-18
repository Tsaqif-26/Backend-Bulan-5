import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const createProfile = async (data: {
  gender: string
  address: string
  profile_picture_url: string
  name: string
  userId: number
}) => {
  return await prisma.profile.create({ data })
}

export const getProfileByUserId = async (userId: number) => {
  return await prisma.profile.findUnique({ where: { userId } })
}

export const updateProfile = async (userId: number, data: Partial<{
  gender: string
  address: string
  profile_picture_url: string
  name: string
}>) => {
  return await prisma.profile.update({
    where: { userId },
    data
  })
}

export const deleteProfile = async (userId: number) => {
  return await prisma.profile.delete({ where: { userId } })
}
