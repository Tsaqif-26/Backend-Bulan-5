import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const list = async () => {
  return prisma.orderItems.findMany({
    where: { deletedAt: null },
    include: {
      order: true,
      product: true
    }
  })
}

export const findById = async (id: number) => {
  return prisma.orderItems.findFirst({
    where: { id, deletedAt: null },
    include: {
      order: true,
      product: true
    }
  })
}

export const findByOrderId = async (orderId: number) => {
  return prisma.orderItems.findMany({
    where: { orderId, deletedAt: null },
    include: { product: true }
  })
}

export const create = async (
  orderId: number,
  productId: number,
  quantity: number
) => {
  return prisma.orderItems.create({
    data: { orderId, productId, quantity },
    include: { product: true }
  })
}

export const update = async (id: number, quantity: number) => {
  return prisma.orderItems.update({
    where: { id },
    data: { quantity },
    include: { product: true }
  })
}

export const softDelete = async (id: number) => {
  return prisma.orderItems.update({
    where: { id },
    data: { deletedAt: new Date() }
  })
}
