import type { Product } from "../generated/client"
import { getPrisma } from "../prisma"

const prisma = getPrisma()

interface FindAllParams {
  page: number;
  limit: number;
  search?: {
    name?: string;
    max_price?: number;
    min_price?: number;
  };
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

interface ProductListResponse {
  food: Product[],
  total: number, 
  totalPages: number, 
  currentPage: number
}

export const getAllProducts = async (params: FindAllParams): Promise<ProductListResponse> => {
    const { page, limit, search, sortBy, sortOrder } = params

    const skip = (page - 1) * limit

    const whereClause: any = {
      deletedAt: null
    }
    
    if(search?.name) whereClause.name = { contains: search?.name, mode: 'insensitive' }
    if(search?.min_price) whereClause.min_price = { gte: search.min_price }
    if(search?.max_price) whereClause.max_price = { lte: search.max_price }

    const food = await prisma.product.findMany({ 
        skip: skip,
        take: limit,
        where: whereClause,
        orderBy: sortBy ? { [sortBy]: sortOrder || 'desc'} : { createdAt: 'desc' },
        include: {category: true}, 
    })
        const total = await prisma.product.count({ where: whereClause })

    return {
      food,
      total,
      totalPages: Math.ceil( total / limit ),
      currentPage: page
    }
}

export const getProductById = async (id: string): Promise<Product> => {
        const numId = parseInt(id)
        const menu = await prisma.product.findFirst({
          where: {
            id: numId,
            deletedAt: null
          },
          include: {category: true},
        })
        
        if(!menu) {
            throw new Error("Menu tidak ditemukan")
        }
        return menu;
} 

// export const searchProducts = async (name?: string, max_price?: number, min_price?: number): Promise<Product[]> => {

//     return await prisma.product.findMany({
//       where: {
//         ...(name && {
//           name: {
//           contains: name,
//           mode: 'insensitive'
//         }
//         }),
//         price: {
//           ...(min_price && { gte: min_price}),
//           ...(max_price && { lte: max_price})
//         },
//         deletedAt: null
//       },
//       include: {category: true}
//     }) 
// }

export const createProduct = async (data: {name: string, description?: string, price: number, stock: number, categoryId?: number, image: string}): Promise<Product> => {

    return await prisma.product.create({
      data: {
        name: data.name,
        description: data.description ?? null,
        price: data.price,
        stock: data.stock,
        categoryId: data.categoryId ?? null,
        image: data.image
      }
    }) // Alur aslinya

// return await prisma.product.create({ data }) // Alur singkat, ini bisa dipakai karena nama variabel dan nama field di database sama
}

export const updateProduct = async (id: string, data: Partial<Product>): Promise<Product> => {
    await getProductById(id)

    const numId = parseInt(id);
   
    return await prisma.product.update({
      where: {
        id: numId,
      },
      data
    })
}
export const deleteProduct = async (id: string): Promise<Product> => {  
    const numId = parseInt(id);
   
    return await prisma.product.update({
      where: {id: numId},
      data: {deletedAt: new Date()}
    })
}