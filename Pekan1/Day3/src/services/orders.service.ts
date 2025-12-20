import type { Order, Prisma } from "../generated/client";
import { getPrisma } from "../prisma";
import * as orderRepo from "../repositories/orders.repository"

interface FindAllParams {
  page: number;
  limit: number;
  search?: {
    customerName?: string;   
    min_total?: number;
    max_total?: number;
  };
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

interface OrderListResponse {
  orders: Order[],
  total: number, 
  totalPages: number, 
  currentPage: number
}

export const getAllOrders = async (params: FindAllParams): Promise<OrderListResponse> => {
  const { page, limit, search, sortBy, sortOrder } = params

  const skip = (page - 1) * limit

  const whereClause: Prisma.OrderWhereInput = {
    deletedAt: null
  }
  
  if (search?.customerName) {
    whereClause.user = { username: { contains: search.customerName, mode: 'insensitive' } }
  }

  if (search?.min_total || search?.max_total) {
    whereClause.total = {}
    if (search.min_total) whereClause.total.gte = search.min_total
    if (search.max_total) whereClause.total.lte = search.max_total
  }

   const sortCriteria: Prisma.OrderOrderByWithRelationInput = sortBy
    ? { [sortBy]: sortOrder || "desc" }
    : { createdAt: "desc" }
 
  const orders = await orderRepo.list( skip, limit, whereClause, sortCriteria )

  const total = await orderRepo.countAll( whereClause )

  return {
    orders,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page
  }
}


export const getOrdersById = async (id: string): Promise<Order> => {
  const numId = parseInt(id)
  const order = await orderRepo.findById(numId)

  if(!order) {
    throw new Error("Order tidak ditemukan")
  }

  return order
}


// export const searchOrdersByUser = async (userId: number) => {
//   return await prisma.order.findMany({
//     where: { userId: userId, deletedAt: null }
//   })
// }

export const createOrders = async (data: Prisma.OrderCreateInput): Promise<Order> => {
  return await orderRepo.create( data )
}

export const updateOrders = async (id: string, data: Prisma.OrderUpdateInput): Promise<Order> => {
  await getOrdersById(id)
  const numId = parseInt(id)
  return await orderRepo.update( numId, data )
}

export const deleteOrders = async (id: string): Promise<Order> => {
  const numId = parseInt(id)
  return await orderRepo.softDelete( numId )
}

export interface CreateOrder {
  userId: number;
  orderItems: orderItems[]
}

export interface orderItems {
  productId: number;
  quantity: number;
}

const prisma = getPrisma()

export const checkout = async (data: CreateOrder) => {
    return await prisma.$transaction(async (tx) => {
        let total = 0
        
        const orderItemsData = [] as {
  productId: number
  quantity: number
}[]


        // 1. Loop orderItems → ambil product asli
        for (const item of data.orderItems) {
            const product = await tx.product.findUnique({
                where: { id: item.productId }
            })

            if (!product) {
                throw new Error(`Product ID ${item.productId} not found`)
            }

            // 2. Validasi stok
            if (product.stock < item.quantity) {
                throw new Error(`Insufficient stock for product ${product.name}`)
            }

            // 3. Hitung total dari harga DB
            const price = Number(product.price)
            total += price * item.quantity

            // 4. Siapkan data orderItems
            orderItemsData.push({
                productId: item.productId,
                quantity: item.quantity,
            })

            // 5. Update stok
            await tx.product.update({
                where: { id: item.productId },
                data: {
                    stock: {
                        decrement: item.quantity
                    }
                }
            })
        }

        const user = await tx.user.findUnique({ where: { id: data.userId } });
          if (!user) throw new Error("User not found");

        // 6. Create order + orderItems (nested write)
        const newOrder = await tx.order.create({
            data: {
                userId: data.userId,
                total,
                orderItems: {
                    create: orderItemsData
                }
            },
            include: {
                orderItems: {
                    include: {
                        product: true
                    }
                }
            }
        })

        return newOrder
    })
}
