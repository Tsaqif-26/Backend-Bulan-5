import { Router } from 'express';
import { create, getAll, getById, remove, search, update } from '../controller/product.controller';
import { createProductValidation, getProductByIdValidation, validate } from '../middleware/product.validation';


const router = Router()

router.get('/food', getAll)

router.get('/food/:id', validate(getProductByIdValidation), getById)

router.get('/food/search', search);

router.post('/food',validate(createProductValidation), create)

router.put('/food/:id', update);

router.delete('/food/:id', remove);

export default router