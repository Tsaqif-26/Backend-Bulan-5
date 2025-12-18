import type { Order } from "../generated/client";
import { getPrisma } from "../prisma"

const prisma = getPrisma()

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

  const whereClause: any = {
    deletedAt: null
  }
  
  if (search?.customerName) {
    whereClause.user = { name: { contains: search.customerName, mode: 'insensitive' } }
  }

  if (search?.min_total || search?.max_total) {
    whereClause.total = {}
    if (search.min_total) whereClause.total.gte = search.min_total
    if (search.max_total) whereClause.total.lte = search.max_total
  }
 
  const orders = await prisma.order.findMany({ 
    skip,
    take: limit,
    where: whereClause,
    orderBy: sortBy ? ({ [sortBy]: sortOrder || 'desc' } as any) : ({ createdAt: 'desc' } as any),
    include: { user: true, orderItems: true }, 
  })

  const total = await prisma.order.count({ where: whereClause })

  return {
    orders,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page
  }
}


export const getOrdersById = async (id: string) => {
  const numId = parseInt(id)
  return await prisma.order.findFirst({
    where: { id: numId, deletedAt: null },
    include: {
      user: true,
      orderItems: {
        include: {
          product: true
        }
      }
    }
  })
}


// export const searchOrdersByUser = async (userId: number) => {
//   return await prisma.order.findMany({
//     where: { userId: userId, deletedAt: null }
//   })
// }

export const createOrders = async (userId: number, total: number) => {
  return await prisma.order.create({
    data: { userId: userId, total }
  })
}

export const updateOrders = async (id: string, total: number) => {
  const numId = parseInt(id)
  return await prisma.order.update({
    where: { id: numId },
    data: { total }
  })
}

export const deleteOrders = async (id: string) => {
  const numId = parseInt(id)
  return await prisma.order.update({
    where: { id: numId },
    data: { deletedAt: new Date() }
  })
}

export interface CreateOrder {
  userId: number;
  orderItems: orderItems[]
}

export interface orderItems {
  productId: number;
  quantity: number;
}

export const checkout = async (data: CreateOrder) => {
    return await prisma.$transaction(async (tx) => {
        let total = 0
        const orderItemsData = []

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
