import type { Prisma } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const findAll = async () => {
  return prisma.category.findMany({
    where: { deletedAt: null }
  })
}

export const findById = async (id: number) => {
  return prisma.category.findFirst({
    where: { id, deletedAt: null }
  })
}

export const findByName = async (name: string) => {
  return prisma.category.findFirst({
    where: {
      name,
      deletedAt: null
    }
  })
}

export const searchByName = async (name: string) => {
  return prisma.category.findMany({
    where: {
      name: {
        contains: name,
        mode: "insensitive"
      },
      deletedAt: null
    }
  })
}

export const create = async (data: Prisma.CategoryCreateInput) => {
  return prisma.category.create({
    data
  })
}

export const update = async (id: number, data: Prisma.CategoryUpdateInput) => {
  return prisma.category.update({
    where: { id },
    data
  })
}

export const softDelete = async (id: number) => {
  return prisma.category.update({
    where: { id },
    data: { deletedAt: new Date() }
  })
}
