import { Router } from 'express';
import { validate } from '../utils/validator';
import { checkout, create, getAll, getById, remove, search, update } from '../controller/orders.controller';
import { createOrdersValidation, getOrdersByIdValidation } from '../middleware/orders.validation';
import { authenticate } from '../middleware/auth.validation';

const router = Router()

router.get('/', getAll)

router.get('/:id', validate(getOrdersByIdValidation), getById)

router.get('/search', search);

router.post('/',validate(createOrdersValidation), create)

router.put('/:id', update);

router.delete('/:id', remove);

router.post('/checkout', authenticate, checkout)

export default router