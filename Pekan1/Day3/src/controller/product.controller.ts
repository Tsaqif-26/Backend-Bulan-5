import type { Request, Response } from 'express';
import { successResponse, errorResponse } from '../utils/response';
import { createProduct, deleteProduct, getAllProducts, getProductById, searchProducts, updateProduct } from '../services/product.service';

export const getAll =  (_req: Request, res: Response) => {
    
    const { food, total } = getAllProducts();

    successResponse(
        res,
        "Menu berhasil diambil",
        {
            jumlah: total,
            data: food
        }
    )
}

export const getById = (req: Request, res: Response) => {
    if(!req.params.id) {
       return errorResponse(
        res,
        "Parameter Gak ada"
       )
    }

    const menu = getProductById(req.params.id)

      successResponse(
      res,
      "Menu Tersedia",
      menu
    )
}

export const search =  (req: Request, res: Response) => {
  const { name, max_price, min_price } = req.query;

  const result = searchProducts(name?.toString(), max_price?.toString(), min_price?.toString())

  successResponse(
    res,
    "Menu Ditemukan",
    result
  )
}

export const create =  (req: Request, res: Response) => {
  const { nama, harga } = req.body;

   const food =  createProduct(nama, harga);

  successResponse(
  res,
  "Menu Baru Ditambahkan",
  food,
  null,
  201
 )
}

export const update =  (req: Request, res: Response) => {

  const menu = updateProduct(req.params.id!, req.body)

    successResponse(
        res,
        "Menu berhasil diperbarui",
        menu
    )
}

export const remove =  (req: Request, res: Response) => {
  
    const deleted = deleteProduct(req.params.id!)

    successResponse(
        res,
        "Menu berhasil dihapus",
        deleted
    )
}