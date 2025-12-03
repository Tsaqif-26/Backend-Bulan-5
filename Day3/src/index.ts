// import express, { type Application, type Request, type Response } from 'express';
// import dotenv from 'dotenv';

// dotenv.config()

// const app: Application = express()
// const HOST = process.env.HOST
// const PORT = process.env.PORT

// app.use(express.json())

// let products = [
//   { id: 1, nama: "Laptop Gaming", deskripsi: "Intel i7, RTX 3060", harga: 15000000 },
//   { id: 2, nama: "Keyboard Mekanikal", deskripsi: "Blue Switch, RGB", harga: 800000 },
//   { id: 3, nama: "Mouse Wireless", deskripsi: "Ergonomic, Silent Click", harga: 300000 }
// ];

// // Route 1
// app.get('/', (_req: Request, res: Response) => {
//     res.json({
//         message: "Selamat datang di API E-Commerce!",
//         hari: 3, 
//         status: "Server hidup!"
//     })
// })

// // Route 2
// app.get('/api/products', (_req: Request, res: Response) => {
//     res.json({
//         status: true,
//         jumlah: products.length,
//         data: products
//     })
// })

// // Route 3
// app.get('/api/products/:id', (req: Request, res: Response) => {
//     if(!req.params.id) {
//         res.json({
//             message: "Parameter Gak ada"
//         })
//         return
//     }
//     const id = parseInt(req.params.id)
//     const product = products.find(p => p.id === id)

//     if(!product) {
//         res.json({
//             status: false,
//             message: "Produk gak ditemukan"
//         })
//     }

//     res.json({
//         status: true,
//         data: product
//     })
// })

// // Route 4
// app.get('/api/search', (req: Request, res: Response) => {
//   const { name, max_price } = req.query;

//   let result = products;

//   if (name) {
//     result = result.filter(p => 
//       p.nama.toLowerCase().includes((name as string).toLowerCase())
//     );
//   }

//   if (max_price) {
//     result = result.filter(p => p.harga <= Number(max_price));
//   }

//   res.json({
//     success: true,
//     filtered_result: result
//   });
// });

// // Route 5
// app.post('/api/products', (req: Request, res: Response) => {
//   const { nama, deskripsi, harga } = req.body;

//     //Opsi 1
//     if(harga !== typeof 'number') {
//         res.json({
//             status: false,
//             message: "Harga harus berupa angka bukan string"
//         })
//     }

//     //Opsi 2
// //   let number
// //   if(typeof harga === 'string') {
// //     number = parseInt(harga) 
// //   }

//   const newProduct = {
//     id: products.length + 1,
//     nama,
//     deskripsi,
//     harga
//   };

//   products.push(newProduct);

//   res.status(201).json({
//     success: true,
//     message: "Produk berhasil ditambahkan",
//     data: products
//   });
// });

// // Route 6
// app.put('/api/products/:id', (req: Request, res: Response) => {

//      if (!req.params.id) {
//     return res.status(400).json({
//       success: false,
//       message: "ID produk tidak diberikan"
//     });
//   }

//   const id = parseInt(req.params.id);
//   const index = products.findIndex(p => p.id === id);

//   if (index === -1) {
//     return res.status(404).json({ success: false, message: "Produk tidak ada" });
//   }

//   products[index] = { ...products[index], ...req.body };

//   res.json({
//     success: true,
//     message: "Produk berhasil diupdate",
//     data: products[index]
//   });
// });

// // Route 7
// app.delete('/api/products/:id', (req: Request, res: Response) => {

//     if (!req.params.id) {
//     return res.status(400).json({
//       success: false,
//       message: "ID produk tidak diberikan"
//     });
//   }

//   const id = parseInt(req.params.id);
//   const index = products.findIndex(p => p.id === id);

//   if (index === -1) {
//     return res.status(404).json({ success: false, message: "Produk tidak ada" });
//   }

//   const deleted = products.splice(index, 1);

//   res.json({
//     success: true,
//     message: "Produk berhasil dihapus",
//     data: deleted[0]
//   });
// });

// app.listen(PORT, () => {
//     console.log(`Server running at ${HOST}:${PORT}`);
// })  


import express, { type Application, type Request, type Response } from 'express';
import dotenv from 'dotenv';

dotenv.config()

const app: Application = express()
const HOST = process.env.HOST
const PORT = process.env.PORT

app.use(express.json())

let food = [
  { id: 1, nama: "Nasi Pecel", harga: 15000 },
  { id: 2, nama: "Nasi Goreng", harga: 10000 },
  { id: 3, nama: "Nasi Padang", harga: 20000 }
];

//Route 1
app.get('/api/food', (_req: Request, res: Response) => {
    res.json({
        status: true,
        jumlah: food.length,
        data: food
    })
})

//Route 2
app.get('/api/food/:id', (req: Request, res: Response) => {
    if(!req.params.id) {
        res.json({
            message: "Parameter Tidak ada"
        })
        return
    }
    const id = parseInt(req.params.id)
    const menu = food.find(f => f.id === id)

    if(!menu) {
        res.json({
            status: false,
            message: "Menu Tidak ditemukan"
        })
    }

    res.json({
        status: true,
        data: menu
    })
})

//Route 3
app.get('/api/search', (req: Request, res: Response) => {
  const { name, max_price } = req.query;

  let result = food;

  if (name) {
    result = result.filter(f => 
      f.nama.toLowerCase().includes((name as string).toLowerCase())
    );
  }

  if (max_price) {
    result = result.filter(f => f.harga <= Number(max_price));
  }

  res.json({
    success: true,
    filtered_result: result
  });
});

//Route 4
app.post('/api/food', (req: Request, res: Response) => {
  const { nama, harga } = req.body;

    let number
  if(typeof harga === 'string') {
    number = parseInt(harga) 
  }

  const newMenu = {
    id: food.length + 1,
    nama,
    harga
  };

  food.push(newMenu);

  res.status(201).json({
    success: true,
    message: "Menu Baru Ditambahkan",
    data: food
  });
});

//Route 5
app.put('/api/food/:id', (req: Request, res: Response) => {

     if (!req.params.id) {
    return res.status(400).json({
      success: false,
      message: "ID Menu tidak diberikan"
    });
  }

  const id = parseInt(req.params.id);
  const index = food.findIndex(f => f.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Menu tidak Tersedia" });
  }

  food[index] = { ...food[index], ...req.body };

  res.json({
    success: true,
    message: "Menu berhasil diperbarui",
    data: food[index]
  });
});

//Route 6
app.delete('/api/food/:id', (req: Request, res: Response) => {

    if (!req.params.id) {
    return res.status(400).json({
      success: false,
      message: "ID Menu tidak diberikan"
    });
  }

  const id = parseInt(req.params.id);
  const index = food.findIndex(f => f.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Menu tidak Tersedia" });
  }

  const deleted = food.splice(index, 1);

  res.json({
    success: true,
    message: "Menu sudah Terhapus",
    data: deleted[0]
  });
});

app.listen(PORT, () => {
    console.log(`Server running at ${HOST}:${PORT}`);
})  