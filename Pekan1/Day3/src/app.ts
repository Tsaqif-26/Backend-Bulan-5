import express, { type Application, type NextFunction, type Request, type Response } from 'express';
import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './middleware/error.handler';
import { successResponse } from './utils/response';
import productRouter from './routes/product.route'
import categoryRouter from './routes/category.route'
import ordersRouter from './routes/orders.route'
import orderItemsRouter from './routes/orderItems.route'

const app: Application = express()


app.use(helmet())
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())

app.use((req: Request, _res: Response, next: NextFunction) => {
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

app.get('/', (_req: Request, res: Response) => {
    successResponse(
      res,
      "Selamat datang di API E-Commerce!",
      { hari: 3, status: "Server hidup!" }
    )
})

app.use('/api/food', productRouter)
app.use('/api/category', categoryRouter)
app.use('/api/orders', ordersRouter)
app.use('/api/orderItems', orderItemsRouter)

app.get(/.*/, (req: Request, _res: Response) => {
  throw new Error(`Route ${req.originalUrl} tidak ditemukan`);
})

app.use(errorHandler)

export default app;