import { Router } from 'express';
import { validate } from '../utils/validator';
import { create, getAll, getById, remove, search, update } from '../controller/orderItems.controller';
import { createOrderItemsValidation, getOrderItemsByIdValidation } from '../middleware/orderItems.validation';

const router = Router()

router.get('/', getAll)

router.get('/:id', validate(getOrderItemsByIdValidation), getById)

router.get('/search', search);

router.post('/',validate(createOrderItemsValidation), create)

router.put('/:id', update);

router.delete('/:id', remove);

export default router