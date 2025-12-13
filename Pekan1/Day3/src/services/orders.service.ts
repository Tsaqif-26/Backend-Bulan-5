import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const getAllOrders = async () => {
  return await prisma.orders.findMany({
    where: { deletedAt: null }
  })
}

export const getOrdersById = async (id: string) => {
  const numId = parseInt(id)
  return await prisma.orders.findFirst({
    where: { id: numId, deletedAt: null }
  })
}


export const searchOrdersByUser = async (userId: number) => {
  return await prisma.orders.findMany({
    where: { user_id: userId, deletedAt: null }
  })
}

export const createOrders = async (userId: number, total: number) => {
  return await prisma.orders.create({
    data: { user_id: userId, total }
  })
}

export const updateOrders = async (id: string, total: number) => {
  const numId = parseInt(id)
  return await prisma.orders.update({
    where: { id: numId },
    data: { total }
  })
}

export const deleteOrders = async (id: string) => {
  const numId = parseInt(id)
  return await prisma.orders.update({
    where: { id: numId },
    data: { deletedAt: new Date() }
  })
}
