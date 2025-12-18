import type { Request, Response } from 'express';
import { successResponse } from '../utils/response';
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from '../services/product.service';

export const getAll = async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const search = req.query.search as any
    const sortBy = req.query.sortBy as string
    const sortOrder = (req.query.sortOrder as 'asc' | 'desc' ) || 'desc'

    const result = await getAllProducts({
      page,
      limit,
      search,
      sortBy,
      sortOrder
    })

    const pagination = {
      page: result.currentPage,
      limit,
      total: result.total,
      totalPages: result.totalPages
    }

    successResponse(
        res,
        "Menu berhasil diambil",
        result.food,
        pagination
    )
}

export const getById = async (req: Request, res: Response) => {
    if(!req.params.id) {
      throw new Error("Parameter Gak ada")
    }

    const menu = await getProductById(req.params.id)

      successResponse(
      res,
      "Menu Tersedia",
      menu
    )
}

// export const search = async (req: Request, res: Response) => {
//   const { name, max_price, min_price } = req.query;

//   const result = await searchProducts(name?.toString(), Number(max_price), Number(min_price))

//   successResponse(
//     res,
//     "Menu Ditemukan",
//     result
//   )
// }

export const create = async (req: Request, res: Response) => {
  const file = req.file
  if(!file) throw new Error("Gambar wajib diupload")
  
  const imageUrl = `/public/uploads/${file.filename}`

  const { name, description, price, stock, categoryId } = req.body;
  const data = {
    name: String(name),
    price: Number(price),
    stock: Number(stock),
    categoryId: Number(categoryId),
    ...(description && {description: description}),
    image: imageUrl  
  }
 
   const food = await createProduct(data);

  successResponse(
  res,
  "Menu Baru Ditambahkan",
  food,
  null,
  201,
 )
}

export const update = async (req: Request, res: Response) => {

  const menu = await updateProduct(req.params.id!, req.body)

    successResponse(
        res,
        "Menu berhasil diperbarui",
        menu
    )
}

export const remove = async (req: Request, res: Response) => {
  
    const deleted = await deleteProduct(req.params.id!)

    successResponse(
        res,
        "Menu berhasil dihapus",
        deleted
    )
}