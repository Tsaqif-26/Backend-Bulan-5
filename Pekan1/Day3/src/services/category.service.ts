import * as categoryRepo from "../repositories/category.repository"

export const getAllCategories = async () => {
    return await categoryRepo.findAll()
}

export const getCategoryById = async (id: string) => {
    const numId = parseInt(id)

    const category = await categoryRepo.findById(numId)

  if (!category) {
    throw new Error("Kategori tidak ditemukan")
  }

  return category
}

export const searchCategory = async (name: string) => {
    return await categoryRepo.searchByName(name)
}

export const createCategory = async (name: string) => {
    const isExist = await categoryRepo.findByName(name) 
    if ( isExist ) throw new Error("Kategori sudah ada")

    return await categoryRepo.create({ name })
}

export const updateCategory = async (id: string, name: string) => {
    await getCategoryById(id)

    const numId = parseInt(id)

    return await categoryRepo.update( numId, { name } )
}

export const deleteCategory = async (id: string) => {
    const numId = parseInt(id)

    return await categoryRepo.softDelete(numId)
}