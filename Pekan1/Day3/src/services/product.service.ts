import type { Product } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const getAllProducts = async (): Promise<{food: Product[], total: number}> => {
    const food = await prisma.product.findMany()
    const total =food.length

    return {food, total}
}

export const getProductById = async (id: string): Promise<Product> => {
        const numId = parseInt(id)
        const menu = await prisma.product.findUnique({
          where: {id: numId}
        })
        
        if(!menu) {
            throw new Error("Menu tidak ditemukan")
        }
        return menu;
} 

export const searchProducts = async (name?: string, max_price?: number, min_price?: number): Promise<Product[]> => {

    return await prisma.product.findMany({
      where: {
        ...(name && {
          name: {
          contains: name,
          mode: 'insensitive'
        }
        }),
        price: {
          ...(min_price && { gte: min_price}),
          ...(max_price && { lte: max_price})
        }
      }
    }) 
}

export const createProduct = async (data: {name: string, description: string, price: number, stock: number}): Promise<Product> => {

    return await prisma.product.create({
      data: {
        name: data.name,
        description: data.description ?? null,
        price: data.price,
        stock: data.stock
      }
    }) // Alur aslinya

// return await prisma.product.create({ data }) // Alur singkat, ini bisa dipakai karena nama variabel dan nama field di database sama
}

export const updateProduct = async (id: string, data: Partial<Product>): Promise<Product> => {
    await getProductById(id)

    const numId = parseInt(id);
   
    return await prisma.product.update({
      where: {id: numId},
      data
    })
}
export const deleteProduct = async (id: string): Promise<Product> => {  
    const numId = parseInt(id);
   
    return await prisma.product.delete({
      where: {id: numId},
    })
}