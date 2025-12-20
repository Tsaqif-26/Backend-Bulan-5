import type { Prisma, Product } from "../generated/client"
import * as productRepo from "../repositories/product.repository"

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

    const whereClause: Prisma.ProductWhereInput = {
      deletedAt: null
    }
    
    if(search?.name) whereClause.name = { contains: search?.name, mode: 'insensitive' }
    if(search?.min_price) whereClause.price = { gte: search.min_price }
    if(search?.max_price) whereClause.price = { lte: search.max_price }

    const sortCriteria: Prisma.ProductOrderByWithRelationInput = sortBy
         ? { [sortBy]: sortOrder || 'desc'} 
         : { createdAt: 'desc' }

    const food = await productRepo.list(skip, limit, whereClause, sortCriteria)
        const total = await productRepo.countAll( whereClause )

    return {
      food,
      total,
      totalPages: Math.ceil( total / limit ),
      currentPage: page
    }
}

export const getProductById = async (id: string): Promise<Product> => {
        const numId = parseInt(id)
        const menu = await productRepo.findById(numId)
        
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

    return await productRepo.create(data) // Return dari repository
}

export const updateProduct = async (id: string, data: Partial<Product>): Promise<Product> => {
    await getProductById(id)

    const numId = parseInt(id);
   
    return await productRepo.update(numId, data)
}
export const deleteProduct = async (id: string): Promise<Product> => {  
    const numId = parseInt(id);
   
    return await productRepo.softDelete(numId)
}