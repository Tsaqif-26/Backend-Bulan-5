import type { Request, Response } from "express"
import { successResponse } from "../utils/response"
import { getAllOrderItems, getOrderItemById, searchOrderItemsByOrder, createOrderItem, updateOrderItem, deleteOrderItem } from "../services/ordersItems.service"

export const getAll = async (_req: Request, res: Response) => {
  const items = await getAllOrderItems()
  successResponse(
    res, 
    "Order items berhasil diambil", 
    items, null, 
    200
    )
}

export const getById = async (req: Request, res: Response) => {
  if (!req.params.id) throw new Error("Parameter ID tidak ada")

  const item = await getOrderItemById(req.params.id)
  successResponse(
    res, 
    "Order item ditemukan", 
    item
    )
}

export const search = async (req: Request, res: Response) => {
  const orderId = parseInt(req.query.orderId as string)
  const items = await searchOrderItemsByOrder(orderId)
  successResponse(
    res, 
    "Order items ditemukan", 
    items
    )
}

export const create = async (req: Request, res: Response) => {
  const { orderId, productId, quantity } = req.body
  const item = await createOrderItem(orderId, productId, quantity)
  successResponse(
    res, 
    "Order item berhasil dibuat", 
    item, 
    null, 
    201
    )
}

export const update = async (req: Request, res: Response) => {
  const { quantity } = req.body
  const item = await updateOrderItem(req.params.id!, quantity)
  successResponse(
    res,
    "Order item berhasil diperbarui", 
    item
    )
}

export const remove = async (req: Request, res: Response) => {
  const removed = await deleteOrderItem(req.params.id!)
  successResponse(
    res, 
    "Order item berhasil dihapus", 
    removed
    )
}
