import { getPrisma } from "../prisma"

const prisma = getPrisma()

export const getAllCategories = async () => {
    return await prisma.category.findMany({
        where: {deletedAt: null}
    })
}

export const getCategoryById = async (id: string) => {
    const numId = parseInt(id)

    return await prisma.category.findUnique({
        where: { id: numId, deletedAt: null }
    })
}

export const searchCategory = async (name: string) => {
    return await prisma.category.findMany({
        where: { name, deletedAt: null }
    })
}

export const createCategory = async (name: string) => {
    const isExist = await prisma.category.findUnique({
        where: { name, deletedAt: null }
    }) 
    if ( isExist ) throw new Error("Kategori sudah ada")

    return await prisma.category.create({
        data: { name }
    })
}

export const updateCategory = async (id: string, name: string) => {
    await getCategoryById(id)

    const numId = parseInt(id)

    return await prisma.category.update({
        where: { id: numId , deletedAt: null},
        data: { name } 
    })
}

export const deleteCategory = async (id: string) => {
    const numId = parseInt(id)

    return await prisma.category.delete({
        where: { 
            id: numId,
            deletedAt: null
        }
    }) 
}