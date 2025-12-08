import { food } from "../models/product.model"

export const getAllProducts = () => {
    return { food: food, total: food.length };
}

export const getProductById = (id: string) => {
        const numId = parseInt(id)
        const menu = food.find(p => p.id === numId)
        
        if(!menu) {
            throw new Error("Menu tidak ditemukan")
        }
        return menu;
} 

export const searchProducts = (name?: string, max_price?: string, min_price?: string) => {

     let result = food;
    
      if (name) {
        result = result.filter(f => 
          f.nama.toLowerCase().includes((name as string).toLowerCase())
        );
      }

      if (min_price) {
       result = result.filter(f => f.harga >= Number(min_price));
     }
    
      if (max_price) {
        result = result.filter(f => f.harga <= Number(max_price));
      }
    return result
}

export const createProduct = (nama: string, harga: number) => {
    const newMenu = {
        id: food.length + 1,
        nama,
        harga
      };
    
      food.push(newMenu);

      return food
}

export const updateProduct = (id: string, data: any) => {
    const numId = parseInt(id);
    const index = food.findIndex(f => f.id === numId);
    
      if (index === -1) {
        throw new Error("Menu tidak ditemukan");
      }
    
      food[index] = { ...food[index], ...data };

        return food[index];
}

export const deleteProduct = (id: string) => {  
    const numId = parseInt(id);
    const index = food.findIndex(f => f.id === numId);

  if (index === -1) {
    throw new Error("Menu tidak ditemukan");
  }

  const deleted = food.splice(index, 1);

  return deleted
}