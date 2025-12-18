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
import authRouter from './routes/auth.route'
import profileRouter from './routes/profile.route'

const app: Application = express()


app.use(helmet())
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.set('query parser', 'extended') // wajib tambah ini biar bisa parse nested query params
app.use(express.static('public'))

app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`Request masuk: ${req.method} ${req.path}`);
  req.startTime = Date.now()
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
app.use('/api/auth', authRouter)
app.use('/api/profile', profileRouter)

app.get(/.*/, (req: Request, _res: Response) => {
  throw new Error(`Route ${req.originalUrl} tidak ditemukan`);
})

app.use(errorHandler)

export default app;