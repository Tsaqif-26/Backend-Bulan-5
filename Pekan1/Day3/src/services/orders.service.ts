import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const getAllOrders = async () => {
  return await prisma.order.findMany({
    where: { deletedAt: null }
  })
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


export const searchOrdersByUser = async (userId: number) => {
  return await prisma.order.findMany({
    where: { userId: userId, deletedAt: null }
  })
}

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
