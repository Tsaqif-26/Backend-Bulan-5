
export interface Food {
  id: number,
  nama: string,
  harga: number
}

export let food: Food[] = [
  { id: 1, nama: "Nasi Pecel", harga: 15000 },
  { id: 2, nama: "Nasi Goreng", harga: 10000 },
  { id: 3, nama: "Nasi Padang", harga: 20000 }
];