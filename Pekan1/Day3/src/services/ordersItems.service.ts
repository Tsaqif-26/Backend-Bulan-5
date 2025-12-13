import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const getAllOrderItems = async () => {
  return await prisma.orderItems.findMany({
    where: { deletedAt: null },
    include: {
      orders: true,
      product: true
    }
  })
}

export const getOrderItemById = async (id: string) => {
  const numId = parseInt(id)
  return await prisma.orderItems.findFirst({
    where: { id: numId, deletedAt: null },
    include: {
      orders: true,
      product: true
    }
  })
}

export const searchOrderItemsByOrder = async (orderId: number) => {
  return await prisma.orderItems.findMany({
    where: { orderId, deletedAt: null },
    include: { products: true }
  })
}

export const createOrderItem = async (orderId: number, productId: number, quantity: number) => {
  return await prisma.orderItems.create({
    data: {
      orderId,
      productId,
      quantity
    },
    include: { products: true }
  })
}

export const updateOrderItem = async (id: string, quantity: number) => {
  const numId = parseInt(id)
  return await prisma.orderItems.update({
    where: { id: numId },
    data: { quantity },
    include: { products: true }
  })
}

export const deleteOrderItem = async (id: string) => {
  const numId = parseInt(id)
  return await prisma.orderItems.update({
    where: { id: numId },
    data: { deletedAt: new Date() }
  })
}
