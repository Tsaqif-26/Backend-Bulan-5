import type { Request, Response } from 'express'
import { createCategory, deleteCategory, getAllCategories, getCategoryById, searchCategory, updateCategory } from '../services/category.service'
import { successResponse } from '../utils/response'

export const getAll = async (_req: Request, res: Response) => {
    const categories = await getAllCategories()

    successResponse(
        res,
        'Kategori berhasil diambil',
        categories,
        null,
        200
    )
}

export const getById = async (req: Request, res: Response) => {
    if(!req.params.id) {
        throw new Error('Parameter gak ada')
    }

    const category = await getCategoryById(req.params.id)

    successResponse(
        res,
        "Kategori ditemukan",
        category
    )
}

export const search = async (req: Request, res: Response) => {
    const name = await searchCategory(req.query.name as string)

    successResponse(
        res,
        'Kategori ditemukan',
        name
    )
}

export const create = async (req: Request, res: Response) => {
    const category = await createCategory(req.body.name)
    
    successResponse(
        res,
        'Kategori berhasil dibuat',
        category,
        null,
        201
    )
}

export const update = async (req: Request, res: Response) => {
    const category = await updateCategory(req.params.id!, req.body.name)

    successResponse(
        res,
        'Kategori berhasil diperbarui',
        category
)
}

export const remove = async (req: Request, res: Response) => {
    const removed = await deleteCategory(req.params.id!)

    successResponse(
        res,
        'Kategori berhasil dihapus',
        removed
    )
}