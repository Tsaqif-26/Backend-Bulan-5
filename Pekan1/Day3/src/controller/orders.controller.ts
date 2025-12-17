import type { Request, Response } from 'express'
import { successResponse } from '../utils/response'
import { createOrders, deleteOrders, getAllOrders, getOrdersById, searchOrdersByUser, updateOrders } from '../services/orders.service'
import { checkout as checkoutOrder } from '../services/orders.service'

export const getAll = async (_req: Request, res: Response) => {
    const orders = await getAllOrders()

    successResponse(
        res,
        'Order berhasil diambil',
        orders,
        null,
        200
    )
}

export const getById = async (req: Request, res: Response) => {
    if(!req.params.id) {
        throw new Error('Parameter gak ada')
    }

    const orders = await getOrdersById(req.params.id)

    successResponse(
        res,
        "Order ditemukan",
        orders
    )
}

export const search = async (req: Request, res: Response) => {
    const userId = parseInt(req.query.userId as string)
    const orders = await searchOrdersByUser(userId)

    successResponse(
        res,
        'Order ditemukan',
        orders
    )
}

export const create = async (req: Request, res: Response) => {
    const { userId, total } = req.body
    const orders = await createOrders(userId, total)
    
    successResponse(
        res,
        'Order berhasil dibuat',
        orders,
        null,
        201
    )
}

export const update = async (req: Request, res: Response) => {
    const { total } = req.body
    const orders = await updateOrders(req.params.id!, total)

    successResponse(
        res,
        'Orders berhasil diperbarui',
        orders
)
}

export const remove = async (req: Request, res: Response) => {
    const removed = await deleteOrders(req.params.id!)

    successResponse(
        res,
        'Orders berhasil dihapus',
        removed
    )
}

export interface OrderRequest extends Request {
    userId: number;
    total: number;
    orderItems: OrderItem[];
}

export interface OrderItem {
    productId: number;
    quantity: number;
}

export const checkout = async (req: Request, res: Response) => {
    const user = req.user; // hasil dari middleware
    if (!user) {
        throw new Error("User tidak ditemukan");
    }

    const result = await checkoutOrder({
        userId: user.id,              // ambil dari token
        orderItems: req.body.orderItems
    });

    successResponse(
        res, 
        "Order berhasil dibuat", 
        result, 
        null, 
        201
    );
};
