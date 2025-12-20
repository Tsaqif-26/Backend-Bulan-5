import * as orderItemsRepo from "../repositories/orderItems.repository"

export const getAllOrderItems = async () => {
  return await orderItemsRepo.list()
}

export const getOrderItemById = async (id: string) => {
  const numId = parseInt(id)
  return await orderItemsRepo.findById(numId)
}

export const searchOrderItemsByOrder = async (orderId: number) => {
  return await orderItemsRepo.findByOrderId(orderId)
}

export const createOrderItem = async (orderId: number, productId: number, quantity: number) => {
  return await orderItemsRepo.create(orderId, productId, quantity)
}

export const updateOrderItem = async (id: string, quantity: number) => {
  const numId = parseInt(id)
  return await orderItemsRepo.update(numId, quantity)
}

export const deleteOrderItem = async (id: string) => {
  const numId = parseInt(id)
  return await orderItemsRepo.softDelete(numId)
}
