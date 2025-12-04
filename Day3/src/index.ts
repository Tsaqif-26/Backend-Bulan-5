// import express, { type Application, type NextFunction, type Request, type Response } from 'express';
// import morgan from 'morgan';
// import cors from 'cors';
// import helmet from 'helmet';
// import { body, param, validationResult, type ValidationChain } from 'express-validator';
// import dotenv from 'dotenv';

// dotenv.config()

// const app: Application = express()
// const HOST = process.env.HOST
// const PORT = process.env.PORT

// interface CustomRequest extends Request {
//   startTime?: number
// }

// app.use(helmet())
// app.use(cors())
// app.use(morgan('dev'))
// app.use(express.json())

// app.use((req: CustomRequest, _res: Response, next: NextFunction) => {
//   console.log(`Request masuk: ${req.method} ${req.path}`);
//   req.startTime = Date.now()
//   next()
// })

// app.use((req: Request, res: Response, next: NextFunction) => {
//   const apiKey = req.headers['x-api-key']
//   if(!apiKey) {
//     return res.status(401).json({
//       success: false,
//       message: 'Header X-API-KEY wajib diisi untuk mengakses API'
//     })
//   }

//   if(apiKey !== 'katasandi123') {
//     return res.status(401).json({
//       success: false,
//       message: 'API Key tidak valid'
//     })
//   }
//   next()
// })

// interface Products {
//   id: number,
//   nama: string,
//   deskripsi: string,
//   harga: number
// }

// let products: Products[] = [
//   { id: 1, nama: "Laptop Gaming", deskripsi: "Intel i7, RTX 3060", harga: 15000000 },
//   { id: 2, nama: "Keyboard Mekanikal", deskripsi: "Blue Switch, RGB", harga: 800000 },
//   { id: 3, nama: "Mouse Wireless", deskripsi: "Ergonomic, Silent Click", harga: 300000 }
// ];

// interface ApiResponse {
//    success: boolean;
//   message: string;
//   data?: unknown;
//   pagination?: {
//     page: number;
//     limit: number;
//     total: number;
//   };
//   errors?: Array<{
//     field: string;
//     message: string;
//   }> | { stack?: string };
// }

// const successResponse = (
//   res: Response,
//   message: string,
//   data: unknown | null,
//   pagination: { page: number; limit: number; total: number} | null = null,
//   statusCode: number = 200
// ) => { 
//   const response: ApiResponse = {
//     success: true,
//     message,
//   };

//   if (data !== null) response.data = data;
//   if (pagination) response.pagination = pagination;

//   return res.status(statusCode).json(response);
// };

// const errorResponse = (
//   res: Response,
//   message: string,
//   statusCode: number = 400,
//   errors: Array<{ field: string; message: string }> | { stack?: string } | null = null
// ) => {
//   const response: ApiResponse = {
//     success: false,
//     message,
//   };

//   if (errors) response.errors = errors;

//   return res.status(statusCode).json(response);
// };

// const validate = (validations: ValidationChain[]) => {
//   return async (req: Request, res: Response, next: NextFunction) => {
//     await Promise.all(validations.map(validation => validation.run(req)))

//     const errors = validationResult(req)
//     if(!errors.isEmpty()) {
//       return next()
//     }

//     const errorList = errors.array().map(err => ({
//       field: err.type === 'field' ? err.path : 'unknown',
//       message: err.msg
//     }));

//     return errorResponse(res, 'Validasi gagal', 400, errorList);
//   }
// }

// const createProductValidation = [
//   body('nama')
//     .trim()
//     .notEmpty().withMessage('Nama produk wajib diisi')
//     .isLength({ min: 3 }).withMessage('Nama produk minimal 3 karakter'),
  
//   body('deskripsi')
//     .trim()
//     .notEmpty().withMessage('Deskripsi wajib diisi'),
  
//   body('harga')
//     .isNumeric().withMessage('Harga harus angka')
//     .custom(value => value > 0).withMessage('Harga harus lebih dari 0')
// ];

// // Validasi untuk GET by ID produk
// const getProductByIdValidation = [
//   param('id')
//     .isNumeric().withMessage('ID harus angka')
// ];

// // Route 1
// app.get('/', (_req: Request, res: Response) => {
//     successResponse(
//       res,
//       "Selamat datang di API E-Commerce!",
//       { hari: 3, status: "Server hidup!" }
//     )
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
// app.get('/api/products/:id', validate(getProductByIdValidation)), (req: Request, res: Response) => {
//     if(!req.params.id) {
//        return errorResponse(
//         res,
//         "Parameter Gak ada"
//        )
//     }

//     const id = parseInt(req.params.id)
//     const product = products.find(p => p.id === id)

//     if(!product) {
//         return errorResponse(
//           res,
//           "Produk Gak ditemukan"
//         )
//     }

//     successResponse(
//       res,
//       "Produk berhasil ditemukan",
//       product
//     )
// }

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
// app.post('/api/products', validate(createProductValidation), (req: Request, res: Response) => {
//   const { nama, deskripsi, harga } = req.body;

//     //Opsi 1
//     // if(harga !== typeof 'number') {
//     //     res.json({
//     //         status: false,
//     //         message: "Harga harus berupa angka bukan string"
//     //     })
//     // }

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

//  successResponse(
//   res,
//   "Produk Baru Ditambahkan",
//   products,
//   null,
//   201
//  )
// })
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

// const asyncHandler = (fn: Function) => {
//   return (req: Request, res: Response, next: NextFunction) => {
//     Promise.resolve(fn(req, res, next)).catch(next);
//   };
// };

// app.get('/api/async',asyncHandler (async (_req: Request, res: Response) => {
//   await new Promise(resolve => setTimeout(resolve, 100));
//   successResponse(res, "Async berhasil!", null)
// }))

// app.get(/.*/, (req: Request, _res: Response) => {
//   throw new Error(`Route ${req.originalUrl} tidak ditemukan`);
// })

// app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
//   console.error('ERROR:', err.message);

//   const statusCode = err.message.includes('tidak ditemukan') ? 404 : 400;

//   errorResponse(res,
//     err.message || 'Terjadi kesalahan server', 
//     statusCode, 
//     process.env.NODE_ENV === 'development' ? { stack: err.stack } as { stack?: string } : null
//   );
// });

// app.listen(PORT, () => {
//     console.log(`Server running at ${HOST}:${PORT}`);
// })  


import express, { type Application, type NextFunction, type Request, type Response } from 'express';
import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';
import { body, param, validationResult, type ValidationChain } from 'express-validator';
import dotenv from 'dotenv';

dotenv.config()

const app: Application = express()
const HOST = process.env.HOST
const PORT = process.env.PORT

interface CustomRequest extends Request {
  startTime?: number
}

app.use(helmet())
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())

   app.use((req: CustomRequest, _res: Response, next: NextFunction) => {
  console.log(`Request masuk: ${req.method} ${req.path}`);
  req.startTime = Date.now()
  next()
})

app.use((req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key']
  if(!apiKey) {
    return res.status(401).json({
      success: false,
      message: 'Header X-API-KEY wajib diisi untuk mengakses API'
    })
  }

  if(apiKey !== 'secret123') {
    return res.status(401).json({
      success: false,
      message: 'API Key tidak valid'
    })
  }
  next()
})

interface Food {
  id: number,
  nama: string,
  harga: number
}

let food: Food[] = [
  { id: 1, nama: "Nasi Pecel", harga: 15000 },
  { id: 2, nama: "Nasi Goreng", harga: 10000 },
  { id: 3, nama: "Nasi Padang", harga: 20000 }
];

interface ApiResponse {
   success: boolean;
  message: string;
  data?: unknown;
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
  errors?: Array<{
    field: string;
    message: string;
  }> | { stack?: string };
}

const successResponse = (
  res: Response,
  message: string,
  data: unknown | null,
  pagination: { page: number; limit: number; total: number} | null = null,
  statusCode: number = 200
) => { 
  const response: ApiResponse = {
    success: true,
    message,
  };

  if (data !== null) response.data = data;
  if (pagination) response.pagination = pagination;

  return res.status(statusCode).json(response);
};

const errorResponse = (
  res: Response,
  message: string,
  statusCode: number = 400,
  errors: Array<{ field: string; message: string }> | { stack?: string } | null = null
) => {
  const response: ApiResponse = {
    success: false,
    message,
  };

  if (errors) response.errors = errors;

  return res.status(statusCode).json(response);
};

const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)))

    const errors = validationResult(req)
    if(!errors.isEmpty()) {
      return next()
    }

    const errorList = errors.array().map(err => ({
      field: err.type === 'field' ? err.path : 'unknown',
      message: err.msg
    }));

    return errorResponse(res, 'Validasi gagal', 400, errorList);
  }
}

const createProductValidation = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama menu wajib diisi')
    .isLength({ min: 3 }).withMessage('Nama menu minimal 3 karakter'),
  
  body('harga')
    .isNumeric().withMessage('Harga harus angka')
    .custom(value => value > 0).withMessage('Harga harus lebih dari 0')
];

const getProductByIdValidation = [
  param('id')
    .isNumeric().withMessage('ID harus angka')
];

app.get('/', (_req: Request, res: Response) => {
    successResponse(
      res,
      "Selamat datang di API E-Commerce!",
      { hari: 3, status: "Server hidup!" }
    )
})

//Route 1
app.get('/api/food', (_req: Request, res: Response) => {
    res.json({
        status: true,
        jumlah: food.length,
        data: food
    })
})

//Route 2
app.get('/api/food/:id', validate(getProductByIdValidation)), (req: Request, res: Response) => {
    if(!req.params.id) {
       return errorResponse(
        res,
        "Parameter Gak ada"
       )
    }

    const id = parseInt(req.params.id)
    const menu = food.find(p => p.id === id)

    if(!menu) {
        return errorResponse(
          res,
          "menu Gak ada"
        )
    }

    successResponse(
      res,
      "Menu Tersedia",
      menu
    )
}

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
app.post('/api/food',validate(createProductValidation)), (req: Request, res: Response) => {
  const { nama, harga } = req.body;

    if(harga !== typeof 'number') {
        res.json({
            status: false,
            message: "Harga harus berupa angka bukan string"
        })
    }

  const newMenu = {
    id: food.length + 1,
    nama,
    harga
  };

  food.push(newMenu);

  successResponse(
  res,
  "Menu Baru Ditambahkan",
  food,
  null,
  201
 )
}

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

const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

app.get('/api/async',asyncHandler (async (_req: Request, res: Response) => {
  await new Promise(resolve => setTimeout(resolve, 100));
  successResponse(res, "Async berhasil!", null)
}))

app.get(/.*/, (req: Request, _res: Response) => {
  throw new Error(`Route ${req.originalUrl} tidak ditemukan`);
})

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('ERROR:', err.message);

  const statusCode = err.message.includes('tidak ditemukan') ? 404 : 400;

  errorResponse(res,
    err.message || 'Terjadi kesalahan server', 
    statusCode, 
    process.env.NODE_ENV === 'development' ? { stack: err.stack } as { stack?: string } : null
  );
});

app.listen(PORT, () => {
    console.log(`Server running at ${HOST}:${PORT}`);
})  